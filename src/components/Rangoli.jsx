// A rangoli drawn as rings of petals and dots, turning slowly.
const rings = [
  { n: 8, r: 20, w: 9, h: 24 },
  { n: 16, r: 50, w: 8, h: 26, outline: true },
  { n: 16, r: 84, w: 12, h: 34 },
  { n: 32, r: 128, dot: 3.4 },
  { n: 24, r: 140, w: 12, h: 36, outline: true },
  { n: 24, r: 186, dot: 5 },
]

export default function Rangoli({ className = '' }) {
  return (
    <svg className={`rangoli ${className}`} viewBox="-200 -200 400 400" aria-hidden="true" focusable="false">
      {rings.map((ring, k) => (
        <g key={k} className={k % 2 ? 'rangoli-back' : 'rangoli-turn'}>
          {Array.from({ length: ring.n }, (_, i) => {
            const turn = `rotate(${(i / ring.n) * 360})`
            if (ring.dot) return <circle key={i} transform={turn} cx="0" cy={-ring.r} r={ring.dot} fill="currentColor" />
            const { r, w, h } = ring
            return (
              <path
                key={i}
                transform={turn}
                d={`M0 ${-r}C${w} ${-r - h * 0.4} ${w * 0.7} ${-r - h * 0.8} 0 ${-r - h}C${-w * 0.7} ${-r - h * 0.8} ${-w} ${-r - h * 0.4} 0 ${-r}Z`}
                fill={ring.outline ? 'none' : 'currentColor'}
                stroke="currentColor"
                strokeWidth={ring.outline ? 2 : 0}
              />
            )
          })}
        </g>
      ))}
    </svg>
  )
}
