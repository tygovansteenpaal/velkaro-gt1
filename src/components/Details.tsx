import { img } from '../data/car'

const details = [
  { image: 'light.jpg', alt: 'Light bar detail', caption: 'Front signature' },
  { image: 'interior.jpg', alt: 'Cabin detail', caption: 'Cockpit' },
]

export default function Details() {
  return (
    <section className="duo">
      {details.map((d) => (
        <figure key={d.caption}>
          <img src={img(d.image)} alt={d.alt} loading="lazy" />
          <figcaption className="br">{d.caption}</figcaption>
        </figure>
      ))}
    </section>
  )
}
