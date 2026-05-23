import { useState } from 'react'
import Divider from '../components/ui/Divider'

const WHATSAPP = '919821095769'
const INSTAGRAM = 'https://instagram.com/aurrashuddhi.inkk'

// Kiran Kunj, Road No 24, Khar West, Mumbai 400052
const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.867959!2d72.8312384!3d19.0666319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c981328812b1%3A0xe4f3cdc0e476c9fa!2sKiran%20Kunj%2C%20Rd%20Number%2024%2C%20Khar%20West%2C%20Mumbai%2C%20Maharashtra%20400052!5e0!3m2!1sen!2sin!4v1712000000000!5m2!1sen!2sin'
const DIRECTIONS = 'https://maps.google.com/?q=Kiran+Kunj,Road+Number+24,Khar+West,Mumbai+400052'

export default function ContactPage() {
  const [copied, setCopied] = useState(false)
  const email = 'aurra@aurrashuddhiinkk.com'

  const copyEmail = () => {
    navigator.clipboard.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: 'var(--nav-height)' }}>

      {/* ── Hero ── */}
      <div style={{
        padding: 'clamp(3.5rem,7vw,5.5rem) clamp(1.25rem,5vw,3rem) clamp(3rem,6vw,4.5rem)', textAlign: 'center',
        background: 'linear-gradient(160deg, var(--charcoal) 0%, #1e3040 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative rings */}
        {[300, 460, 620].map(size => (
          <div key={size} style={{
            position: 'absolute', width: size, height: size, borderRadius: '50%',
            border: '1px solid rgba(201,169,110,0.07)',
            top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }} />
        ))}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
            Reach Out
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--gold-light)', margin: '0 0 1.2rem',
          }}>
            Connect with Anita
          </h1>
          <p style={{ color: 'var(--mist)', maxWidth: '420px', margin: '0 auto', lineHeight: 1.9, opacity: 0.75, fontSize: '0.95rem', fontFamily: 'var(--font-serif)' }}>
            For bookings, questions, or a gentle conversation about your healing journey  -  she is here.
          </p>
        </div>
      </div>

      {/* ── Contact cards ── */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '5rem 2rem 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.5rem' }}>

          {/* WhatsApp */}
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
            <div style={cardStyle}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.2)'}
            >
              <div style={iconBox}>💬</div>
              <p style={cardLabel}>WhatsApp</p>
              <p style={cardTitle}>+91 98210 95769</p>
              <p style={cardDesc}>The fastest way to reach Anita  -  sessions, retreats, questions.</p>
              <span style={pill}>Message Now</span>
            </div>
          </a>

          {/* Instagram */}
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
            <div style={cardStyle}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.2)'}
            >
              <div style={iconBox}>◯</div>
              <p style={cardLabel}>Instagram</p>
              <p style={cardTitle}>@aurrashuddhi.inkk</p>
              <p style={cardDesc}>Moon rituals, healing wisdom, and retreat updates.</p>
              <span style={pill}>Follow</span>
            </div>
          </a>

          {/* Email */}
          <div style={{ ...cardStyle, cursor: 'pointer' }}
            onClick={copyEmail}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.2)'}
          >
            <div style={iconBox}>✉</div>
            <p style={cardLabel}>Email</p>
            <p style={{ ...cardTitle, fontSize: '0.82rem', wordBreak: 'break-all' }}>{email}</p>
            <p style={cardDesc}>For formal enquiries and documents.</p>
            <span style={pill}>{copied ? '✓ Copied!' : 'Tap to copy'}</span>
          </div>

          {/* Online sessions */}
          <a href={`https://wa.me/${WHATSAPP}?text=Hi%20Anita%2C%20I%27d%20like%20to%20book%20an%20online%20session`}
            target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
            <div style={cardStyle}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.2)'}
            >
              <div style={iconBox}>🌐</div>
              <p style={cardLabel}>Online Sessions</p>
              <p style={cardTitle}>Video Consultation</p>
              <p style={cardDesc}>Bach Flower consultations via video for clients outside Mumbai.</p>
              <span style={pill}>Book Online</span>
            </div>
          </a>
        </div>
      </div>

      <Divider />

      {/* ── Address + Map ── */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '1rem 2rem 2rem' }}>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '2rem', textAlign: 'center', fontFamily: 'var(--font-serif)' }}>
          In-Person Sessions . Mumbai
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '0', border: '1px solid var(--gold-light)',
        }}>
          {/* Address panel */}
          <div style={{
            padding: '2.5rem',
            background: 'var(--charcoal)',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.8rem',
          }}>
            <div>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>
                Our Address
              </p>
              <p style={{ color: 'var(--mist)', lineHeight: 2, fontSize: '0.95rem', fontFamily: 'var(--font-serif)', opacity: 0.85 }}>
                Kiran Kunj  -  Rear of Building<br />
                No. 476, Road Number 24<br />
                Khar West, Mumbai<br />
                Maharashtra 400052
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>
                Hours
              </p>
              <p style={{ color: 'var(--mist)', fontSize: '0.9rem', lineHeight: 1.8, opacity: 0.75, fontFamily: 'var(--font-serif)' }}>
                Monday - Saturday<br />
                9:00 am - 5:00 pm
              </p>
            </div>
            <a href={DIRECTIONS} target="_blank" rel="noreferrer" style={{
              display: 'inline-block', padding: '0.7rem 1.6rem',
              border: '1px solid rgba(201,169,110,0.35)',
              color: 'var(--gold)', fontSize: '0.72rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              fontFamily: 'var(--font-serif)', alignSelf: 'flex-start',
            }}>
              Get Directions →
            </a>
          </div>

          {/* Map */}
          <div style={{ minHeight: '380px', position: 'relative' }}>
            <iframe
              src={MAP_EMBED}
              width="100%" height="100%"
              style={{ border: 0, display: 'block', minHeight: '380px', filter: 'sepia(20%) contrast(0.95) brightness(0.92)' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aurra Shuddhi  -  Khar West, Mumbai"
            />
            {/* Map overlay label */}
            <div style={{
              position: 'absolute', top: '1rem', left: '1rem',
              background: 'rgba(44,36,22,0.85)', backdropFilter: 'blur(8px)',
              padding: '0.5rem 1rem',
              borderLeft: '2px solid var(--gold)',
            }}>
              <p style={{ color: 'var(--gold-light)', fontSize: '0.68rem', letterSpacing: '0.12em', fontFamily: 'var(--font-serif)' }}>
                Aurra Shuddhi . Khar West
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Rishikesh note ── */}
      <div style={{
        maxWidth: '900px', margin: '0 auto', padding: '0 2rem 2rem',
      }}>
        <div style={{
          background: 'var(--warm-white)',
          border: '1px solid var(--gold-light)',
          borderTop: 'none',
          padding: '1.5rem 2rem',
          display: 'flex', alignItems: 'center', gap: '1rem',
        }}>
          <span style={{ fontSize: '1.4rem' }}>🌊</span>
          <p style={{ color: 'var(--brown)', fontSize: '0.9rem', lineHeight: 1.75, fontFamily: 'var(--font-serif)' }}>
            <strong style={{ color: 'var(--charcoal)' }}>Rishikesh Retreats</strong>  -  Ganga Dubki sessions are conducted in Rishikesh, Uttarakhand every Purnima (full moon). Travel, accommodation, and all logistics are handled individually by participants.
          </p>
        </div>
      </div>

      {/* ── Final note ── */}
      <div style={{ maxWidth: '560px', margin: '0 auto', padding: '4rem 2rem 5rem', textAlign: 'center' }}>
        <p style={{ fontStyle: 'italic', fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--brown)', lineHeight: 1.9, fontFamily: 'var(--font-display)', fontWeight: 300 }}>
          "Every soul that reaches out is welcomed. There is no question too small, no grief too heavy. I am here."
        </p>
        <p style={{ marginTop: '1.2rem', color: 'var(--sage)', fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-serif)' }}>
           -  Anita Shah
        </p>
      </div>
    </div>
  )
}

const cardStyle = {
  padding: '2.2rem 2rem',
  background: 'var(--warm-white)',
  border: '1px solid rgba(201,169,110,0.2)',
  display: 'flex', flexDirection: 'column', gap: '0.5rem',
  transition: 'border-color 0.25s',
  cursor: 'pointer',
  height: '100%',
}
const iconBox = {
  fontSize: '1.6rem', marginBottom: '0.5rem', lineHeight: 1,
}
const cardLabel = {
  fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase',
  color: 'var(--gold)', fontFamily: 'var(--font-serif)',
}
const cardTitle = {
  fontFamily: 'var(--font-display)', fontSize: '1rem',
  color: 'var(--charcoal)', fontWeight: 400, margin: '0.1rem 0',
}
const cardDesc = {
  color: 'var(--sage)', fontSize: '0.86rem', lineHeight: 1.7,
  fontFamily: 'var(--font-serif)', flex: 1, marginTop: '0.3rem',
}
const pill = {
  display: 'inline-block', marginTop: '0.8rem', padding: '0.35rem 1rem',
  background: 'var(--charcoal)', color: 'var(--gold)',
  fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase',
  fontFamily: 'var(--font-serif)', alignSelf: 'flex-start',
}
