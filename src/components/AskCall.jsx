import { useCallback, useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react'
import AskAvatar from './AskAvatar'

// A live voice call with Vikku: OpenAI Realtime over WebRTC, so it answers in about a second and can
// be interrupted, like a phone call. The edge function hands out a short-lived key ({ call: true })
// and searches the site for the model's search_site tool ({ search }). Calls end after five minutes.
const MAX_SECONDS = 300
export const canCall = typeof window !== 'undefined' && 'RTCPeerConnection' in window && !!navigator.mediaDevices?.getUserMedia

const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const GREETING = 'Greet the caller in one short, warm sentence: say hi, that you are Vikku, the AI assistant for Vikku Labs, and ask how you can help today.'

function useCall({ endpoint, headers, attempt, onTurns }) {
  const [status, setStatus] = useState('connecting') // connecting | live | ended | error
  const [mode, setMode] = useState('thinking') // what the face shows
  const [caption, setCaption] = useState('')
  const [error, setError] = useState('')
  const analyser = useRef(null)
  const control = useRef({ hangUp: () => {}, setMuted: () => {} })

  useEffect(() => {
    // Everything this attempt opens is local, so a remount (or React's dev double-run) can't leak a mic.
    let done = false
    let stream, peer, ctx
    const turns = [] // { role, content, id } in the order they happened
    setStatus('connecting'); setMode('thinking'); setCaption(''); setError('')

    const hangUp = (failed) => {
      if (done) return
      done = true
      peer?.close()
      stream?.getTracks().forEach(t => t.stop())
      ctx?.close()
      analyser.current = null
      setStatus(failed ? 'error' : 'ended')
      onTurns(turns.filter(t => t.content.trim()).map(({ role, content }) => ({ role, content })))
    }
    control.current = {
      hangUp: () => hangUp(false),
      setMuted: (m) => stream?.getAudioTracks().forEach(t => { t.enabled = !m }),
    }
    const send = (dc, msg) => dc.readyState === 'open' && dc.send(JSON.stringify(msg))

    ;(async () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext
        ctx = Ctx ? new Ctx() : null
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
        if (done) return stream.getTracks().forEach(t => t.stop())
        const res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify({ call: true }) })
        const { key, model, error: err } = await res.json().catch(() => ({}))
        if (!res.ok || !key) throw new Error(err || 'The call couldn’t start. Please try again.')
        if (done) return

        peer = new RTCPeerConnection()
        const speaker = new Audio()
        speaker.autoplay = true
        peer.ontrack = (e) => {
          speaker.srcObject = e.streams[0]
          if (ctx) {
            const a = ctx.createAnalyser()
            a.fftSize = 512
            ctx.createMediaStreamSource(e.streams[0]).connect(a) // measure only; the audio element plays it
            analyser.current = a
          }
        }
        peer.addTrack(stream.getAudioTracks()[0], stream)
        const dc = peer.createDataChannel('oai-events')
        dc.onopen = () => { setStatus('live'); send(dc, { type: 'response.create', response: { instructions: GREETING } }) }
        dc.onmessage = async (e) => {
          const ev = JSON.parse(e.data)
          switch (ev.type) {
            case 'input_audio_buffer.speech_started': setMode('listening'); break
            case 'input_audio_buffer.committed': turns.push({ role: 'user', id: ev.item_id, content: '' }); setMode('thinking'); break
            case 'conversation.item.input_audio_transcription.completed': {
              const t = turns.find(x => x.id === ev.item_id)
              if (t) t.content = ev.transcript || ''
              break
            }
            case 'response.created': setCaption(''); break
            case 'output_audio_buffer.started': setMode('speaking'); break
            case 'output_audio_buffer.stopped': setMode('idle'); break
            case 'output_audio_buffer.cleared': setMode('listening'); break // the caller interrupted
            case 'response.output_audio_transcript.delta': case 'response.audio_transcript.delta': setCaption(c => c + ev.delta); break
            case 'response.output_audio_transcript.done': case 'response.audio_transcript.done':
              turns.push({ role: 'assistant', content: ev.transcript || '' }); break
            case 'response.function_call_arguments.done': {
              setMode('thinking')
              let results = []
              try {
                const { query } = JSON.parse(ev.arguments || '{}')
                const r = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify({ search: String(query || '') }) })
                results = (await r.json()).results || []
              } catch { /* no results: the model says it isn't sure */ }
              send(dc, { type: 'conversation.item.create', item: { type: 'function_call_output', call_id: ev.call_id, output: JSON.stringify({ results }) } })
              send(dc, { type: 'response.create' })
              break
            }
            case 'error': console.warn('Realtime:', ev.error?.message); break
          }
        }
        peer.onconnectionstatechange = () => { if (peer.connectionState === 'failed') hangUp(true) }

        const offer = await peer.createOffer()
        await peer.setLocalDescription(offer)
        const answer = await fetch(`https://api.openai.com/v1/realtime/calls?model=${encodeURIComponent(model)}`, {
          method: 'POST', body: offer.sdp, headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/sdp' },
        })
        if (!answer.ok) throw new Error('The call couldn’t connect. Please try again.')
        if (done) return
        await peer.setRemoteDescription({ type: 'answer', sdp: await answer.text() })
      } catch (err) {
        if (done) return
        setError(err?.name === 'NotAllowedError' ? 'Allow microphone access to call Vikku.' : err?.name === 'NotFoundError' ? 'No microphone found on this device.' : err.message || 'The call couldn’t start.')
        hangUp(true)
      }
    })()
    return () => hangUp(false)
  }, [attempt]) // eslint-disable-line react-hooks/exhaustive-deps

  const level = useCallback(() => {
    const a = analyser.current
    if (!a) return 0
    const buf = new Uint8Array(a.fftSize)
    a.getByteTimeDomainData(buf)
    let sum = 0
    for (const v of buf) sum += ((v - 128) / 128) ** 2
    return Math.sqrt(sum / buf.length) * 3
  }, [])

  return { status, mode, caption, error, level, control }
}

export default function AskCall({ endpoint, headers, onTurns, onClose }) {
  const [attempt, setAttempt] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [muted, setMuted] = useState(false)
  const { status, mode, caption, error, level, control } = useCall({ endpoint, headers, attempt, onTurns })

  useEffect(() => {
    if (status !== 'live') return
    const t = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [status])
  useEffect(() => { if (seconds >= MAX_SECONDS) control.current.hangUp() }, [seconds, control])

  const mute = () => { control.current.setMuted(!muted); setMuted(!muted) }
  const again = () => { setSeconds(0); setMuted(false); setAttempt(a => a + 1) }
  const over = status === 'ended' || status === 'error'

  const label = status === 'connecting' ? 'Connecting…'
    : status === 'error' ? 'Call failed'
    : status === 'ended' ? `Call ended · ${mmss(seconds)}`
    : muted ? 'You’re muted'
    : mode === 'speaking' ? 'Speaking' : mode === 'listening' ? 'Listening' : mode === 'thinking' ? 'Thinking…' : 'Go ahead, I’m listening'

  return (
    <div className="ask-call" role="region" aria-label="Live call with Vikku">
      <p className="ask-call-top"><span className={status === 'live' ? 'live' : ''}>{status === 'live' ? 'Live call' : 'Voice call'}</span>{status === 'live' && <b>{mmss(seconds)}</b>}</p>
      <AskAvatar size={148} level={level} mode={status === 'connecting' ? 'thinking' : status === 'live' && !muted ? mode : 'idle'} />
      <h3>Vikku</h3>
      <p className="ask-call-status" aria-live="polite">{label}</p>
      {error ? <p className="ask-error" role="alert">{error}</p> : <p className="ask-call-caption">{over ? 'What we said is saved in the chat.' : caption}</p>}
      {status === 'live' && seconds >= MAX_SECONDS - 30 && <p className="ask-call-note">The call will end in {MAX_SECONDS - seconds}s.</p>}
      {over ? (
        <div className="ask-call-actions">
          <button type="button" className="ask-call-back" onClick={onClose}>Back to chat</button>
          <button type="button" className="ask-call-again" onClick={again}><Phone size={18} /> Call again</button>
        </div>
      ) : (
        <div className="ask-call-actions">
          <button type="button" className={`ask-call-mute${muted ? ' on' : ''}`} onClick={mute} disabled={status !== 'live'} aria-pressed={muted} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? <MicOff size={22} /> : <Mic size={22} />}
          </button>
          <button type="button" className="ask-call-end" onClick={() => control.current.hangUp()} aria-label="End call"><PhoneOff size={24} /></button>
        </div>
      )}
      <p className="ask-note">You’re talking to an AI assistant. Calls end after 5 minutes.</p>
    </div>
  )
}
