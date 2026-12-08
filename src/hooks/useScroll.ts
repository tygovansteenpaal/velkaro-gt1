import { useEffect } from 'react'

/** Runs the callback on every scroll and once on mount. */
export function useScroll(callback: () => void) {
  useEffect(() => {
    window.addEventListener('scroll', callback, { passive: true })
    callback()
    return () => window.removeEventListener('scroll', callback)
  }, [callback])
}
