import { useState, useEffect, useRef } from 'react'

const testimonials = [
  {
    quote: "Anita's Bach Flower session dissolved three years of grief in a single afternoon. I walked in carrying so much, and left feeling like the river had taken it. Her presence is a rare gift.",
    name: "Priya M.",
    location: "Mumbai",
    service: "Bach Flower Remedy",
    initial: "P",
  },
  {
    quote: "The Ganga Dubki retreat was the most transformative experience of my life. Standing in that sacred water before dawn, with Anita holding the space — I cannot put it into words. Something shifted that has stayed with me.",
    name: "Rohan K.",
    location: "Bengaluru",
    service: "Ganga Dubki Retreat",
    initial: "R",
  },
  {
    quote: "I came to Anita after months of anxiety and sleeplessness. The aura cleansing felt unusual to me at first, but by the end I was in tears — the relief was physical. Within a week, my sleep returned.",
    name: "Meera S.",
    location: "Delhi",
    service: "Aura Cleansing",
    initial: "M",
  },
  {
    quote: "I joined the Purnima retreat not knowing what to expect. The pre-dawn immersion, the temple visits, Anita's quiet wisdom throughout — it was profoundly sacred. I have booked every full moon since.",
    name: "Kavya R.",
    location: "Pune",
    service: "Ganga Dubki Retreat",
    initial: "K",
  },
  {
    quote: "As a sceptic, I was hesitant. But Anita's listening was unlike anything I'd experienced — no judgement, just presence. The remedy blend she created addressed fears I hadn't even fully articulated to myself.",
    name: "Arjun T.",
    location: "Mumbai",
    service: "Bach Flower Remedy",
    initial: "A",
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [displayed, setDisplayed] = useState(0)
  const autoTimer = useRef(null)

  const goTo = (idx) => {
    if (isAnimating || idx === active) return
    setIsAnimating(true)
    setTimeout(() => {
      setDisplayed(idx)
      setActive(idx)
      setIsAnimating(false)
    }, 320)
  }

  useEffect(() => {
    autoTimer.current = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setActive(a => {
          const next = (a + 1) % testimonials.length
          setDisplayed(next)
          return next
        })
        setIsAnimating(false)
      }, 320)
    }, 6000)
    return () => clearInterval(autoTimer.current)
  }, [])

  const t = testimonials[displayed]

  return (
    <section style={{
      background: 'var(--cream)',
      padding: 'clamp(5rem,9vw,7rem) clamp(1.25rem,5vw,3rem)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative background Om */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: 'clamp(14rem, 30vw, 22rem)',
        fontFamily: 'var(--font-display)',
        color: 'var(--gold)', opacity: 0.028,
        userSelect: 'none', pointerEvents: 'none',
        lineHeight: 1,
      }}>ॐ</div>

      <div style={{ maxWidth: '760px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Label */}
        <p style={{
          textAlign: 'center', fontSize: '0.68rem', letterSpacing: '0.32em',
          textTransform: 'uppercase', color: 'var(--sage)',
          fontFamily: 'var(--font-serif)', marginBottom: '0.8rem',
        }}>
          Voices from the Journey
        </p>
        <h2 style={{
          textAlign: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic',
          fontWeight: 300, fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
          color: 'var(--charcoal)', marginBottom: '0.8rem',
        }}>
          What Seekers Say
        </h2>
        <div style={{ width: '32px', height: '1px', background: 'var(--gold)', margin: '0 auto 4rem', opacity: 0.55 }} />

        {/* Quote card */}
        <div style={{
          background: 'white',
          border: '1px solid rgba(201,169,110,0.18)',
          padding: 'clamp(2rem,5vw,3rem) clamp(1.5rem,5vw,3.5rem)',
          position: 'relative',
          boxShadow: '0 4px 40px rgba(44,36,22,0.06)',
          transition: 'opacity 0.32s ease',
          opacity: isAnimating ? 0 : 1,
          minHeight: '240px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          {/* Opening quote mark */}
          <div style={{
            position: 'absolute', top: 'clamp(1rem,3vw,1.5rem)', left: 'clamp(1.2rem,3vw,2rem)',
            fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem,6vw,5rem)',
            color: 'var(--gold)', opacity: 0.15, lineHeight: 1, userSelect: 'none',
          }}>"</div>

          {/* Quote text */}
          <p style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(1.05rem,2.2vw,1.35rem)',
            color: 'var(--brown)', lineHeight: 1.85,
            paddingTop: 'clamp(1rem,2vw,1.5rem)',
            position: 'relative', zIndex: 1,
          }}>
            {t.quote}
          </p>

          {/* Attribution */}
          <div style={{
            marginTop: 'clamp(1.5rem,3vw,2rem)', paddingTop: '1.2rem',
            borderTop: '1px solid rgba(201,169,110,0.12)',
            display: 'flex', alignItems: 'center', gap: '1rem',
          }}>
            {/* Initial circle */}
            <div style={{
              width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
              background: 'var(--charcoal)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontSize: '1.1rem',
              color: 'var(--gold-light)', fontStyle: 'italic',
            }}>
              {t.initial}
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', color: 'var(--charcoal)', marginBottom: '0.15rem' }}>
                {t.name}
              </p>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.75rem', color: 'var(--sage)', opacity: 0.8 }}>
                {t.location} &nbsp;·&nbsp;
                <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>{t.service}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Dot nav */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginTop: '2rem' }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
              style={{
                width: i === active ? '28px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: i === active ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                border: 'none', cursor: 'pointer',
                transition: 'width 0.4s var(--ease-smooth), background 0.3s',
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Arrow nav */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
          {[
            { dir: -1, symbol: '←' },
            { dir: +1, symbol: '→' },
          ].map(({ dir, symbol }) => (
            <button
              key={dir}
              onClick={() => goTo((active + dir + testimonials.length) % testimonials.length)}
              style={{
                width: '40px', height: '40px',
                border: '1px solid rgba(201,169,110,0.25)',
                background: 'transparent', color: 'var(--gold)',
                fontSize: '1rem', cursor: 'pointer',
                transition: 'border-color 0.2s, background 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.background = 'rgba(201,169,110,0.06)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.25)'; e.currentTarget.style.background = 'transparent' }}
            >
              {symbol}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}