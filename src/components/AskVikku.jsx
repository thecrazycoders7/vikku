import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Mic, Phone, Send, Square, Volume2, X } from 'lucide-react'
import AskAvatar from './AskAvatar'
import AskCall, { canCall } from './AskCall'
import { trackEvent } from '../utils/analytics'

// "Ask Vikku": a chat panel that answers questions about the site from its own pages and blog.
// The answers come from the site-assistant edge function. The chat lives in sessionStorage, so it
// stays open, with its history, while the visitor follows links to other pages.
const ENDPOINT = import.meta.env.VITE_ASSISTANT_URL || `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/site-assistant`
const HEADERS = { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}` }
const KEY = 'ask-vikku'
const SITE = /^https:\/\/(www\.)?vikku\.in/
const STARTERS = ['What services do you offer?', 'Show me your products', 'How much does an app cost?', 'How do I start a project with you?']

// Listening uses the browser's own speech recognition (Chrome, Edge, Safari; the mic only shows where
// it exists). Answers are spoken with a natural voice from the edge function, falling back to the
// browser's own voice if that fails.
const Recognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window
const VOICE_LANGS = [['en-IN', 'EN'], ['te-IN', 'తె'], ['hi-IN', 'हि']]
const langOf = (text) => /[\u0C00-\u0C7F]/.test(text) ? 'te-IN' : /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN'
const plain = (md) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').replace(/^\s*[-•*]\s+/gm, '')

function speak(text, onEnd) {
  if (!canSpeak) return false
  const synth = window.speechSynthesis
  synth.cancel()
  const lang = langOf(text)
  const voices = synth.getVoices()
  const voice = voices.find(v => v.lang.replace('_', '-') === lang) || voices.find(v => v.lang.startsWith(lang.slice(0, 2)))
  // ponytail: a device with no Telugu or Hindi voice would read the script as gibberish, so it shows text only.
  if (!voice && lang !== 'en-IN') return false
  const u = new SpeechSynthesisUtterance(plain(text))
  u.lang = lang
  if (voice) u.voice = voice
  u.onend = u.onerror = onEnd
  synth.speak(u)
  return true
}
const hush = () => canSpeak && window.speechSynthesis.cancel()

const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {} } catch { return {} } }

// Minimal markdown: [links](url), **bold** and "- " bullets. Site links become in-app links.
function Rich({ text }) {
  const inline = (line) => line.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, url] = link
      return SITE.test(url)
        ? <Link key={i} to={url.replace(SITE, '') || '/'}>{label}</Link>
        : <a key={i} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    return bold ? <strong key={i}>{bold[1]}</strong> : <Fragment key={i}>{part}</Fragment>
  })
  const blocks = []
  for (const line of text.split('\n')) {
    if (/^\s*[-•*]\s+/.test(line)) {
      const last = blocks.at(-1)
      const li = <li key={blocks.length + '-' + (last?.items?.length || 0)}>{inline(line.replace(/^\s*[-•*]\s+/, ''))}</li>
      if (last?.items) last.items.push(li); else blocks.push({ items: [li] })
    } else if (line.trim()) blocks.push({ p: inline(line) })
  }
  return blocks.map((b, i) => b.items ? <ul key={i}>{b.items}</ul> : <p key={i}>{b.p}</p>)
}

export default function AskVikku() {
  const [state, setState] = useState(() => ({ open: false, messages: [], voiceLang: 'en-IN', ...load() }))
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)
  const [inCall, setInCall] = useState(false)
  const list = useRef(null)
  const field = useRef(null)
  const rec = useRef(null)
  const voiced = useRef(false) // the pending question was spoken, so read the answer aloud
  const [playing, setPlaying] = useState(null) // { i: message index, state: 'loading' | 'speaking' }
  const player = useRef(null)
  const talkId = useRef(0)
  const audioCtx = useRef(null)
  const analyser = useRef(null)
  const routed = useRef(false) // the playing audio goes through the analyser, so the face can follow it
  const { open, messages, voiceLang } = state

  // Called from taps: browsers (Safari especially) only let audio start after a user gesture.
  const unlock = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!audioCtx.current && Ctx) {
      audioCtx.current = new Ctx()
      analyser.current = audioCtx.current.createAnalyser()
      analyser.current.fftSize = 512
      analyser.current.connect(audioCtx.current.destination)
    }
    audioCtx.current?.resume?.()
  }
  // How loud the voice is right now (0–1), for the face's mouth.
  const level = useCallback(() => {
    if (routed.current && analyser.current) {
      const buf = new Uint8Array(analyser.current.fftSize)
      analyser.current.getByteTimeDomainData(buf)
      let sum = 0
      for (const v of buf) sum += ((v - 128) / 128) ** 2
      return Math.sqrt(sum / buf.length) * 3
    }
    const t = performance.now() // browser voice: nothing to measure, so talk in a natural-looking rhythm
    return 0.3 + 0.3 * Math.sin(t / 90) * Math.sin(t / 233)
  }, [])
  const stopTalking = () => { talkId.current++; player.current?.pause(); player.current = null; hush(); setPlaying(null) }
  const talk = async (text, i) => {
    stopTalking()
    const id = talkId.current
    setPlaying({ i, state: 'loading' })
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: HEADERS, body: JSON.stringify({ tts: text }) })
      if (!res.ok) throw new Error('voice unavailable')
      const blob = await res.blob()
      if (id !== talkId.current) return // stopped or replaced while it loaded
      const url = URL.createObjectURL(blob)
      const a = new Audio(url)
      player.current = a
      routed.current = audioCtx.current?.state === 'running'
      if (routed.current) audioCtx.current.createMediaElementSource(a).connect(analyser.current)
      a.onended = a.onerror = () => { URL.revokeObjectURL(url); if (player.current === a) { player.current = null; setPlaying(null) } }
      await a.play()
      setPlaying({ i, state: 'speaking' })
    } catch {
      if (id !== talkId.current) return
      routed.current = false
      setPlaying(speak(text, () => { if (id === talkId.current) setPlaying(null) }) ? { i, state: 'speaking' } : null)
    }
  }

  useEffect(() => { sessionStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }) }, [messages.length, busy, open])
  useEffect(() => {
    if (!open) { rec.current?.abort(); stopTalking(); setInCall(false); return }
    field.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') setState(s => ({ ...s, open: false })) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const ask = async (q) => {
    const question = q.trim()
    if (!question || busy) return
    const byVoice = voiced.current
    voiced.current = false
    unlock()
    stopTalking()
    const next = [...messages, { role: 'user', content: question }]
    setState(s => ({ ...s, messages: next })); setInput(''); setError(''); setBusy(true)
    trackEvent('assistant_question', { event_category: 'engagement' })
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}` },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.answer) throw new Error(data.error || 'Something went wrong. Please try again.')
      setState(s => ({ ...s, messages: [...next, { role: 'assistant', content: data.answer, links: data.links || [] }] }))
      if (byVoice) talk(data.answer, next.length)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const listen = () => {
    if (listening) { rec.current?.stop(); return }
    unlock()
    stopTalking()
    const r = new Recognition()
    r.lang = voiceLang
    r.interimResults = true
    r.onresult = (e) => {
      const said = [...e.results].map(x => x[0].transcript).join('')
      setInput(said)
      if (e.results[e.results.length - 1].isFinal) { voiced.current = true; ask(said) }
    }
    r.onerror = (e) => setError(
      e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Allow microphone access to ask by voice.'
      : e.error === 'no-speech' ? 'I didn’t catch that. Tap the mic and try again.'
      : e.error === 'aborted' ? '' : 'Voice isn’t working in this browser right now. Please type your question.')
    r.onend = () => setListening(false)
    rec.current = r
    setError(''); setListening(true)
    trackEvent('assistant_voice', { event_category: 'engagement' })
    r.start()
  }

  const startCall = () => { rec.current?.abort(); stopTalking(); setError(''); setInCall(true); trackEvent('assistant_call', { event_category: 'engagement' }) }
  // What was said on the call joins the chat, so the visitor can scroll back and follow up in text.
  const saveCall = useCallback((turns) => {
    if (turns.length) setState(s => ({ ...s, messages: [...s.messages, ...turns] }))
  }, [])

  const setOpen = (v) => setState(s => ({ ...s, open: v }))
  const reset = () => { setState(s => ({ ...s, messages: [] })); setError('') }

  if (!open) {
    return (
      <button type="button" className="ask-fab" onClick={() => setOpen(true)} aria-label="Ask Vikku a question">
        <AskAvatar size={30} /><span>Ask Vikku</span>
      </button>
    )
  }

  return (
    <section className="ask-panel" role="dialog" aria-label="Ask Vikku">
      <header>
        <AskAvatar size={46} level={level} mode={listening ? 'listening' : playing?.state === 'speaking' ? 'speaking' : busy || playing ? 'thinking' : 'idle'} />
        <div><strong>Vikku</strong><small>{listening ? 'Listening…' : playing?.state === 'speaking' ? 'Speaking…' : busy ? 'Thinking…' : 'AI assistant · answers from our website'}</small></div>
        {canCall && !inCall && <button type="button" className="ask-callbtn" onClick={startCall} aria-label="Start a live voice call"><Phone size={16} /> Call</button>}
        {messages.length > 0 && !inCall && <button type="button" className="ask-reset" onClick={reset}>New chat</button>}
        <button type="button" className="ask-close" onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
      </header>

      {inCall ? <AskCall endpoint={ENDPOINT} headers={HEADERS} onTurns={saveCall} onClose={() => setInCall(false)} /> : <>
      <div className="ask-list" ref={list} aria-live="polite">
        {messages.length === 0 && (
          <div className="ask-hello">
            <p>Hi, I’m Vikku, the AI assistant for Vikku Labs. Ask me anything about our services, products, past work, prices or how to get started.{Recognition ? ' Type, or tap the mic and just talk to me.' : ''}</p>
            {canCall && <button type="button" className="ask-callcta" onClick={startCall}><Phone size={18} /> Talk to Vikku on a live call</button>}
            <div className="ask-starters">{STARTERS.map(s => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}</div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`ask-msg ${m.role}`}>
            {m.role === 'assistant' ? <Rich text={m.content} /> : <p>{m.content}</p>}
            {m.role === 'assistant' && (playing?.i === i
              ? <button type="button" className="ask-say on" onClick={stopTalking}><Square size={12} /> {playing.state === 'loading' ? 'Getting ready…' : 'Stop'}</button>
              : <button type="button" className="ask-say" onClick={() => { unlock(); talk(m.content, i) }} aria-label="Read this answer aloud"><Volume2 size={14} /> Listen</button>)}
            {m.links?.length > 0 && (
              <div className="ask-links">
                {m.links.map(l => <Link key={l.url} to={l.url.replace(SITE, '') || '/'}>{l.title} →</Link>)}
              </div>
            )}
          </div>
        ))}
        {busy && <div className="ask-msg assistant ask-typing" aria-label="Thinking"><i /><i /><i /></div>}
        {error && <p className="ask-error" role="alert">{error}</p>}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); ask(input) }}>
        {Recognition && (
          <select className="ask-lang" value={voiceLang} onChange={e => setState(s => ({ ...s, voiceLang: e.target.value }))} aria-label="Voice language">
            {VOICE_LANGS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        )}
        <input ref={field} value={input} onChange={e => setInput(e.target.value)} placeholder={listening ? 'Listening…' : 'Ask a question…'} maxLength={1000} aria-label="Your question" />
        {Recognition && (
          <button type="button" className={`ask-mic${listening ? ' on' : ''}`} onClick={listen} disabled={busy} aria-label={listening ? 'Stop listening' : 'Ask by voice'} aria-pressed={listening}><Mic size={18} /></button>
        )}
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send"><Send size={18} /></button>
      </form>
      <p className="ask-note">AI answers can be wrong. For anything important, <a href="mailto:connect@vikku.in">email us</a>.</p>
      </>}
    </section>
  )
}
