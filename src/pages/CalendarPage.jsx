import { fullMoons } from '../data/moonCalendar'
import MoonCard from '../components/ui/MoonCard'
import GoldButton from '../components/ui/GoldButton'

const WHATSAPP = '919821095769'

export default function CalendarPage() {
  const now = new Date()
  const upcoming = fullMoons.filter(m => new Date(m.date) >= now)
  const past     = fullMoons.filter(m => new Date(m.date) < now)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--charcoal)', paddingTop: 'var(--nav-height)' }}>

      {/* Hero */}
      <div style={{ padding: 'clamp(3rem,8vw,5.5rem) clamp(1.25rem,5vw,3rem) clamp(2.5rem,6vw,4rem)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative rings */}
        {[280, 480, 680].map(s => (
          <div key={s} style={{
            position: 'absolute', width: s, height: s, borderRadius: '50%',
            border: '1px solid rgba(201,169,110,0.06)',
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none',
          }} />
        ))}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 'clamp(2rem,5vw,3rem)', marginBottom: '1.2rem', filter: 'drop-shadow(0 0 24px rgba(201,169,110,0.35))' }}>🌕</div>
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
            Purnima Calendar . 2026-2027
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(2rem, 6vw, 3.5rem)', color: 'var(--gold-light)', marginBottom: '1.2rem',
          }}>
            Sacred Full Moon Retreats
          </h1>
          <p style={{ color: 'var(--mist)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.9, opacity: 0.78, fontSize: '0.95rem', fontFamily: 'var(--font-serif)' }}>
            Every Purnima we gather before dawn at the Ganga ghat in Rishikesh for sacred immersion, pilgrimage, and aura cleansing. Tap any card to explore the ritual and reserve your spot.
          </p>
        </div>
      </div>

      {/* Upcoming moons */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 clamp(1.25rem, 5vw, 2rem) 5rem' }}>

        {upcoming.length > 0 && (
          <>
            <p style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', opacity: 0.7 }}>
              Upcoming Retreats
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '0.9rem', marginBottom: '3rem' }}>
              {upcoming.map((moon, i) => <MoonCard key={moon.date} moon={moon} index={i} />)}
            </div>
          </>
        )}

        {past.length > 0 && (
          <>
            <p style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', opacity: 0.45, marginTop: '1rem' }}>
              Past Retreats
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '0.9rem' }}>
              {past.map((moon, i) => <MoonCard key={moon.date} moon={moon} index={-1} />)}
            </div>
          </>
        )}
      </div>

      {/* CTA */}
      <div style={{
        background: 'rgba(232,213,176,0.05)',
        borderTop: '1px solid rgba(201,169,110,0.15)',
        padding: 'clamp(3rem,7vw,4.5rem) clamp(1.25rem,5vw,2rem)',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '1.5rem', marginBottom: '1rem', opacity: 0.6 }}>✦</div>
        <p style={{ color: 'var(--mist)', fontSize: '0.95rem', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)', opacity: 0.85, maxWidth: '420px', margin: '0 auto 0.8rem' }}>
          Each retreat is limited to <strong style={{ color: 'var(--gold-light)' }}>12 participants</strong> to honour the intimacy of the sacred space.
        </p>
        <p style={{ color: 'var(--gold)', fontSize: '0.78rem', letterSpacing: '0.12em', marginBottom: '2rem', fontFamily: 'var(--font-serif)', opacity: 0.75 }}>
          WhatsApp Anita to reserve your spot on any upcoming Purnima.
        </p>
        <GoldButton href={`https://wa.me/${WHATSAPP}?text=Hi%20Anita%2C%20I%20would%20like%20to%20join%20the%20next%20Purnima%20retreat`}>
          Reserve Your Spot
        </GoldButton>
      </div>
    </div>
  )
}
