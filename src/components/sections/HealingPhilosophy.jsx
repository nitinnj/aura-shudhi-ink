/**
 * HealingPhilosophy.jsx
 * A rich editorial section explaining Anita's three pillars:
 * Flower · Water · Aura
 * Place between ServicesStrip and GallerySection on HomePage
 */

const pillars = [
    {
      symbol: '🌸',
      number: '01',
      title: 'The Language of Flowers',
      subtitle: 'Bach Flower Remedies',
      body: `Dr Edward Bach discovered that flowers carry a living intelligence — a precise vibrational frequency that speaks directly to our emotional body. The 38 remedies he found are not drugs or supplements. They are messages from nature, translated into medicine for the soul.
  
  Anita works with these essences the way a translator works with poetry: carefully, listening for what is beneath the words. Each consultation is a conversation between your emotional landscape and the flower world. The remedy that emerges is singular — yours alone.`,
      accent: 'var(--dusty-rose)',
      bg: 'var(--warm-white)',
    },
    {
      symbol: '🌊',
      number: '02',
      title: 'The Living River',
      subtitle: 'Ganga Dubki',
      body: `The Ganga is not simply a river. She is a consciousness — ancient, aware, and actively receptive to prayer. The practice of Dubki, of ritual immersion, is one of the oldest healing technologies known to humanity. Water holds intention. It holds grief. And then it releases both.
  
  To stand in the Ganga before dawn, in the cold and the silence, while the sun rises over the mountains — this is not metaphor. Something genuinely dissolves. Something genuinely returns. Participants consistently describe the experience as before and after.`,
      accent: 'var(--river-blue)',
      bg: '#F5F8FA',
    },
    {
      symbol: '✨',
      number: '03',
      title: 'The Luminous Field',
      subtitle: 'Aura Cleansing',
      body: `Every living being is surrounded by an energetic field — the aura — that absorbs the impressions of experience: trauma, fear, the energy of environments and relationships. Over time, this field becomes congested. The body registers this as fatigue, heaviness, or a sense that something is "off" without knowing why.
  
  Anita's aura cleansing practice uses sound, sacred tools, prayer, and intention to clear and re-harmonise this field. It is not performance. It is precise, quiet work — with results that clients often describe as feeling lighter, clearer, and more like themselves than they have in years.`,
      accent: 'var(--gold)',
      bg: 'var(--cream)',
    },
  ]
  
  export default function HealingPhilosophy() {
    return (
      <section style={{ background: 'var(--cream)', padding: 'clamp(5rem,9vw,7rem) 0' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', padding: '0 clamp(1.25rem,5vw,3rem)', marginBottom: 'clamp(3rem,6vw,5rem)' }}>
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--sage)', fontFamily: 'var(--font-serif)', marginBottom: '0.8rem' }}>
            The Practice
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--charcoal)',
            marginBottom: '1.2rem',
          }}>
            Three Paths, One Wholeness
          </h2>
          <p style={{ color: 'var(--brown)', maxWidth: '540px', margin: '0 auto', lineHeight: 1.9, fontSize: 'clamp(0.9rem,1.5vw,1rem)', fontFamily: 'var(--font-serif)', opacity: 0.82 }}>
            Anita's healing work moves through three interconnected streams — each complete in itself, each amplifying the others.
          </p>
          <div style={{ width: '32px', height: '1px', background: 'var(--gold)', margin: '1.5rem auto 0', opacity: 0.5 }} />
        </div>
  
        {/* Pillars */}
        {pillars.map((p, i) => (
          <div key={p.number}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              background: p.bg,
              borderTop: '1px solid rgba(201,169,110,0.1)',
              borderBottom: i === pillars.length - 1 ? '1px solid rgba(201,169,110,0.1)' : 'none',
            }}
          >
            {/* Number + symbol column */}
            <div style={{
              display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
              padding: 'clamp(3rem,6vw,5rem) clamp(2rem,5vw,4rem)',
              background: 'var(--charcoal)',
              position: 'relative', overflow: 'hidden',
              minHeight: '280px',
            }}>
              {/* Huge number watermark */}
              <div style={{
                position: 'absolute', bottom: '-1rem', right: '-0.5rem',
                fontFamily: 'var(--font-display)', fontSize: 'clamp(7rem,15vw,11rem)',
                fontWeight: 300, color: 'rgba(201,169,110,0.07)',
                lineHeight: 1, userSelect: 'none',
              }}>{p.number}</div>
  
              <div style={{ fontSize: 'clamp(2.5rem,5vw,3.5rem)', marginBottom: '1.2rem', filter: 'drop-shadow(0 0 20px rgba(201,169,110,0.2))' }}>
                {p.symbol}
              </div>
              <div style={{ width: '28px', height: '1px', background: p.accent, opacity: 0.7, marginBottom: '1rem' }} />
              <p style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
                fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', color: 'var(--gold-light)',
                textAlign: 'center', lineHeight: 1.3,
              }}>
                {p.subtitle}
              </p>
              <p style={{
                fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--sage)', marginTop: '0.5rem', fontFamily: 'var(--font-serif)', opacity: 0.7,
                textAlign: 'center',
              }}>
                {p.number} of 03
              </p>
            </div>
  
            {/* Text column */}
            <div style={{
              padding: 'clamp(3rem,6vw,5rem) clamp(1.5rem,5vw,4rem)',
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
            }}>
              <p style={{
                fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase',
                color: p.accent, marginBottom: '0.8rem', fontFamily: 'var(--font-serif)',
              }}>
                {p.subtitle}
              </p>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
                fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: 'var(--charcoal)', marginBottom: '1.8rem',
              }}>
                {p.title}
              </h3>
              {p.body.split('\n\n').map((para, j) => (
                <p key={j} style={{
                  color: 'var(--brown)', lineHeight: 1.95, fontSize: 'clamp(0.9rem,1.4vw,1rem)',
                  fontFamily: 'var(--font-serif)', marginBottom: '1.1rem', opacity: 0.88,
                }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
      </section>
    )
  }