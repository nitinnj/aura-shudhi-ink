import { useState } from 'react'

export default function MoonCard({ moon, index }) {
  const [open, setOpen] = useState(false)

  // Determine if past/upcoming
  const moonDate = new Date(moon.date)
  const now = new Date()
  const isPast = moonDate < now
  const isNext = !isPast && index === 0

  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        border: open
          ? '1px solid var(--gold)'
          : isPast
          ? '1px solid rgba(201,169,110,0.1)'
          : '1px solid rgba(201,169,110,0.22)',
        background: open
          ? 'rgba(232,213,176,0.1)'
          : isPast
          ? 'rgba(60,50,35,0.3)'
          : 'rgba(255,250,240,0.04)',
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'all 0.3s var(--ease-smooth)',
        position: 'relative',
        overflow: 'hidden',
        opacity: isPast ? 0.5 : 1,
      }}
    >
      {/* Next retreat badge */}
      {isNext && (
        <div style={{
          position: 'absolute', top: 0, right: 0,
          background: 'var(--gold)', color: 'var(--charcoal)',
          fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase',
          padding: '0.25rem 0.7rem', fontFamily: 'var(--font-serif)',
        }}>
          Next →
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, paddingRight: '1rem' }}>
          <p style={{
            fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: isPast ? 'var(--sage)' : 'var(--river-blue)', marginBottom: '0.35rem',
            fontFamily: 'var(--font-serif)',
          }}>
            {moon.date}
            {moon.nakshatra && (
              <span style={{ color: 'rgba(201,169,110,0.5)', marginLeft: '0.6rem' }}>. {moon.nakshatra}</span>
            )}
          </p>
          <h3 style={{
            color: open ? 'var(--gold)' : 'var(--gold-light)',
            fontWeight: 400, fontSize: '1.05rem', fontStyle: 'italic',
            marginBottom: '0.25rem', fontFamily: 'var(--font-display)',
            transition: 'color 0.25s',
          }}>
            {moon.month} Full Moon
          </h3>
          <p style={{ color: 'var(--gold)', fontSize: '0.78rem', fontFamily: 'var(--font-serif)', opacity: 0.8 }}>
            {moon.name}
          </p>
        </div>
        <div style={{
          fontSize: '1.6rem', lineHeight: 1,
          filter: isPast ? 'grayscale(1) brightness(0.5)' : 'drop-shadow(0 0 8px rgba(201,169,110,0.3))',
          transition: 'transform 0.3s',
          transform: open ? 'rotate(-8deg) scale(1.1)' : 'none',
        }}>🌕</div>
      </div>

      {/* Collapsed preview */}
      {!open && (
        <p style={{
          marginTop: '0.8rem', fontSize: '0.8rem', color: 'var(--mist)',
          opacity: 0.55, fontFamily: 'var(--font-serif)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {moon.activity}
        </p>
      )}

      {/* Expanded */}
      {open && (
        <div style={{
          marginTop: '1.2rem', paddingTop: '1.2rem',
          borderTop: '1px solid rgba(232,213,176,0.15)',
          animation: 'fadeUp 0.3s ease both',
        }}>
          <p style={{
            color: 'var(--mist)', fontSize: '0.88rem', lineHeight: 1.85,
            fontFamily: 'var(--font-serif)', marginBottom: '1rem',
          }}>
            <span style={{ color: 'var(--gold)', marginRight: '0.5rem', opacity: 0.7 }}>✦</span>
            {moon.activity}
          </p>
          {moon.detail && (
            <p style={{
              color: 'var(--mist)', fontSize: '0.84rem', lineHeight: 1.8,
              fontFamily: 'var(--font-serif)', opacity: 0.7, marginBottom: '1rem',
              borderLeft: '2px solid rgba(201,169,110,0.25)', paddingLeft: '0.9rem',
            }}>
              {moon.detail}
            </p>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <p style={{ color: 'var(--river-blue)', fontSize: '0.72rem', fontFamily: 'var(--font-serif)', opacity: 0.75 }}>
              Pre-dawn . Ganga Ghat . Rishikesh
            </p>
            {moon.spots && (
              <p style={{ color: 'var(--gold)', fontSize: '0.65rem', letterSpacing: '0.1em', fontFamily: 'var(--font-serif)', opacity: 0.6 }}>
                {moon.spots}
              </p>
            )}
          </div>
          {!isPast && (
            <a
              href={`https://wa.me/919821095769?text=Hi%20Anita%2C%20I%27d%20like%20to%20reserve%20a%20spot%20for%20the%20${encodeURIComponent(moon.date)}%20Purnima%20retreat`}
              target="_blank" rel="noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: 'inline-block', marginTop: '1rem',
                padding: '0.45rem 1.2rem',
                border: '1px solid rgba(201,169,110,0.4)',
                color: 'var(--gold)', fontSize: '0.68rem',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                fontFamily: 'var(--font-serif)',
                transition: 'background 0.2s',
              }}
            >
              Reserve This Date →
            </a>
          )}
        </div>
      )}
    </div>
  )
}
