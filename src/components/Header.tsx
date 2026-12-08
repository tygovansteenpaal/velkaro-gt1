import { img } from '../data/car'

const links = [
  { href: '#specs', label: 'Specs' },
  { href: '#scenes', label: 'Drive' },
  { href: '#config', label: 'Configure' },
]

export default function Header() {
  return (
    <header className="site-header">
      <a className="mark" href="#top"><img src={img('vk-logo.jpg')} alt="" />VELKARO</a>
      <nav>
        {links.map((l) => <a key={l.href} className="br" href={l.href}>{l.label}</a>)}
      </nav>
      <a className="pill" href="#config">BUILD YOURS</a>
    </header>
  )
}
