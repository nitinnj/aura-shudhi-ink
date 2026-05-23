import { useState } from 'react'

const galleryImages = [
  { src: '/images/img2.jpg',  alt: 'Sacred Ganga at dawn',     caption: 'Sacred Immersion',     span: 'tall' },
  { src: '/images/img3.jpg',  alt: 'Triveni Ghat aarti',       caption: 'Triveni Ghat Aarti',   span: 'normal' },
  { src: '/images/img4.jpg',  alt: 'Dhari Devi Mandir',        caption: 'Dhari Devi Mandir',    span: 'normal' },
  { src: '/images/img5.jpg',  alt: 'Kaichi Dham ashram',       caption: 'Kaichi Dham',          span: 'normal' },
  { src: '/images/img6.jpg',  alt: 'Aura healing session',     caption: 'Aura Cleansing',       span: 'wide' },
  { src: '/images/img7.jpg',  alt: 'Sacred puja ritual',       caption: 'Sacred Ritual',        span: 'normal' },
  { src: '/images/img8.jpg',  alt: 'Bach flower remedies',     caption: 'Bach Flower Remedies', span: 'normal' },
  { src: '/images/img9.jpg',  alt: 'Ganga ghat morning',       caption: 'Ganga at Dawn',        span: 'normal' },
  { src: '/images/img10.jpg', alt: 'Full moon night',          caption: 'Purnima Night',        span: 'normal' },
  { src: '/images/img11.jpg', alt: 'Retreat gathering',        caption: 'The Gathering',        span: 'tall' },
  { src: '/images/img12.jpg', alt: 'Flower offerings',         caption: 'Flower Offerings',     span: 'normal' },
]

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section style={{ padding: 'clamp(4rem,8vw,6rem) clamp(1.25rem,3vw,2rem)', background: 'var(--warm-white)' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,3.5rem)' }}>
        <p style={{ fontSize: '0.68rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--sage)', fontFamily: 'var(--font-serif)', marginBottom: '0.8rem' }}>
          Moments from the Journey
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', color: 'var(--charcoal)' }}>
          Sacred Gallery
        </h2>
        <div style={{ width: '32px', height: '1px', background: 'var(--gold)', margin: '1.2rem auto 0', opacity: 0.6 }} />
      </div>

      {/* Masonry grid */}
      <div
        className="gallery-grid"
        style={{
          maxWidth: 'var(--max-width)', margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridAutoRows: '220px',
          gap: '6px',
        }}
      >
        {galleryImages.map((img, i) => (
          <div key={i} onClick={() => setLightbox(i)}
            className={img.span === 'tall' ? 'span-tall' : img.span === 'wide' ? 'span-wide' : ''}
            style={{
              position: 'relative', overflow: 'hidden', cursor: 'pointer',
              background: '#1a1410',
              gridColumn: img.span === 'wide' ? 'span 2' : 'span 1',
              gridRow:    img.span === 'tall' ? 'span 2' : 'span 1',
            }}
          >
            <img src={img.src} alt={img.alt} loading="lazy" style={{
              width: '100%', height: '100%', objectFit: 'cover', display: 'block',
              transition: 'transform 0.7s var(--ease-smooth), filter 0.4s',
              filter: 'brightness(0.9)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.filter = 'brightness(1.05)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'brightness(0.9)' }}
            />
            {/* Caption */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)',
              padding: 'clamp(1.5rem,3vw,2.5rem) clamp(0.7rem,1.5vw,1rem) clamp(0.6rem,1.2vw,0.9rem)',
            }}>
              <p style={{ color: 'var(--gold-light)', fontSize: 'clamp(0.58rem,1.2vw,0.72rem)', letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'var(--font-serif)' }}>
                {img.caption}
              </p>
            </div>
            {/* Zoom icon */}
            <div style={{
              position: 'absolute', top: '0.7rem', right: '0.7rem',
              width: '26px', height: '26px', borderRadius: '50%',
              background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(255,255,255,0.55)', fontSize: '0.7rem',
            }}>⊕</div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(12,8,4,0.96)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 'clamp(1rem,3vw,2rem)',
        }}>
          <img src={galleryImages[lightbox].src} alt={galleryImages[lightbox].alt}
            style={{ maxWidth: '90vw', maxHeight: '86vh', objectFit: 'contain', display: 'block', boxShadow: '0 8px 80px rgba(0,0,0,0.6)' }}
          />
          <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', color: 'var(--gold-light)', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-serif)', whiteSpace: 'nowrap' }}>
            {galleryImages[lightbox].caption}
          </div>
          {lightbox > 0 && (
            <button onClick={e => { e.stopPropagation(); setLightbox(lightbox - 1) }}
              style={{ position: 'absolute', left: 'clamp(0.5rem,2vw,2rem)', top: '50%', transform: 'translateY(-50%)', color: 'var(--gold-light)', fontSize: 'clamp(1.5rem,4vw,2rem)', opacity: 0.7, padding: '1rem' }}>
              ‹
            </button>
          )}
          {lightbox < galleryImages.length - 1 && (
            <button onClick={e => { e.stopPropagation(); setLightbox(lightbox + 1) }}
              style={{ position: 'absolute', right: 'clamp(0.5rem,2vw,2rem)', top: '50%', transform: 'translateY(-50%)', color: 'var(--gold-light)', fontSize: 'clamp(1.5rem,4vw,2rem)', opacity: 0.7, padding: '1rem' }}>
              ›
            </button>
          )}
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: '1.2rem', right: 'clamp(1rem,3vw,2rem)', color: 'var(--gold-light)', fontSize: '1.1rem', opacity: 0.6, padding: '0.5rem' }}>
            ✕
          </button>
        </div>
      )}
    </section>
  )
}
