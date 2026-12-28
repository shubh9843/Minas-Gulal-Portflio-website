// Two strips of printed cloth crossing the page, carrying the company slogan.
const lines = [
  { text: 'गुलाल के रंग, अपनों के संग', lang: 'hi' },
  { text: 'Gulal ke rang, apno ke sang', lang: 'hi-Latn' },
]

const Flower = () => (
  <svg viewBox="-12 -12 24 24" aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <ellipse key={a} cx="0" cy="-6.6" rx="3.6" ry="5.2" transform={`rotate(${a})`} />
    ))}
    <circle r="3" className="flower-heart" />
  </svg>
)

export default function Ribbons() {
  return (
    <div className="ribbons" aria-hidden="true">
      {[0, 1].map((r) => (
        <div className="ribbon" key={r}>
          <div className="ribbon-track">
            {Array.from({ length: 12 }, (_, i) => {
              const l = lines[(i + r) % 2]
              return (
                <span key={i} lang={l.lang}>
                  {l.text}
                  <Flower />
                </span>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
