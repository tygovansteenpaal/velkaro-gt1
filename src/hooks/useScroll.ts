import { useEffect } from 'react'

export function useScroll(callback: () => void) {
  useEffect(() => {
    window.addEventListener('scroll', callback, { passive: true })
    callback()
    return () => window.removeEventListener('scroll', callback)
  }, [callback])
}
