export default function SectionLabel({ children, color = 'var(--sage)', style }) {
  return (
    <p style={{
      fontSize: '0.72rem', letterSpacing: '0.32em', textTransform: 'uppercase',
      color, fontFamily: 'var(--font-serif)', marginBottom: '1rem', ...style,
    }}>
      {children}
    </p>
  )
}
