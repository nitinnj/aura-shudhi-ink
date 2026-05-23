import { Link } from 'react-router-dom'

const WHATSAPP   = '919821095769'
const INSTAGRAM  = 'https://www.instagram.com/aurrashuddhi.inkk'

// SVG icons  -  inline, no external deps
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.106 1.512 5.833L0 24l6.353-1.49A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.793 9.793 0 01-5.017-1.381l-.36-.214-3.73.875.906-3.63-.234-.374A9.79 9.79 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
  </svg>
)

export default function Footer() {
  return (
    <footer style={{ background: 'var(--charcoal)', fontFamily: 'var(--font-serif)' }}>

      {/* Top strip  -  brand statement */}
      <div style={{
        borderBottom: '1px solid rgba(201,169,110,0.1)',
        padding: 'clamp(2.5rem,5vw,3.5rem) clamp(1.5rem,5vw,3rem)',
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          color: 'var(--gold-light)', opacity: 0.7, letterSpacing: '0.02em',
        }}>
          "Sacred healing through the grace of Maa Ganga"
        </p>
      </div>

      {/* Main footer grid */}
      <div
        className="footer-grid"
        style={{
          borderBottom: '1px solid rgba(201,169,110,0.1)',
          padding: 'clamp(2.5rem,5vw,4rem) clamp(1.5rem,5vw,3rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'clamp(2rem,4vw,3rem)',
          maxWidth: '1000px', margin: '0 auto',
        }}
      >
        {/* Brand column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <img src="/images/logo.jpg" alt="Aurra Shuddhi logo" style={{
            width: '52px', height: '52px', borderRadius: '50%',
            border: '1.5px solid rgba(201,169,110,0.3)', objectFit: 'cover',
          }} onError={e => { e.target.style.display = 'none' }} />
          <div>
            <p style={{ color: 'var(--gold-light)', fontSize: '1rem', fontStyle: 'italic', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
              Aurra Shuddhi
            </p>
            <p style={{ color: 'var(--mist)', fontSize: '0.82rem', opacity: 0.55, lineHeight: 1.75 }}>
              Bach Flower Remedies<br />Aura Cleansing<br />Ganga Dubki Retreats
            </p>
          </div>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '0.8rem', marginTop: '0.5rem' }}>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer"
              title="Instagram  -  @aurrashuddhi.inkk"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '38px', height: '38px',
                border: '1px solid rgba(201,169,110,0.25)',
                color: 'var(--gold-light)', borderRadius: '50%',
                transition: 'border-color 0.25s, color 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.25)'; e.currentTarget.style.color = 'var(--gold-light)' }}
            >
              <InstagramIcon />
            </a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"
              title="WhatsApp  -  +91 98210 95769"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '38px', height: '38px',
                border: '1px solid rgba(201,169,110,0.25)',
                color: 'var(--gold-light)', borderRadius: '50%',
                transition: 'border-color 0.25s, color 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#25D366'; e.currentTarget.style.color = '#25D366' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.25)'; e.currentTarget.style.color = 'var(--gold-light)' }}
            >
              <WhatsAppIcon />
            </a>
          </div>

          {/* Handle */}
          <a href={INSTAGRAM} target="_blank" rel="noreferrer"
            style={{ color: 'var(--mist)', fontSize: '0.75rem', opacity: 0.45, letterSpacing: '0.08em', marginTop: '-0.3rem' }}>
            @aurrashuddhi.inkk
          </a>
        </div>

        {/* Navigate */}
        <div>
          <p style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem', opacity: 0.65 }}>
            Navigate
          </p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {[
              { label: 'About Anita',         to: '/about' },
              { label: 'Healing Services',    to: '/services' },
              { label: 'Ganga Dubki Retreat', to: '/retreat' },
              { label: 'Purnima Calendar',    to: '/calendar' },
              { label: 'Retreat Itinerary',   to: '/itinerary' },
              { label: 'Contact & Book',      to: '/contact' },
            ].map(l => (
              <Link key={l.to} to={l.to}
                style={{ color: 'var(--mist)', fontSize: '0.84rem', opacity: 0.55, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.target.style.opacity = '1'}
                onMouseLeave={e => e.target.style.opacity = '0.55'}
              >{l.label}</Link>
            ))}
          </nav>
        </div>

        {/* Connect */}
        <div>
          <p style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem', opacity: 0.65 }}>
            Connect
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {/* WhatsApp */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <span style={{ color: '#25D366', opacity: 0.75 }}><WhatsAppIcon /></span>
                <p style={{ fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--sage)', opacity: 0.65 }}>WhatsApp</p>
              </div>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"
                style={{ color: 'var(--mist)', fontSize: '0.88rem', opacity: 0.7, letterSpacing: '0.05em' }}>
                +91 98210 95769
              </a>
            </div>
            {/* Instagram */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <span style={{ color: 'var(--gold-light)', opacity: 0.6 }}><InstagramIcon /></span>
                <p style={{ fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--sage)', opacity: 0.65 }}>Instagram</p>
              </div>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                style={{ color: 'var(--mist)', fontSize: '0.88rem', opacity: 0.7 }}>
                @aurrashuddhi.inkk
              </a>
            </div>
            {/* Hours */}
            <div>
              <p style={{ fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--sage)', opacity: 0.65, marginBottom: '0.25rem' }}>Hours</p>
              <p style={{ color: 'var(--mist)', fontSize: '0.85rem', opacity: 0.65, lineHeight: 1.7 }}>
                Mon - Sat . 9 am - 5 pm<br />
                <span style={{ fontSize: '0.78rem', opacity: 0.7 }}>Mumbai & Rishikesh</span>
              </p>
            </div>
          </div>
        </div>

        {/* Book CTA column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.2rem', opacity: 0.65 }}>
            Begin Your Journey
          </p>
          <p style={{ color: 'var(--mist)', fontSize: '0.84rem', lineHeight: 1.8, opacity: 0.6 }}>
            Sessions in Mumbai.<br />Retreats in Rishikesh<br />every Purnima.
          </p>
          <a href={`https://wa.me/${WHATSAPP}?text=Hi%20Anita%2C%20I%27d%20like%20to%20book%20a%20session`}
            target="_blank" rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.65rem 1.4rem', alignSelf: 'flex-start',
              border: '1px solid rgba(201,169,110,0.3)',
              color: 'var(--gold)', fontSize: '0.7rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              transition: 'border-color 0.25s, background 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.background = 'rgba(201,169,110,0.07)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.3)'; e.currentTarget.style.background = 'transparent' }}
          >
            <WhatsAppIcon />
            Book a Session
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.65rem 1.4rem', alignSelf: 'flex-start',
              border: '1px solid rgba(201,169,110,0.15)',
              color: 'rgba(232,213,176,0.55)', fontSize: '0.7rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              transition: 'border-color 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.35)'; e.currentTarget.style.color = 'var(--gold)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)'; e.currentTarget.style.color = 'rgba(232,213,176,0.55)' }}
          >
            <InstagramIcon />
            Follow on Instagram
          </a>
        </div>
      </div>

      {/* Bottom strip */}
      <div style={{ padding: '1.4rem clamp(1.5rem,5vw,3rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <p style={{ color: 'var(--mist)', fontSize: '0.7rem', opacity: 0.3, letterSpacing: '0.06em' }}>
          © {new Date().getFullYear()} Aurra Shuddhi . Anita Shah
        </p>
        <p style={{ color: 'var(--mist)', fontSize: '0.7rem', opacity: 0.25, letterSpacing: '0.06em' }}>
          All Purnimas Are Sacred ✦
        </p>
      </div>
    </footer>
  )
}
