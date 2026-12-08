import { specs } from '../data/car'
import { useCountUp } from '../hooks/useCountUp'
import { useInView } from '../hooks/useInView'

function Spec({ value, decimals, unit, label, start }: (typeof specs)[number] & { start: boolean }) {
  const n = useCountUp(value, start)
  return (
    <div>
      <div className="n">{n.toFixed(decimals)}{unit && <small>{unit}</small>}</div>
      <div className="l">{label}</div>
    </div>
  )
}

export default function Specs() {
  const { ref, inView } = useInView<HTMLElement>(0.4)
  return (
    <>
      <section className="specs" id="specs" ref={ref}>
        {specs.map((s) => <Spec key={s.label} {...s} start={inView} />)}
      </section>
      <p className="note">VELKARO and the GT-1 are a fictional concept. All figures on this page are invented for this design study.</p>
    </>
  )
}
