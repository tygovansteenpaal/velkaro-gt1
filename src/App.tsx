import { useEffect, useState } from 'react'
import { accents, type Accent } from './data/car'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Band from './components/Band'
import Specs from './components/Specs'
import Scenes from './components/Scenes'
import Night from './components/Night'
import Configurator from './components/Configurator'
import Details from './components/Details'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const [accent, setAccent] = useState<Accent>(accents[0])

  // The chosen light accent recolours the whole page through one CSS variable.
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent.color)
  }, [accent])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <Header />
      <main>
        <Hero ready={ready} />
        <Statement />
        <Band />
        <Specs />
        <Scenes />
        <Night />
        <Configurator accent={accent} onAccent={setAccent} />
        <Details />
      </main>
      <Footer />
    </>
  )
}
