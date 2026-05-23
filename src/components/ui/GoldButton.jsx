import { Link } from 'react-router-dom'

export default function GoldButton({ children, to, href, variant = 'filled', onClick, style }) {
  const base = {
    fontFamily: 'var(--font-serif)', fontSize: '0.78rem',
    letterSpacing: '0.2em', textTransform: 'uppercase',
    padding: '0.78rem 2rem', display: 'inline-block',
    transition: 'all 0.3s ease', cursor: 'pointer',
    border: variant === 'filled' ? 'none' : '1px solid var(--gold)',
    background: variant === 'filled' ? 'var(--gold)' : 'transparent',
    color: variant === 'filled' ? 'var(--charcoal)' : 'var(--gold-dark)',
    ...style,
  }
  if (to) return <Link to={to} style={base}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" style={base}>{children}</a>
  return <button onClick={onClick} style={base}>{children}</button>
}
