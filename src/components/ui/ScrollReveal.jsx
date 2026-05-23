/**
 * ScrollReveal.jsx
 * A lightweight IntersectionObserver hook + wrapper component.
 *
 * Usage in any page/section:
 *   import { useScrollReveal, Reveal } from '../components/ui/ScrollReveal'
 *
 *   // Option 1: wrap any element
 *   <Reveal delay={1}>
 *     <h2>Title</h2>
 *   </Reveal>
 *
 *   // Option 2: attach hook to a ref manually
 *   const ref = useScrollReveal()
 *   <div ref={ref} className="reveal">...</div>
 */

import { useEffect, useRef } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

export function Reveal({ children, delay = 0, className = '', style = {} }) {
  const ref = useScrollReveal()
  const delayClass = delay ? `reveal-delay-${delay}` : ''

  return (
    <div
      ref={ref}
      className={`reveal ${delayClass} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  )
}