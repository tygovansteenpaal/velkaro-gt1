import { useEffect, useRef, useState } from 'react'

/** A round cursor that grows over links, buttons and scenes. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [big, setBig] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!ref.current) return
      ref.current.style.left = `${e.clientX}px`
      ref.current.style.top = `${e.clientY}px`
    }
    const over = (e: MouseEvent) => setBig(!!(e.target as Element).closest('a, button, .scene'))
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
    }
  }, [])

  return <div ref={ref} className={`cursor${big ? ' big' : ''}`} aria-hidden="true" />
}
