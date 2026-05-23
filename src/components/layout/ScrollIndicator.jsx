import { useState, useEffect } from 'react'

export default function ScrollIndicator() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.body.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, zIndex: 999,
      height: '2px', width: `${progress}%`,
      background: 'var(--gold)',
      transition: 'width 0.1s linear',
      pointerEvents: 'none',
    }} />
  )
}
