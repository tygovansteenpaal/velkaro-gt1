import { useState } from 'react'
import { accents, basePrice, batteries, img, wheels, type Accent, type Choice } from '../data/car'

function Segment({ options, value, onChange }: { options: Choice[]; value: Choice; onChange: (c: Choice) => void }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <button key={o.label} type="button" className={o === value ? 'on' : ''} aria-pressed={o === value} onClick={() => onChange(o)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function Configurator({ accent, onAccent }: { accent: Accent; onAccent: (a: Accent) => void }) {
  const [battery, setBattery] = useState(batteries[0])
  const [wheel, setWheel] = useState(wheels[0])
  const total = basePrice + battery.price + wheel.price

  return (
    <section className="config" id="config">
      <div className="stage">
        <div className="glow" />
        <img src={img('studio.jpg')} alt="GT-1 configurator view" style={{ filter: `hue-rotate(${accent.hue}deg)` }} />
      </div>
      <div>
        <h3>Build your<br />GT-1</h3>
        <div className="opt">
          <b>Light accent</b>
          <div className="swatches">
            {accents.map((a) => (
              <button
                key={a.name}
                type="button"
                aria-label={a.name}
                aria-pressed={a === accent}
                className={a === accent ? 'on' : ''}
                style={{ background: a.color }}
                onClick={() => onAccent(a)}
              />
            ))}
          </div>
        </div>
        <div className="opt"><b>Battery</b><Segment options={batteries} value={battery} onChange={setBattery} /></div>
        <div className="opt"><b>Wheels</b><Segment options={wheels} value={wheel} onChange={setWheel} /></div>
        <div className="price">€ {total.toLocaleString('nl-NL')}<small>Concept pricing, fictional</small></div>
      </div>
    </section>
  )
}
