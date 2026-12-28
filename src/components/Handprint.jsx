// A handprint like the ones bordering the Minas No.1 pack.
// `fingers` runs thumb to little finger; one colour or five.
const FINGERS = [
  { d: 'M54 158 L24 120', w: 25 },
  { d: 'M71 90 L59 42', w: 24 },
  { d: 'M96 84 L94 24', w: 25 },
  { d: 'M121 88 L129 36', w: 24 },
  { d: 'M144 102 L161 64', w: 20 },
]
const PALM =
  'M60 130 C61 113 84 107 104 107 C127 107 146 114 149 130 C153 154 146 196 122 210 C104 219 82 214 72 196 C62 178 58 152 60 130Z'

export default function Handprint({ palm = 'currentColor', fingers = 'currentColor', rough = false, className }) {
  const color = (i) => (Array.isArray(fingers) ? fingers[i] : fingers)
  return (
    <svg className={className} viewBox="0 0 184 228" aria-hidden="true" focusable="false">
      {rough && (
        <filter id="powder-print" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="4" seed="4" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="7" result="edge" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" seed="9" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4.6 3.35" result="holes" />
          <feComposite in="edge" in2="holes" operator="in" />
        </filter>
      )}
      <g filter={rough ? 'url(#powder-print)' : undefined}>
        <path d={PALM} fill={palm} />
        {FINGERS.map((f, i) => (
          <path key={f.d} d={f.d} stroke={color(i)} strokeWidth={f.w} strokeLinecap="round" fill="none" />
        ))}
      </g>
    </svg>
  )
}
