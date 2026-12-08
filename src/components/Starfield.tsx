import { useEffect, useRef } from 'react'

/** Twinkling stars drifting left, with a glow in the current accent colour. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, mx = 0, my = 0, frame = 0
    let stars: { x: number; y: number; r: number; t: number; v: number }[] = []

    const size = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
      stars = Array.from({ length: 420 }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.2, t: Math.random() * 6.28, v: Math.random() * 0.15 + 0.02,
      }))
    }
    const move = (e: MouseEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }

    const loop = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
      const g = ctx.createRadialGradient(w * 0.7, h * 1.3, h * 0.2, w * 0.7, h * 1.3, h * 1.1)
      g.addColorStop(0, `${accent}55`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      for (const s of stars) {
        s.x -= s.v
        if (s.x < 0) s.x = w
        ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.sin(now / 700 + s.t) * 0.3})`
        ctx.beginPath()
        ctx.arc(s.x + mx * s.r * 14, s.y + my * s.r * 14, s.r, 0, 6.28)
        ctx.fill()
      }
      frame = requestAnimationFrame(loop)
    }

    size()
    window.addEventListener('resize', size)
    window.addEventListener('mousemove', move)
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', size)
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return <canvas ref={ref} className="stars" aria-hidden="true" />
}
