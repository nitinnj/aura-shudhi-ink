import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'

const ALL_LINKS = [
  { label: 'About',     to: '/about' },
  { label: 'Services',  to: '/services' },
  { label: 'Retreat',   to: '/retreat' },
  { label: 'Calendar',  to: '/calendar' },
  { label: 'Itinerary', to: '/itinerary' },
  { label: 'Contact',   to: '/contact' },
]
const LEFT_LINKS  = ALL_LINKS.slice(0, 3)
const RIGHT_LINKS = ALL_LINKS.slice(3)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const onDark = !scrolled && isHome
  const linkColor   = onDark ? 'rgba(255,255,255,0.82)' : 'var(--brown)'
  const activeColor = onDark ? 'var(--gold-light)' : 'var(--gold-dark)'

  const linkStyle = (isActive) => ({
    fontFamily: 'var(--font-serif)', fontSize: '0.72rem',
    letterSpacing: '0.18em', textTransform: 'uppercase',
    color: isActive ? activeColor : linkColor,
    borderBottom: isActive ? `1px solid ${activeColor}` : '1px solid transparent',
    paddingBottom: '2px', transition: 'color 0.3s',
  })

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
        height: 'var(--nav-height)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(1rem, 4vw, 3rem)',
        background: scrolled ? 'rgba(250,246,238,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,169,110,0.2)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 24px rgba(44,36,22,0.08)' : 'none',
        transition: 'background 0.5s, border-color 0.5s, box-shadow 0.5s',
      }}>

        {/* Desktop left */}
        <div style={{ display: 'flex', gap: '2rem', flex: 1, alignItems: 'center' }}
          className="hide-mobile">
          {LEFT_LINKS.map(l => (
            <NavLink key={l.to} to={l.to} style={({ isActive }) => linkStyle(isActive)}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Centre logo */}
        <Link to="/" style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '3px', flex: '0 0 auto', padding: '0 0.5rem',
        }}>
          <img src="/images/logo.jpg" alt="Aurra Shuddhi" style={{
            height: scrolled ? '34px' : '42px', width: 'auto',
            objectFit: 'contain', borderRadius: '50%',
            border: `1.5px solid ${onDark ? 'rgba(232,213,176,0.5)' : 'rgba(201,169,110,0.4)'}`,
            transition: 'height 0.4s, border-color 0.4s',
          }} onError={e => { e.target.style.display = 'none' }} />
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '0.65rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: onDark ? 'rgba(232,213,176,0.9)' : 'var(--gold-dark)',
            whiteSpace: 'nowrap', transition: 'color 0.4s',
          }}>Aurra Shuddhi</span>
        </Link>

        {/* Desktop right */}
        <div style={{ display: 'flex', gap: '2rem', flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}
          className="hide-mobile">
          {RIGHT_LINKS.map(l => (
            <NavLink key={l.to} to={l.to} style={({ isActive }) => linkStyle(isActive)}>
              {l.label}
            </NavLink>
          ))}
          <a href="https://wa.me/919821095769" target="_blank" rel="noreferrer" style={{
            fontFamily: 'var(--font-serif)', fontSize: '0.67rem',
            letterSpacing: '0.18em', textTransform: 'uppercase',
            padding: '0.44rem 1.1rem',
            border: `1px solid ${onDark ? 'rgba(232,213,176,0.5)' : 'var(--gold)'}`,
            color: onDark ? 'var(--gold-light)' : 'var(--gold-dark)',
            whiteSpace: 'nowrap', transition: 'all 0.3s',
          }}>Book Now</a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu"
          className="show-mobile"
          style={{
            flexDirection: 'column', gap: '5px',
            padding: '8px', background: 'none', border: 'none', cursor: 'pointer', zIndex: 310,
          }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: '22px', height: '1.5px',
              background: onDark || menuOpen ? 'var(--gold-light)' : 'var(--charcoal)',
              transition: 'all 0.3s',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(4.5px, 4.5px)'
                : i === 2 ? 'rotate(-45deg) translate(4.5px, -4.5px)' : 'none'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 298,
        background: 'rgba(30,22,12,0.97)', backdropFilter: 'blur(12px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
        transition: 'opacity 0.35s ease',
      }}>
        <div style={{ fontSize: '1.8rem', color: 'var(--gold)', marginBottom: '2.5rem', opacity: 0.5 }}>ॐ</div>
        {ALL_LINKS.map((l, i) => (
          <NavLink key={l.to} to={l.to} style={({ isActive }) => ({
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(1.5rem, 7vw, 2rem)',
            color: isActive ? 'var(--gold)' : 'var(--gold-light)',
            padding: '0.65rem 0', display: 'block', textAlign: 'center',
            borderBottom: '1px solid rgba(201,169,110,0.1)',
            width: '72vw', maxWidth: '300px',
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
            transition: `opacity 0.4s ease ${i * 0.055}s, transform 0.4s ease ${i * 0.055}s`,
          })}>
            {l.label}
          </NavLink>
        ))}
        <a href="https://wa.me/919821095769" target="_blank" rel="noreferrer" style={{
          marginTop: '2.5rem', padding: '0.85rem 2.8rem',
          background: 'var(--gold)', color: 'var(--charcoal)',
          fontFamily: 'var(--font-serif)', fontSize: '0.78rem',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          opacity: menuOpen ? 1 : 0,
          transition: `opacity 0.4s ease ${ALL_LINKS.length * 0.055}s`,
        }}>Book a Session</a>
        <div style={{
          marginTop: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center',
          opacity: menuOpen ? 0.45 : 0,
          transition: `opacity 0.4s ease ${(ALL_LINKS.length + 1) * 0.055}s`,
        }}>
          <a href="https://instagram.com/aurrashuddhi.inkk" target="_blank" rel="noreferrer"
            style={{ color: 'var(--gold-light)', fontSize: '0.7rem', letterSpacing: '0.15em', fontFamily: 'var(--font-serif)' }}>
            Instagram
          </a>
          <span style={{ color: 'rgba(201,169,110,0.3)' }}>.</span>
          <a href="https://wa.me/919821095769" target="_blank" rel="noreferrer"
            style={{ color: 'var(--gold-light)', fontSize: '0.7rem', letterSpacing: '0.15em', fontFamily: 'var(--font-serif)' }}>
            WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}
