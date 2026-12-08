import { useCallback, useRef, useState } from 'react'
import { useScroll } from '../hooks/useScroll'

const text = 'Built for long roads, empty dunes and the last light over the North Sea.'
const words = text.split(' ')
const accentWords = /dunes|North|Sea/

/** Words light up one by one as they pass two thirds of the screen. */
export default function Statement() {
  const refs = useRef<(HTMLSpanElement | null)[]>([])
  const [lit, setLit] = useState(0)

  useScroll(useCallback(() => {
    setLit(refs.current.filter((el) => el && el.getBoundingClientRect().top < innerHeight * 0.65).length)
  }, []))

  return (
    <section className="statement" id="statement">
      <div className="mono" aria-hidden="true">O</div>
      <p>
        {words.map((w, i) => (
          <span key={i} ref={(el) => { refs.current[i] = el }} className={`${i < lit ? 'lit' : ''} ${accentWords.test(w) ? 'acc' : ''}`}>{w}</span>
        ))}
      </p>
    </section>
  )
}
