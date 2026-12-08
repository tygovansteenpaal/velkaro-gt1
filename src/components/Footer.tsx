import { repo } from '../data/car'

export default function Footer() {
  return (
    <footer>
      <div className="about">
        <h4>A car that does not exist, yet</h4>
        <p>VELKARO is a fictional electric car brand. This site is a design study that mixes a starfield hero, bracketed navigation, oversized serif statements, counters, stacked scroll scenes and a live configurator.</p>
      </div>
      <div className="big">VELKARO</div>
      <div className="row">
        <span>Concept site by Tygo van Steenpaal, built with React</span>
        <span><a href={repo} target="_blank" rel="noopener">Source on GitHub →</a></span>
        <span>Images generated with Higgsfield</span>
      </div>
    </footer>
  )
}
