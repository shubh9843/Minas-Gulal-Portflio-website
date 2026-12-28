// Loading screens. Each mirrors the page it stands in for, filled with drifting
// gulal colours instead of grey.

export function Sk({ shape = 'line', w, h, i = 0, className = '' }) {
  return (
    <span
      className={`sk sk-${shape} ${className}`}
      style={{ width: w, height: h, '--i': i }}
      aria-hidden="true"
    />
  )
}

function Screen({ className = '', children }) {
  return (
    <div className={`skeleton ${className}`} role="status">
      <span className="sr-only">Loading</span>
      {children}
    </div>
  )
}

const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))

const Tiles = ({ n, from = 0 }) => (
  <div className="tiles">
    {times(n, (i) => (
      <div className="tile" key={i}>
        <span className="pack">
          <Sk shape="heap" i={from + i + 2} />
          <Sk shape="pack" i={from + i} />
        </span>
        <Sk w="62%" h="1.7rem" i={from + i + 3} />
        <Sk w="44%" h="1rem" i={from + i + 5} />
      </div>
    ))}
  </div>
)

export function HomeSkeleton() {
  return (
    <Screen className="bazaar">
      <Sk shape="block" className="bazaar-sk" i={2} />
      <div className="bazaar-text">
        <Sk className="sk-title" w="100%" i={0} />
        <Sk className="sk-title" w="84%" i={2} />
        <Sk w="70%" h="1.1rem" i={4} />
      </div>
      <div className="bazaar-pack">
        <Sk shape="pack" i={1} />
      </div>
      <div className="bazaar-info">
        <Sk w="70%" h="1.8rem" i={3} />
        <Sk w="46%" h="1.1rem" i={5} />
      </div>
      <div className="bazaar-heaps">
        {times(7, (i) => (
          <span key={i}>
            <Sk shape="heap" i={i} />
          </span>
        ))}
      </div>
    </Screen>
  )
}

export function ProductsSkeleton() {
  return (
    <Screen className="wrap page-top">
      <Sk className="sk-title" w="min(84vw, 780px)" i={1} />
      <div className="heaps">
        {times(7, (i) => (
          <span key={i} className="sk-heap-item">
            <Sk shape="heap" i={i} />
          </span>
        ))}
      </div>
      <Tiles n={3} />
    </Screen>
  )
}

export function CategorySkeleton() {
  return (
    <Screen>
      <div className="sk-band">
        <Sk shape="block" i={3} />
      </div>
      <div className="wrap section">
        <Tiles n={3} from={1} />
      </div>
    </Screen>
  )
}

export function ProductSkeleton() {
  return (
    <Screen className="wrap page-top product-grid">
      <span className="pack">
        <Sk shape="heap" i={4} />
        <Sk shape="pack" i={1} />
      </span>
      <div className="sk-stack">
        <Sk className="sk-title" w="92%" i={0} />
        <Sk className="sk-title" w="58%" i={2} />
        <Sk w="40%" h="1.3rem" i={3} />
        <div className="sk-row">
          {times(6, (i) => (
            <Sk key={i} shape="circle" i={i} />
          ))}
        </div>
        {times(4, (i) => (
          <Sk key={i} w={`${94 - i * 9}%`} h="1rem" i={i + 2} />
        ))}
      </div>
    </Screen>
  )
}

export function StorySkeleton() {
  return (
    <Screen className="wrap page-top sk-stack">
      <Sk className="sk-title" w="min(80vw, 640px)" i={2} />
      <Sk className="sk-title" w="min(60vw, 420px)" i={5} />
      {times(6, (i) => (
        <Sk key={i} w={`${72 - (i % 3) * 8}%`} h="1.1rem" i={i} />
      ))}
    </Screen>
  )
}

export function ContactSkeleton() {
  return (
    <Screen className="wrap page-top contact-grid">
      <div className="sk-stack">
        <Sk className="sk-title" w="90%" i={4} />
        {times(5, (i) => (
          <Sk key={i} w={`${70 - (i % 2) * 18}%`} h="1.3rem" i={i} />
        ))}
      </div>
      <div className="sk-stack">
        {times(3, (i) => (
          <Sk key={i} shape="block" h="3.4rem" i={i + 1} />
        ))}
        <Sk shape="block" h="10rem" i={5} />
      </div>
    </Screen>
  )
}
