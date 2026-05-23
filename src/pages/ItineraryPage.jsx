import { useState } from 'react'
import { itineraryDays } from '../data/itinerary'
import TimelineItem from '../components/ui/TimelineItem'
import GoldButton from '../components/ui/GoldButton'

const WHATSAPP = '919821095769'

export default function ItineraryPage() {
  const [activeDay, setActiveDay] = useState(0)
  const day = itineraryDays[activeDay]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: 'var(--nav-height)' }}>

      {/* Hero */}
      <div style={{
        padding: '5rem 2rem 4rem', textAlign: 'center',
        background: 'linear-gradient(to bottom, #1a3a4a, var(--charcoal))',
      }}>
        <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>◎</div>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
          3-Day Sacred Journey
        </p>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--gold-light)',
        }}>
          Retreat Itinerary
        </h1>
      </div>

      {/* Day tabs */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: '0',
        background: 'var(--warm-white)', borderBottom: '1px solid var(--gold-light)',
        overflowX: 'auto',
      }}>
        {itineraryDays.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            style={{
              padding: '1.2rem 2rem', border: 'none', background: 'none',
              fontFamily: 'var(--font-serif)', fontSize: '0.78rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: activeDay === i ? 'var(--gold)' : 'var(--sage)',
              borderBottom: activeDay === i ? `2px solid ${d.accentColor}` : '2px solid transparent',
              cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'color 0.2s',
            }}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Day content */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '4rem 2rem' }}>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'var(--charcoal)',
          textAlign: 'center', marginBottom: '3.5rem',
        }}>
          {day.title}
        </h2>

        {day.items.map((item, i) => (
          <TimelineItem
            key={i}
            item={item}
            index={i}
            total={day.items.length}
            accentColor={day.accentColor}
          />
        ))}
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', padding: '3rem 2rem 5rem' }}>
        <GoldButton
          href={`https://wa.me/${WHATSAPP}?text=Hi%20Anita%2C%20I%27d%20like%20to%20join%20the%20Ganga%20Dubki%20Retreat`}
        >
          Reserve Your Spot
        </GoldButton>
        <p style={{ marginTop: '1rem', color: 'var(--sage)', fontSize: '0.82rem', fontFamily: 'var(--font-serif)' }}>
          Limited spots available each Purnima
        </p>
      </div>
    </div>
  )
}
