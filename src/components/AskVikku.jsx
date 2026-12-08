import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Mic, Send, Sparkles, Volume2, X } from 'lucide-react'
import { trackEvent } from '../utils/analytics'

// "Ask Vikku": a chat panel that answers questions about the site from its own pages and blog.
// The answers come from the site-assistant edge function. The chat lives in sessionStorage, so it
// stays open, with its history, while the visitor follows links to other pages.
const ENDPOINT = import.meta.env.VITE_ASSISTANT_URL || `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/site-assistant`
const KEY = 'ask-vikku'
const SITE = /^https:\/\/(www\.)?vikku\.in/
const STARTERS = ['What services do you offer?', 'Show me your products', 'How much does an app cost?', 'How do I start a project?']

// Voice uses the browser's own speech recognition and text-to-speech, so there's no extra service or
// cost. Recognition exists in Chrome, Edge and Safari; the mic only shows where it does.
const Recognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window
const VOICE_LANGS = [['en-IN', 'EN'], ['te-IN', 'తె'], ['hi-IN', 'हि']]
const langOf = (text) => /[\u0C00-\u0C7F]/.test(text) ? 'te-IN' : /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN'
const plain = (md) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').replace(/^\s*[-•*]\s+/gm, '')

function speak(text) {
  if (!canSpeak) return
  const synth = window.speechSynthesis
  synth.cancel()
  const lang = langOf(text)
  const voices = synth.getVoices()
  const voice = voices.find(v => v.lang.replace('_', '-') === lang) || voices.find(v => v.lang.startsWith(lang.slice(0, 2)))
  // ponytail: a device with no Telugu or Hindi voice would read the script as gibberish, so it shows text only.
  if (!voice && lang !== 'en-IN') return
  const u = new SpeechSynthesisUtterance(plain(text))
  u.lang = lang
  if (voice) u.voice = voice
  synth.speak(u)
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
  const list = useRef(null)
  const field = useRef(null)
  const rec = useRef(null)
  const voiced = useRef(false) // the pending question was spoken, so read the answer aloud
  const { open, messages, voiceLang } = state

  useEffect(() => { sessionStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }) }, [messages.length, busy, open])
  useEffect(() => {
    if (!open) { rec.current?.abort(); hush(); return }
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
    hush()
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
      if (byVoice) speak(data.answer)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const listen = () => {
    if (listening) { rec.current?.stop(); return }
    hush()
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

  const setOpen = (v) => setState(s => ({ ...s, open: v }))
  const reset = () => { setState(s => ({ ...s, messages: [] })); setError('') }

  if (!open) {
    return (
      <button type="button" className="ask-fab" onClick={() => setOpen(true)} aria-label="Ask Vikku a question">
        <Sparkles size={18} /><span>Ask Vikku</span>
      </button>
    )
  }

  return (
    <section className="ask-panel" role="dialog" aria-label="Ask Vikku">
      <header>
        <div><strong>Ask Vikku</strong><small>Answers from our website and guides</small></div>
        {messages.length > 0 && <button type="button" className="ask-reset" onClick={reset}>New chat</button>}
        <button type="button" className="ask-close" onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
      </header>

      <div className="ask-list" ref={list} aria-live="polite">
        {messages.length === 0 && (
          <div className="ask-hello">
            <p>Hi! Ask me anything about Vikku Labs: our services, products, past work, prices or how to get started.{Recognition ? ' Type, or tap the mic and ask out loud.' : ''}</p>
            <div className="ask-starters">{STARTERS.map(s => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}</div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`ask-msg ${m.role}`}>
            {m.role === 'assistant' ? <Rich text={m.content} /> : <p>{m.content}</p>}
            {m.role === 'assistant' && canSpeak && <button type="button" className="ask-say" onClick={() => speak(m.content)} aria-label="Read this answer aloud"><Volume2 size={14} /> Listen</button>}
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
    </section>
  )
}
