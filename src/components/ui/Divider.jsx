export default function Divider({ maxWidth = '280px', color = 'var(--gold-light)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '2.5rem auto', maxWidth }}>
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${color})` }} />
      <span style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>✦</span>
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${color})` }} />
    </div>
  )
}
