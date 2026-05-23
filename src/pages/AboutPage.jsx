import Divider from '../components/ui/Divider'
import GoldButton from '../components/ui/GoldButton'

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: 'var(--nav-height)' }}>

      {/* Hero */}
      <div style={{
        padding: 'clamp(3.5rem,7vw,5rem) clamp(1.25rem,5vw,2rem) clamp(2.5rem,6vw,4rem)', textAlign: 'center',
        background: 'linear-gradient(to bottom, var(--charcoal), #2a1a0e)',
      }}>
        <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>🌸</div>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
          The Healer
        </p>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--gold-light)', margin: 0,
        }}>
          Anita Shah
        </h1>
      </div>

      {/* Portrait + Bio */}
      <div style={{
        maxWidth: '1000px', margin: '0 auto', padding: '5rem 2rem',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '4rem', alignItems: 'start',
      }}>
        <div style={{ position: 'relative' }}>
          <div style={{ aspectRatio: '4/5', background: 'var(--charcoal)', overflow: 'hidden' }}>
            <img
              src="/images/img1.jpg"
              alt="Anita Shah"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{
            position: 'absolute', top: '12px', left: '12px', right: '-12px', bottom: '-12px',
            border: '1px solid var(--gold-light)', zIndex: -1,
          }} />
        </div>

        <div>
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>
            Bach Flower Practitioner . Aura Healer
          </p>

          {[
            'Anita Shah is a devoted practitioner of Bach Flower Remedies and aura healing, guided by the grace of Maa Kali and a lifelong faith in Maa Ganga. Born and raised in Mumbai, her journey into sacred healing began during a period of profound personal transformation, when she sought relief from grief and fear through the gentle intelligence of flower essences.',
            'For eight years, Anita has held space for seekers navigating grief, fear, anxiety, and spiritual disconnection. She trained under certified Bach Foundation practitioners and deepened her practice through pilgrimage, prayer, and the direct teachings of the Ganga.',
            'Every Purnima (full moon), Anita leads the Ganga Dubki Retreat  -  an immersive sacred journey combining ritual immersion in the holy river, aura cleansing, and pilgrimage to ancient temples including Dhari Devi Mandir, Kaichi Dham (Neem Karoli Baba Ashram), and the evening Aarti at Triveni Ghat.',
            'She also offers individual Bach Flower consultations, which she conducts in Mumbai and via online sessions. Each remedy blend is handcrafted with prayer and precision, addressing the emotional patterns that underlie physical and spiritual imbalance.',
          ].map((p, i) => (
            <p key={i} style={{ color: 'var(--brown)', lineHeight: 1.95, marginBottom: '1.4rem', fontSize: '1rem', fontFamily: 'var(--font-serif)' }}>
              {p}
            </p>
          ))}

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <GoldButton to="/services">Explore Services</GoldButton>
            <GoldButton to="/retreat" variant="outline">Join a Retreat</GoldButton>
          </div>
        </div>
      </div>

      <Divider />

      {/* Credentials */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem 5rem' }}>
        <p style={{ textAlign: 'center', fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '3rem', fontFamily: 'var(--font-serif)' }}>
          Practice & Lineage
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
          {[
            { icon: '🌸', title: 'Bach Flower Remedies', desc: 'Certified practitioner in the original Bach system of 38 flower essences' },
            { icon: '✨', title: 'Aura Cleansing', desc: 'Eight years of energetic healing practice guided by prayer and intention' },
            { icon: '🌊', title: 'Ganga Dubki Retreats', desc: 'Annual Purnima retreats in Rishikesh since 2017' },
            { icon: '◎', title: '1:1 Sessions', desc: 'Mumbai and online sessions for individuals and families' },
          ].map(c => (
            <div key={c.title} style={{ padding: '2rem', border: '1px solid var(--gold-light)', background: 'var(--warm-white)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.8rem' }}>{c.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', letterSpacing: '0.08em', color: 'var(--brown)', marginBottom: '0.6rem' }}>{c.title}</h3>
              <p style={{ color: 'var(--sage)', fontSize: '0.85rem', lineHeight: 1.75 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
