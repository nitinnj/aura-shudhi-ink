import { useState, useEffect } from 'react'

const WhatsAppSVG = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.106 1.512 5.833L0 24l6.353-1.49A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.793 9.793 0 01-5.017-1.381l-.36-.214-3.73.875.906-3.63-.234-.374A9.79 9.79 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
  </svg>
)

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // Show after scrolling 400px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Auto-expand once after 8s
  useEffect(() => {
    const t = setTimeout(() => {
      if (!dismissed) setExpanded(true)
      setTimeout(() => setExpanded(false), 5000)
    }, 8000)
    return () => clearTimeout(t)
  }, [])

  if (dismissed) return null

  return (
    <div style={{
      position: 'fixed', bottom: 'clamp(1.2rem,4vw,2rem)', right: 'clamp(1.2rem,4vw,2rem)',
      zIndex: 500,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.6rem',
    }}>

      {/* Tooltip bubble */}
      {expanded && (
        <div style={{
          background: 'white', boxShadow: '0 4px 32px rgba(0,0,0,0.14)',
          padding: '0.9rem 1.1rem', maxWidth: '220px',
          border: '1px solid rgba(201,169,110,0.2)',
          animation: 'fadeUp 0.35s ease both',
          position: 'relative',
        }}>
          {/* Close */}
          <button
            onClick={() => setExpanded(false)}
            style={{
              position: 'absolute', top: '0.4rem', right: '0.4rem',
              background: 'none', border: 'none', color: 'var(--sage)',
              cursor: 'pointer', padding: '4px', opacity: 0.6,
            }}
          >
            <CloseIcon />
          </button>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.82rem', color: 'var(--charcoal)', lineHeight: 1.65, marginBottom: '0.5rem', paddingRight: '1rem' }}>
            Questions about a retreat or session?
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>
            Anita replies personally ✦
          </p>
          {/* Bubble tail */}
          <div style={{
            position: 'absolute', bottom: '-8px', right: '20px',
            width: 0, height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '8px solid white',
          }} />
        </div>
      )}

      {/* Main button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        {/* Dismiss */}
        <button
          onClick={() => setDismissed(true)}
          style={{
            width: '28px', height: '28px', borderRadius: '50%',
            background: 'rgba(44,36,22,0.6)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: 'rgba(255,255,255,0.6)',
            cursor: 'pointer', fontSize: '0.65rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          title="Dismiss"
        >
          ✕
        </button>

        {/* WhatsApp button */}
        <a
          href="https://wa.me/919821095769?text=Hi%20Anita%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20healing%20services"
          target="_blank" rel="noreferrer"
          onClick={() => setExpanded(false)}
          style={{
            width: '56px', height: '56px', borderRadius: '50%',
            background: '#25D366', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s',
            position: 'relative',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(37,211,102,0.55)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)' }}
        >
          <WhatsAppSVG />
          {/* Pulse ring */}
          <span style={{
            position: 'absolute', inset: '-4px', borderRadius: '50%',
            border: '2px solid rgba(37,211,102,0.4)',
            animation: 'pulseGold 2.5s ease-in-out infinite',
          }} />
        </a>
      </div>
    </div>
  )
}