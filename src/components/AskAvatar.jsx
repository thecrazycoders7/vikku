import { useEffect, useRef } from 'react'

// The face of "Ask Vikku": an illustrated assistant (not a real person) that blinks, leans in while
// listening and moves its mouth with the loudness of the voice it's playing. `level()` returns 0–1.
// mode: idle | listening | thinking | speaking
export default function AskAvatar({ mode = 'idle', level, size = 48 }) {
  const mouth = useRef(null)
  const smile = useRef(null)

  useEffect(() => {
    if (mode !== 'speaking') {
      mouth.current?.setAttribute('ry', '0')
      smile.current?.setAttribute('opacity', '1')
      return
    }
    smile.current?.setAttribute('opacity', '0')
    let raf
    let shown = 0
    const tick = () => {
      const target = Math.min(1, (level?.() ?? 0) * 1.6)
      shown += (target - shown) * 0.45 // ease, so the mouth doesn't flicker
      mouth.current?.setAttribute('ry', (0.6 + shown * 5).toFixed(2))
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [mode, level])

  return (
    <span className={`ask-avatar ${mode}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <circle cx="50" cy="50" r="50" fill="#fff1e8" />
        {/* shoulders */}
        <path d="M14 100c2-17 17-26 36-26s34 9 36 26z" fill="#1a1612" />
        <path d="M41 74h18v8c0 4-4 7-9 7s-9-3-9-7z" fill="#c98b62" />
        {/* hair behind */}
        <path d="M24 50c-2-22 10-34 26-34s29 11 27 33c0 9-2 18-6 24l-4-20H33l-4 20c-3-6-5-14-5-23z" fill="#2b1d16" />
        {/* face */}
        <ellipse cx="50" cy="49" rx="20" ry="24" fill="#d99b70" />
        <ellipse cx="30.5" cy="51" rx="3.2" ry="5" fill="#d99b70" />
        <ellipse cx="69.5" cy="51" rx="3.2" ry="5" fill="#d99b70" />
        {/* fringe */}
        <path d="M30 42c1-14 10-21 21-21 12 0 20 8 20 20-6-5-13-9-22-10-4 5-10 9-19 11z" fill="#2b1d16" />
        {/* brows and eyes */}
        <path d="M37 41.5q5-3 9 0M54 41.5q4-3 9 0" stroke="#2b1d16" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <g className="ask-eyes">
          <ellipse cx="41.5" cy="48" rx="2.6" ry="3.1" fill="#1a1612" />
          <ellipse cx="58.5" cy="48" rx="2.6" ry="3.1" fill="#1a1612" />
          <circle cx="42.4" cy="47" r=".8" fill="#fff" />
          <circle cx="59.4" cy="47" r=".8" fill="#fff" />
        </g>
        <path d="M50 51.5q-1.6 5 .4 6" stroke="#b97a52" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <ellipse cx="38" cy="58" rx="3.5" ry="2" fill="#e88f7a" opacity=".35" />
        <ellipse cx="62" cy="58" rx="3.5" ry="2" fill="#e88f7a" opacity=".35" />
        {/* mouth: a smile at rest, an opening that follows the voice while speaking */}
        <path ref={smile} d="M44 62.5q6 4.5 12 0" stroke="#8e3b2e" strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse ref={mouth} cx="50" cy="63.5" rx="4.2" ry="0" fill="#7a2e22" />
      </svg>
    </span>
  )
}
