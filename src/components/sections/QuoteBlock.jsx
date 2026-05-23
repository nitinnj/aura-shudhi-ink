export default function QuoteBlock({ quote, author }) {
  return (
    <section style={{
      padding: '5.5rem 3rem', textAlign: 'center',
      background: 'linear-gradient(to bottom, var(--warm-white), var(--cream))',
      position: 'relative',
    }}>
      {/* Large decorative om */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '12rem', color: 'var(--gold)', opacity: 0.03,
        fontFamily: 'serif', lineHeight: 1, pointerEvents: 'none',
        userSelect: 'none',
      }}>ॐ</div>

      <div style={{ position: 'relative', maxWidth: '620px', margin: '0 auto' }}>
        <div style={{ fontSize: '2.5rem', color: 'var(--gold-light)', lineHeight: 1, marginBottom: '1.2rem', opacity: 0.5, fontFamily: 'serif' }}>"</div>
        <p style={{
          fontStyle: 'italic',
          fontSize: 'clamp(1.2rem, 2.4vw, 1.7rem)',
          color: 'var(--brown)', lineHeight: 1.75,
          letterSpacing: '0.01em',
          fontFamily: 'var(--font-display)', fontWeight: 300,
        }}>
          {quote}
        </p>
        <div style={{ width: '24px', height: '1px', background: 'var(--gold)', margin: '1.8rem auto', opacity: 0.5 }} />
        <p style={{ color: 'var(--sage)', fontSize: '0.78rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-serif)' }}>
           -  {author}
        </p>
      </div>
    </section>
  )
}
