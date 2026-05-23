import { useState } from 'react'
import { services } from '../data/services'
import GoldButton from '../components/ui/GoldButton'
import Divider from '../components/ui/Divider'

const WHATSAPP = '919821095769'

const faqs = [
  {
    q: 'Do I need to believe in flower remedies for them to work?',
    a: "No. The remedies work on the body's vibrational field, not on belief. Many of Anita's most transformed clients arrived as sceptics. What helps is an open curiosity, not prior conviction.",
  },
  {
    q: 'Can I join the Ganga Dubki retreat if I am not Hindu?',
    a: 'Absolutely. The retreat is open to all sincere seekers regardless of religion or background. The Ganga welcomes everyone. What matters is a genuine intention to cleanse, heal, and show up with respect for the sacred space.',
  },
  {
    q: 'How far in advance should I book?',
    a: "Each retreat is capped at 12 participants, so spots fill quickly. We recommend reaching out at least 2-3 weeks in advance. For Bach Flower sessions, a week's notice is usually sufficient.",
  },
  {
    q: 'Are online Bach Flower consultations as effective as in-person?',
    a: "Yes. The deep listening that makes Bach Flower work effective happens equally well via video. Anita conducts many consultations online for clients across India and internationally. The remedy bottle is couriered to you.",
  },
  {
    q: 'What should I avoid before the Ganga Dubki?',
    a: 'Anita recommends a sattvic (light, vegetarian) diet for 24-48 hours before the immersion. Avoid alcohol, meat, and overstimulation. The day before, spend time in quiet, reduce screens, and if possible spend time in nature.',
  },
  {
    q: 'Can children participate?',
    a: 'Bach Flower Remedies are completely safe for children. For the Ganga Dubki retreat, children above 12 may attend with a participating parent. Please discuss with Anita in advance.',
  },
]

function FAQItem({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid rgba(201,169,110,0.15)' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          padding: 'clamp(1.2rem,2.5vw,1.5rem) 0',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '1rem',
        }}
      >
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.92rem,1.5vw,1rem)', color: open ? 'var(--gold-dark)' : 'var(--charcoal)', lineHeight: 1.5, transition: 'color 0.2s' }}>
          {item.q}
        </span>
        <span style={{ color: 'var(--gold)', fontSize: '1.2rem', flexShrink: 0, marginTop: '1px', transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s var(--ease-smooth)', display: 'inline-block' }}>+</span>
      </button>
      {open && (
        <div style={{ paddingBottom: 'clamp(1rem,2vw,1.4rem)', paddingRight: '2rem', animation: 'fadeUp 0.3s ease both' }}>
          <p style={{ color: 'var(--brown)', lineHeight: 1.9, fontSize: 'clamp(0.88rem,1.4vw,0.97rem)', fontFamily: 'var(--font-serif)', opacity: 0.88, borderLeft: '2px solid rgba(201,169,110,0.35)', paddingLeft: '1rem' }}>
            {item.a}
          </p>
        </div>
      )}
    </div>
  )
}

export default function ServicesPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: 'var(--nav-height)' }}>
      <div style={{ padding: 'clamp(3.5rem,7vw,5rem) clamp(1.25rem,5vw,2rem) clamp(2.5rem,5vw,4rem)', textAlign: 'center', background: 'linear-gradient(to bottom, var(--charcoal), #1a2a1a)', position: 'relative', overflow: 'hidden' }}>
        {[240, 420].map(s => (<div key={s} style={{ position: 'absolute', width: s, height: s, borderRadius: '50%', border: '1px solid rgba(201,169,110,0.07)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }} />))}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 'clamp(1.8rem,4vw,2.4rem)', marginBottom: '1rem' }}>✨</div>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>Sacred Offerings</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--gold-light)' }}>Healing Services</h1>
          <p style={{ color: 'var(--mist)', maxWidth: '440px', margin: '1.2rem auto 0', lineHeight: 1.85, opacity: 0.78, fontSize: 'clamp(0.88rem,1.5vw,0.95rem)', fontFamily: 'var(--font-serif)' }}>Each offering is guided with prayer, precision, and genuine care for your wellbeing.</p>
        </div>
      </div>

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: 'clamp(3.5rem,7vw,5rem) clamp(1.25rem,5vw,2rem)' }}>
        {services.map((s, i) => (
          <div key={s.title} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'clamp(1.5rem,4vw,3rem)', alignItems: 'center', padding: 'clamp(2.5rem,5vw,3.5rem) 0', borderBottom: i < services.length - 1 ? '1px solid rgba(201,169,110,0.15)' : 'none' }}>
            <div>
              <div style={{ fontSize: 'clamp(2rem,4vw,2.6rem)', marginBottom: '1rem' }}>{s.icon}</div>
              <p style={{ fontSize: '0.66rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>{s.duration}</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: 'var(--charcoal)', marginBottom: '1rem' }}>{s.title}</h2>
              <p style={{ color: 'var(--brown)', lineHeight: 1.9, fontSize: 'clamp(0.9rem,1.4vw,0.97rem)', fontFamily: 'var(--font-serif)', marginBottom: '2rem', opacity: 0.9 }}>{s.desc}</p>
              <GoldButton href={`https://wa.me/${WHATSAPP}?text=Hi%20Anita%2C%20I%20am%20interested%20in%20the%20${encodeURIComponent(s.title)}`}>Enquire →</GoldButton>
            </div>
            <div style={{ background: 'var(--warm-white)', padding: 'clamp(1.5rem,3vw,2rem)', border: '1px solid rgba(201,169,110,0.18)' }}>
              <p style={{ fontSize: '0.66rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)' }}>What's Included</p>
              {s.includes.map(item => (
                <div key={item} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start', marginBottom: '0.9rem' }}>
                  <span style={{ color: 'var(--gold)', fontSize: '0.7rem', marginTop: '4px', flexShrink: 0 }}>✦</span>
                  <p style={{ color: 'var(--brown)', fontSize: 'clamp(0.88rem,1.4vw,0.92rem)', lineHeight: 1.7, fontFamily: 'var(--font-serif)' }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Divider />

      <div style={{ padding: 'clamp(3rem,6vw,4.5rem) clamp(1.25rem,5vw,2rem)', textAlign: 'center', background: 'var(--warm-white)' }}>
        <div style={{ maxWidth: '580px', margin: '0 auto' }}>
          <div style={{ fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: 'var(--gold-light)', opacity: 0.55, marginBottom: '1.2rem', fontFamily: 'var(--font-display)' }}>"</div>
          <p style={{ fontStyle: 'italic', fontSize: 'clamp(1.05rem, 2vw, 1.4rem)', color: 'var(--brown)', lineHeight: 1.8, fontFamily: 'var(--font-display)', fontWeight: 300 }}>
            Anita's Bach Flower session dissolved three years of grief in a single afternoon. Her presence is a rare gift.
          </p>
          <p style={{ marginTop: '1.2rem', color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-serif)' }}>— Priya M., Mumbai</p>
        </div>
      </div>

      <div style={{ maxWidth: '720px', margin: '0 auto', padding: 'clamp(4rem,8vw,6rem) clamp(1.25rem,5vw,2rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,3.5rem)' }}>
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--sage)', fontFamily: 'var(--font-serif)', marginBottom: '0.8rem' }}>Common Questions</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', color: 'var(--charcoal)' }}>Frequently Asked</h2>
          <div style={{ width: '28px', height: '1px', background: 'var(--gold)', margin: '1rem auto 0', opacity: 0.55 }} />
        </div>
        {faqs.map((item, i) => <FAQItem key={i} item={item} />)}
      </div>

      <div style={{ textAlign: 'center', padding: 'clamp(3rem,6vw,4rem) clamp(1.25rem,5vw,2rem)', background: 'var(--charcoal)' }}>
        <p style={{ color: 'var(--mist)', fontSize: 'clamp(0.85rem,1.5vw,0.95rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', opacity: 0.8 }}>Not sure which service is right for you?</p>
        <GoldButton href={`https://wa.me/${WHATSAPP}`}>WhatsApp Anita</GoldButton>
      </div>
    </div>
  )
}