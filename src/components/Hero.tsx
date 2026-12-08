import Starfield from './Starfield'
import SplitText from './SplitText'

export default function Hero({ ready }: { ready: boolean }) {
  return (
    <section className={`hero${ready ? ' ready' : ''}`} id="top">
      <Starfield />
      <div className="car" role="img" aria-label="VELKARO GT-1 in a dark studio" />
      <SplitText lines={['The quiet', 'way to be', { accent: 'very fast' }]} show={ready} />
      <div className="meta">
        <div><b>GT-1</b>Electric grand tourer</div>
        <div><b>2027</b>Concept</div>
        <div><b>NL</b>Designed in</div>
      </div>
      <button className="cta" type="button" onClick={() => document.getElementById('statement')?.scrollIntoView({ behavior: 'smooth' })}>
        START THE EXPERIENCE
      </button>
    </section>
  )
}
