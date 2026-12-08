import { img } from '../data/car'
import { useInView } from '../hooks/useInView'
import SplitText from './SplitText'

export default function Night() {
  const { ref, inView } = useInView<HTMLDivElement>(0.5)
  return (
    <section className="night">
      <div className="sticky" ref={ref}>
        <div>
          <SplitText as="h2" lines={['Parked under', 'a thousand stars']} show={inView} />
          <p>Camp mode keeps the cabin warm, dims every light and opens the glass roof to the sky. Somewhere on the Wadden flats, at low tide, nobody around.</p>
        </div>
        <img src={img('flats.jpg')} alt="GT-1 parked on tidal flats under the stars" loading="lazy" />
      </div>
    </section>
  )
}
