import { useCallback, useRef } from 'react'
import { img, scenes } from '../data/car'
import { useScroll } from '../hooks/useScroll'
import { useInView } from '../hooks/useInView'

function Scene({ scene, setRef }: { scene: (typeof scenes)[number]; setRef: (el: HTMLDivElement | null) => void }) {
  const { ref, inView } = useInView<HTMLImageElement>(0.2)
  return (
    <div className={`scene${inView ? ' in' : ''}`} ref={setRef}>
      <span className="tag br">{scene.tag}</span>
      <img ref={ref} src={img(scene.image)} alt={scene.alt} loading="lazy" />
      <div className="lab">
        <h3>{scene.title[0]}<br />{scene.title[1]}</h3>
        <p>{scene.text}</p>
      </div>
    </div>
  )
}

/** Sticky cards: each one shrinks and darkens while the next slides over it. */
export default function Scenes() {
  const cards = useRef<(HTMLDivElement | null)[]>([])

  useScroll(useCallback(() => {
    cards.current.forEach((card, i) => {
      const next = cards.current[i + 1]
      if (!card || !next) return
      const k = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - card.getBoundingClientRect().top) / innerHeight))
      card.style.transform = `scale(${1 - k * 0.07})`
      card.style.filter = `brightness(${1 - k * 0.5})`
    })
  }, []))

  return (
    <section className="scenes" id="scenes">
      <h2>DRIVE</h2>
      {scenes.map((s, i) => <Scene key={s.tag} scene={s} setRef={(el) => { cards.current[i] = el }} />)}
    </section>
  )
}
