import useInView from '../lib/useInView.js'

// A repeatable scatter, so letters fly in from different sides every time.
const noise = (i, k) => {
  const n = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453
  return n - Math.floor(n)
}

const tints = ['#FFD829', '#FF4FAE', '#FF8F1F', '#5BE584', '#FFFFFF', '#C98BFF', '#FF6B6B']

function Letters({ lines, className }) {
  let i = 0
  return (
    <span className={`splat-layer ${className}`}>
      {lines.map((line, l) => (
        <span className="splat-line" key={l}>
          {line.split(' ').flatMap((word, w) => [
            w ? ' ' : null,
            <span className="splat-word" key={w}>
              {[...word].map((ch, c) => {
                const n = i++
                const style = {
                  '--d': `${n * 26}ms`,
                  '--tint': tints[n % tints.length],
                  '--x': `${(noise(n, 1) - 0.5) * 2.6}em`,
                  '--y': `${(noise(n, 2) - 0.75) * 2.2}em`,
                  '--r': `${(noise(n, 3) - 0.5) * 150}deg`,
                }
                return (
                  <span className="splat-letter" style={style} key={c}>
                    {ch}
                  </span>
                )
              })}
            </span>,
          ])}
        </span>
      ))}
    </span>
  )
}

// A heading whose letters are thrown at the page and stick. `rim` adds the thick
// white outline as its own layer, so one letter never cuts into the next.
export default function SplatText({ as: Tag = 'h2', text, className = '', rim = false, ...rest }) {
  const [ref, seen] = useInView(0.4)
  const lines = Array.isArray(text) ? text : [text]
  return (
    <Tag ref={ref} className={`splat ${className}`} data-in={seen} {...rest}>
      <span className="sr-only">{lines.join(' ')}</span>
      <span className="splat-stack" aria-hidden="true">
        {rim && <Letters lines={lines} className="splat-rim" />}
        <Letters lines={lines} className="splat-fill" />
      </span>
    </Tag>
  )
}
