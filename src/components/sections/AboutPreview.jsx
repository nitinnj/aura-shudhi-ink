import { Link } from 'react-router-dom'

export default function AboutPreview() {
  return (
    <section
      className="about-grid"
      style={{
        maxWidth: 'var(--max-width)', margin: '0 auto',
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 5vw, 3rem)',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: 'clamp(2.5rem, 5vw, 5rem)', alignItems: 'center',
      }}
    >
      {/* Portrait */}
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '16px', left: '-16px', right: '16px', bottom: '-16px', border: '1px solid var(--gold-light)', zIndex: 0, pointerEvents: 'none' }} />
        <div style={{ aspectRatio: '4/5', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
          <img src="/images/img1.jpg" alt="Anita Shah  -  Aurra Shuddhi"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(44,36,22,0.55) 0%, transparent 50%)' }} />
          <div style={{
            position: 'absolute', bottom: '1.5rem', left: '1.5rem',
            background: 'rgba(44,36,22,0.78)', backdropFilter: 'blur(10px)',
            padding: '0.6rem 1.2rem', borderLeft: '2px solid var(--gold)',
          }}>
            <p style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', margin: 0, fontFamily: 'var(--font-serif)' }}>
              Bach Flower Practitioner
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--mist)', margin: '0.2rem 0 0', opacity: 0.8, fontFamily: 'var(--font-serif)' }}>
              8+ Years . Mumbai & Rishikesh
            </p>
          </div>
        </div>
      </div>

      {/* Text */}
      <div>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)' }}>
          The Healer
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--charcoal)', marginBottom: '0.4rem' }}>
          Anita Shah
        </h2>
        <div style={{ width: '32px', height: '1px', background: 'var(--gold)', marginBottom: '1.8rem', opacity: 0.7 }} />

        <p style={{ color: 'var(--brown)', lineHeight: 2, marginBottom: '1.2rem', fontSize: 'clamp(0.92rem,1.5vw,1rem)', fontFamily: 'var(--font-serif)' }}>
          A devoted practitioner of Bach Flower Remedies and aura healing, guided by the grace of Maa Kali and a lifelong faith in Maa Ganga.
        </p>
        <p style={{ color: 'var(--brown)', lineHeight: 2, marginBottom: '2.2rem', fontSize: 'clamp(0.92rem,1.5vw,1rem)', fontFamily: 'var(--font-serif)', opacity: 0.85 }}>
          Every Purnima, she leads the Ganga Dubki Retreat  -  a sacred journey of immersion, pilgrimage, and collective healing in the holy city of Rishikesh.
        </p>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '1rem', marginBottom: '2.5rem',
          borderTop: '1px solid var(--gold-light)', paddingTop: '1.5rem',
        }}>
          {[
            { num: '8+',  label: 'Years of Practice' },
            { num: '12×', label: 'Purnima Retreats / yr' },
            { num: '38',  label: 'Bach Flower Remedies' },
            { num: '∞',   label: 'Ganga Ma\'s Grace' },
          ].map(s => (
            <div key={s.label}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,3vw,1.6rem)', color: 'var(--gold)', lineHeight: 1, marginBottom: '0.2rem' }}>{s.num}</p>
              <p style={{ fontSize: '0.72rem', color: 'var(--sage)', letterSpacing: '0.08em', fontFamily: 'var(--font-serif)' }}>{s.label}</p>
            </div>
          ))}
        </div>

        <Link to="/about" style={{
          fontFamily: 'var(--font-serif)', fontSize: '0.75rem',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--gold-dark)', borderBottom: '1px solid var(--gold)',
          paddingBottom: '3px', display: 'inline-block',
        }}>
          Read Anita's Story →
        </Link>
      </div>
    </section>
  )
}
