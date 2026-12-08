import { useEffect, useState } from 'react'

/** Counts to 100, then fades out and tells the app the page is ready. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const done = n >= 100

  useEffect(() => {
    if (done) {
      const t = setTimeout(onDone, 250)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setN((v) => Math.min(100, v + Math.ceil(Math.random() * 9))), 40)
    return () => clearTimeout(t)
  }, [n, done, onDone])

  return (
    <div className={`loader${done ? ' hide' : ''}`} aria-hidden="true">
      <div className="n">{n}</div>
    </div>
  )
}
