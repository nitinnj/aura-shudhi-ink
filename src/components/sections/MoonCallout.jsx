import { Link } from 'react-router-dom'
import { fullMoons } from '../../data/moonCalendar'

export default function MoonCallout() {
  const now  = new Date()
  const next = fullMoons.find(m => new Date(m.date) >= now) || fullMoons[fullMoons.length - 1]

  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--charcoal)', padding: 'clamp(4rem,8vw,6rem) clamp(1.25rem,5vw,3rem)' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url('/images/img10.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.14, zIndex: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 25%, var(--charcoal) 78%)', zIndex: 1 }} />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
        <div style={{ fontSize: 'clamp(2rem,5vw,3rem)', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 20px rgba(201,169,110,0.3))' }}>🌕</div>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', fontFamily: 'var(--font-serif)', opacity: 0.85 }}>
          Every Purnima
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', color: 'var(--gold-light)', marginBottom: '1.2rem' }}>
          Ganga Dubki under the Full Moon
        </h2>

        {/* Next date */}
        <div style={{ display: 'inline-block', border: '1px solid rgba(201,169,110,0.22)', padding: '0.8rem 2rem', marginBottom: '1.8rem', background: 'rgba(201,169,110,0.05)' }}>
          <p style={{ fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '0.3rem', fontFamily: 'var(--font-serif)' }}>Next Retreat</p>
          <p style={{ color: 'var(--gold-light)', fontSize: 'clamp(0.9rem,2vw,1rem)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            {next.date} . {next.name}
          </p>
          {next.nakshatra && (
            <p style={{ color: 'var(--river-blue)', fontSize: '0.72rem', marginTop: '0.3rem', fontFamily: 'var(--font-serif)', opacity: 0.65 }}>
              {next.nakshatra} Nakshatra
            </p>
          )}
        </div>

        <p style={{ color: 'var(--mist)', maxWidth: '440px', margin: '0 auto 2.5rem', lineHeight: 1.9, fontSize: 'clamp(0.85rem,1.5vw,0.95rem)', opacity: 0.75, fontFamily: 'var(--font-serif)' }}>
          We gather at the sacred Ganga ghat before dawn  -  immerse, cleanse, and journey to Dhari Devi, Kaichi Dham, and the evening Aarti at Triveni Ghat.
        </p>

        <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/calendar" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.68rem,1.5vw,0.75rem)', letterSpacing: '0.2em', textTransform: 'uppercase', padding: 'clamp(0.7rem,1.5vw,0.85rem) clamp(1.5rem,3vw,2.2rem)', background: 'var(--gold)', color: 'var(--charcoal)' }}>
            View Full Calendar
          </Link>
          <a href="https://wa.me/919821095769?text=Hi%20Anita%2C%20I%27d%20like%20to%20join%20the%20Ganga%20Dubki%20Retreat"
            target="_blank" rel="noreferrer"
            style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.68rem,1.5vw,0.75rem)', letterSpacing: '0.2em', textTransform: 'uppercase', padding: 'clamp(0.7rem,1.5vw,0.85rem) clamp(1.5rem,3vw,2.2rem)', border: '1px solid rgba(201,169,110,0.38)', color: 'var(--gold-light)' }}>
            Reserve a Spot
          </a>
        </div>
      </div>
    </section>
  )
}
