export default function TimelineItem({ item, index, total, accentColor = 'var(--gold)' }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '80px 1fr',
      gap: '1.5rem', marginBottom: '2.5rem', position: 'relative',
    }}>
      {index < total - 1 && (
        <div style={{
          position: 'absolute', left: '38px', top: '56px', bottom: '-2.5rem',
          width: '1px', background: `linear-gradient(to bottom, ${accentColor}55, transparent)`,
        }} />
      )}
      <div style={{ textAlign: 'center', paddingTop: '4px' }}>
        <div style={{
          width: '52px', height: '52px', borderRadius: '50%',
          border: `1px solid ${accentColor}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--warm-white)', margin: '0 auto', fontSize: '1.2rem',
        }}>
          {item.icon}
        </div>
        <p style={{ fontSize: '0.65rem', color: accentColor, marginTop: '0.4rem', letterSpacing: '0.1em', fontFamily: 'var(--font-serif)' }}>
          {String(index + 1).padStart(2, '0')}
        </p>
      </div>
      <div>
        <p style={{ fontSize: '0.72rem', color: 'var(--sage)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem', fontFamily: 'var(--font-serif)' }}>
          {item.time}
        </p>
        <h3 style={{ color: 'var(--charcoal)', fontWeight: 400, fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '0.6rem', fontFamily: 'var(--font-display)' }}>
          {item.title}
        </h3>
        <p style={{ color: 'var(--brown)', lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '0.7rem', fontFamily: 'var(--font-serif)' }}>
          {item.desc}
        </p>
        {item.note && (
          <div style={{ borderLeft: '2px solid var(--gold)', paddingLeft: '1rem', color: 'var(--gold-dark)', fontSize: '0.84rem', fontStyle: 'italic', lineHeight: 1.65 }}>
            {item.note}
          </div>
        )}
      </div>
    </div>
  )
}
