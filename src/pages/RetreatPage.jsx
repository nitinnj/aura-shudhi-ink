import { Link } from 'react-router-dom'
import { retreatSteps } from '../data/retreat'
import TimelineItem from '../components/ui/TimelineItem'

export default function RetreatPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: 'var(--nav-height)' }}>

      {/* ── Hero ── */}
      <div style={{
        padding: 'clamp(3.5rem,7vw,5rem) clamp(1.25rem,5vw,2rem) clamp(2.5rem,6vw,4rem)', textAlign: 'center',
        background: 'linear-gradient(to bottom, var(--charcoal) 0%, #1a3a4a 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative ring */}
        <div style={{
          position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
          border: '1px solid rgba(201,169,110,0.12)', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)', pointerEvents: 'none',
        }} />
        <div style={{ fontSize: '2.5rem', marginBottom: '1.2rem' }}>🌊</div>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
          Purnima Retreat . Rishikesh
        </p>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(2rem, 5vw, 3.8rem)', color: 'var(--gold-light)', margin: '0 0 1.2rem',
        }}>
          Ganga Dubki Retreat
        </h1>
        <p style={{ color: 'var(--mist)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.9, opacity: 0.85, fontSize: '0.97rem', fontFamily: 'var(--font-serif)' }}>
          A full moon sacred pilgrimage  -  from pre-dawn immersion in Maa Ganga to Dhari Devi, Kaichi Dham, and the evening Aarti at Triveni Ghat. Held every Purnima.
        </p>
      </div>

      {/* ── Info bar ── */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap',
        padding: '2rem', background: 'var(--warm-white)',
        borderBottom: '1px solid var(--gold-light)',
      }}>
        {[
          { label: 'Location',   val: 'Rishikesh, Uttarakhand' },
          { label: 'Frequency',  val: 'Every Purnima (Full Moon)' },
          { label: 'Duration',   val: 'One Sacred Day' },
          { label: 'Guide',      val: 'Anita Shah' },
        ].map(b => (
          <div key={b.label} style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '0.3rem', fontFamily: 'var(--font-serif)' }}>{b.label}</p>
            <p style={{ color: 'var(--brown)', fontSize: '0.93rem', fontFamily: 'var(--font-serif)' }}>{b.val}</p>
          </div>
        ))}
      </div>

      {/* ── Timeline ── */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '4rem 2rem' }}>
        <p style={{ textAlign: 'center', fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '3.5rem', fontFamily: 'var(--font-serif)' }}>
          The Sacred Journey
        </p>
        {retreatSteps.map((step, i) => (
          <TimelineItem
            key={i}
            item={{ ...step, icon: step.icon, time: step.time, title: step.title, desc: step.desc, note: step.note }}
            index={i}
            total={retreatSteps.length}
            accentColor="var(--gold)"
          />
        ))}
      </div>

      {/* ── Dress code ── */}
      <div style={{
        maxWidth: '700px', margin: '0 auto 2rem', padding: '2rem',
        border: '1px solid var(--gold)', background: 'rgba(232,213,176,0.08)',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-dark)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
          Dress Code & Ritual Guidelines
        </p>
        <p style={{ color: 'var(--brown)', lineHeight: 1.9, fontSize: '0.95rem', fontFamily: 'var(--font-serif)' }}>
          All participants are requested to wear clean, light-coloured cotton garments  -  white or saffron preferred. Avoid synthetic materials during rituals. Carry a dry change of clothes, a small towel, and flowers for offering. Maintain a sattvic diet on retreat day. Arrive with an open heart and sincere intention.
        </p>
      </div>

      {/* ── CTA ── */}
      <div style={{ textAlign: 'center', padding: '3rem 2rem 5rem' }}>
        <a
          href="https://wa.me/919821095769?text=Hi%20Anita%2C%20I%27d%20like%20to%20join%20the%20Ganga%20Dubki%20Retreat"
          target="_blank" rel="noreferrer"
          style={{
            display: 'inline-block', padding: '0.9rem 2.5rem',
            background: 'var(--gold)', color: 'var(--charcoal)',
            fontFamily: 'var(--font-serif)', fontSize: '0.78rem',
            letterSpacing: '0.2em', textTransform: 'uppercase',
          }}
        >
          Reserve Your Spot
        </a>
        <p style={{ marginTop: '1rem', color: 'var(--sage)', fontSize: '0.82rem', fontFamily: 'var(--font-serif)' }}>
          Limited spots available each Purnima . WhatsApp Anita to enquire
        </p>
      </div>
    </div>
  )
}
