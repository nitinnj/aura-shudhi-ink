import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function HeroVideo() {
  const videoRef   = useRef(null)
  const hoverTimer = useRef(null)
  const idleTimer  = useRef(null)
  const [videoActive, setVideoActive]   = useState(false)
  const [videoLoaded, setVideoLoaded]   = useState(false)
  const [isMobile, setIsMobile]         = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768)
    const v = videoRef.current
    if (!v) return
    v.load()
    v.addEventListener('canplaythrough', () => setVideoLoaded(true), { once: true })
    // Auto-trigger on desktop after 4s
    if (window.innerWidth > 768) {
      idleTimer.current = setTimeout(() => activateVideo(), 4000)
    }
    return () => { clearTimeout(hoverTimer.current); clearTimeout(idleTimer.current) }
  }, [])

  const activateVideo = () => {
    clearTimeout(idleTimer.current)
    const v = videoRef.current
    if (!v) return
    v.play().catch(() => {})
    setVideoActive(true)
  }
  const onMouseEnter = () => {
    clearTimeout(idleTimer.current)
    hoverTimer.current = setTimeout(() => activateVideo(), 3000)
  }
  const onMouseLeave = () => {
    clearTimeout(hoverTimer.current)
    setTimeout(() => {
      setVideoActive(false)
      const v = videoRef.current
      if (v) { v.pause(); v.currentTime = 0 }
    }, 1500)
  }

  return (
    <section
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'relative', width: '100%', height: '100dvh',
        minHeight: '580px', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Hero photo */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url('/images/img9.jpg')`,
        backgroundSize: 'cover', backgroundPosition: 'center 30%',
        transition: 'opacity 1.2s ease',
        opacity: videoActive ? 0 : 1,
      }} />

      {/* Drone video */}
      <video ref={videoRef} muted loop playsInline preload="auto"
        style={{
          position: 'absolute', inset: 0, zIndex: 1,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
          opacity: videoActive ? 1 : 0,
          transition: 'opacity 1.4s ease',
        }}
      >
        <source src="/videos/Drone-shot-A (1).mp4" type="video/mp4" />
      </video>

      {/* Gradient overlays */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.06) 40%, rgba(0,0,0,0.06) 60%, rgba(0,0,0,0.65) 100%)',
      }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(20,12,4,0.32) 100%)',
      }} />

      {/* Hero content */}
      <div style={{
        position: 'relative', zIndex: 3,
        textAlign: 'center', padding: '0 clamp(1.25rem, 5vw, 2.5rem)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 'clamp(0.6rem, 1.5vw, 1rem)',
        maxWidth: '700px', width: '100%',
      }}>
        <div className="anim-fade-in delay-1" style={{
          fontSize: 'clamp(1.8rem, 5vw, 2.4rem)', color: 'var(--gold)',
          lineHeight: 1, textShadow: '0 0 30px rgba(201,169,110,0.45)',
        }}>ॐ</div>

        <p className="anim-fade-up delay-2" style={{
          fontSize: 'clamp(0.6rem, 1.5vw, 0.7rem)', letterSpacing: '0.35em',
          textTransform: 'uppercase', color: 'rgba(232,213,176,0.8)',
          fontFamily: 'var(--font-serif)',
        }}>
          Sacred Healing . Rishikesh & Mumbai
        </p>

        {/* Logo circle */}
        <div className="anim-fade-in delay-2" style={{
          width: 'clamp(60px, 10vw, 80px)', height: 'clamp(60px, 10vw, 80px)',
          borderRadius: '50%', border: '1.5px solid rgba(201,169,110,0.5)',
          overflow: 'hidden', background: 'rgba(0,0,0,0.25)',
        }}>
          <img src="/images/logo.jpg" alt="Aurra Shuddhi"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.parentElement.style.display = 'none' }}
          />
        </div>

        <h1 className="anim-fade-up delay-3" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 11vw, 7.5rem)',
          fontWeight: 300, fontStyle: 'italic', lineHeight: 0.95,
          color: '#FDF9F3', letterSpacing: '0.01em',
          textShadow: '0 3px 50px rgba(0,0,0,0.22)',
        }}>
          Aurra Shuddhi
        </h1>

        <div className="anim-fade-in delay-4" style={{ width: '36px', height: '1px', background: 'var(--gold)', opacity: 0.7 }} />

        <p className="anim-fade-up delay-4" style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(0.75rem, 1.8vw, 0.95rem)',
          color: 'rgba(232,213,176,0.78)', letterSpacing: '0.1em', lineHeight: 1.8,
        }}>
          Aura Cleansing . Bach Flower Remedies . Ganga Dubki Retreats
        </p>

        <div className="anim-fade-up delay-5 hero-cta-group" style={{
          display: 'flex', gap: '0.8rem', flexWrap: 'wrap',
          justifyContent: 'center', marginTop: '0.4rem', width: '100%',
        }}>
          <Link to="/retreat" style={{
            padding: 'clamp(0.7rem,2vw,0.85rem) clamp(1.5rem,4vw,2.4rem)',
            background: 'var(--gold)', color: 'var(--charcoal)',
            fontSize: 'clamp(0.68rem,1.5vw,0.75rem)', letterSpacing: '0.2em',
            textTransform: 'uppercase', fontFamily: 'var(--font-serif)',
          }}>
            Explore Retreat
          </Link>
          <Link to="/calendar" style={{
            padding: 'clamp(0.7rem,2vw,0.85rem) clamp(1.5rem,4vw,2.4rem)',
            background: 'transparent', color: 'rgba(232,213,176,0.9)',
            border: '1px solid rgba(201,169,110,0.48)',
            fontSize: 'clamp(0.68rem,1.5vw,0.75rem)', letterSpacing: '0.2em',
            textTransform: 'uppercase', fontFamily: 'var(--font-serif)',
          }}>
            Purnima Calendar
          </Link>
        </div>
      </div>

      {/* Video hint  -  desktop only */}
      {!videoActive && videoLoaded && !isMobile && (
        <div style={{
          position: 'absolute', bottom: '7rem', right: '2.5rem', zIndex: 3,
          display: 'flex', alignItems: 'center', gap: '0.6rem',
          animation: 'pulseGold 2.8s ease-in-out infinite',
        }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            border: '1px solid rgba(232,213,176,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: '0.65rem', color: 'rgba(232,213,176,0.7)' }}>▷</span>
          </div>
          <span style={{ fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(232,213,176,0.5)', fontFamily: 'var(--font-serif)' }}>
            Hover for video
          </span>
        </div>
      )}

      {/* Scroll cue */}
      <div
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)', zIndex: 3,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          cursor: 'pointer', animation: 'pulseGold 2.5s ease-in-out infinite',
        }}
      >
        <span style={{ fontSize: '0.56rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(232,213,176,0.5)', fontFamily: 'var(--font-serif)' }}>
          Scroll
        </span>
        <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, rgba(201,169,110,0.7), transparent)' }} />
      </div>
    </section>
  )
}
