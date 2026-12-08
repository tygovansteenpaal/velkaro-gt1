const item = 'GT-1 · 640 km · 790 hp · zero noise ·'

export default function Band() {
  return (
    <div className="band" aria-hidden="true">
      <div className="track">{Array.from({ length: 16 }, (_, i) => <span key={i}>{item}</span>)}</div>
    </div>
  )
}
