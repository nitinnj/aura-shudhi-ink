import { Link } from 'react-router-dom'

const services = [
  { icon: '🌸', num: '01', title: 'Bach Flower Remedies',  desc: 'Personalised emotional balancing through the 38 flower essences. Crafted with prayer and precision.', to: '/services' },
  { icon: '✨', num: '02', title: 'Aura Cleansing',        desc: 'Sacred clearing of your energetic field using sound, prayer, and intention.', to: '/services' },
  { icon: '🌊', num: '03', title: 'Ganga Dubki Retreat',  desc: 'Pre-dawn sacred immersion in Maa Ganga, every Purnima in Rishikesh.', to: '/retreat' },
  { icon: '◎',  num: '04', title: '1:1 Sessions',         desc: 'A private space for healing  -  in-person Mumbai or online, held with care by Anita.', to: '/services' },
]

export default function ServicesStrip() {
  return (
    <section style={{ background: 'var(--charcoal)', padding: 'clamp(4rem,8vw,6rem) clamp(1.25rem,5vw,3rem)' }}>
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 'clamp(2.5rem,5vw,3.5rem)' }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', fontFamily: 'var(--font-serif)', opacity: 0.8 }}>
            Sacred Offerings
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', color: 'var(--gold-light)' }}>
              Ways to Heal
            </h2>
            <Link to="/services" style={{ fontFamily: 'var(--font-serif)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', opacity: 0.7, borderBottom: '1px solid rgba(201,169,110,0.4)', paddingBottom: '2px' }}>
              All Services →
            </Link>
          </div>
          <div style={{ width: '32px', height: '1px', background: 'var(--gold)', marginTop: '1rem', opacity: 0.5 }} />
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          borderTop: '1px solid rgba(201,169,110,0.1)',
        }}>
          {services.map((s, i) => (
            <Link key={s.num} to={s.to} className="services-card"
              style={{
                display: 'block', padding: 'clamp(1.8rem,3vw,2.5rem) clamp(1.2rem,2vw,2rem)',
                borderRight: i < services.length - 1 ? '1px solid rgba(201,169,110,0.1)' : 'none',
                borderBottom: '1px solid rgba(201,169,110,0.1)',
                transition: 'background 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,169,110,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                <span style={{ fontSize: 'clamp(1.4rem,3vw,1.7rem)' }}>{s.icon}</span>
                <span style={{ fontSize: '0.65rem', color: 'rgba(201,169,110,0.28)', fontFamily: 'var(--font-serif)', letterSpacing: '0.1em' }}>{s.num}</span>
              </div>
              <h3 style={{ color: 'var(--gold-light)', fontWeight: 400, fontSize: 'clamp(0.9rem,2vw,1rem)', marginBottom: '0.7rem', fontFamily: 'var(--font-serif)', lineHeight: 1.3 }}>
                {s.title}
              </h3>
              <p style={{ color: 'var(--mist)', fontSize: '0.85rem', lineHeight: 1.78, opacity: 0.62 }}>
                {s.desc}
              </p>
              <p style={{ color: 'var(--gold)', fontSize: '0.7rem', marginTop: '1.2rem', letterSpacing: '0.1em', opacity: 0.65 }}>
                Learn more →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
