import { useEffect, useState } from 'react'
import { heap } from '../data/catalogue.js'
import useInView from '../lib/useInView.js'
import { Sk } from './Skeletons.jsx'

// A pack photo standing in a heap of gulal. It drops in when it scrolls into view.
// While the photo loads, a pouch-shaped skeleton holds its place. If there is no
// photo, the heap stands in for it.
export default function Pack({ option, name, ground, eager = false }) {
  const [box, seen] = useInView(0.35)
  const [loaded, setLoaded] = useState(null)
  const [landed, setLanded] = useState(false)
  const { image, label, shade } = option
  const isLoaded = loaded === image
  const ready = seen && isLoaded

  // Later photos in the same spot (a new shade) pop in instead of dropping.
  useEffect(() => {
    if (!ready) return
    const done = setTimeout(() => setLanded(true), 950)
    return () => clearTimeout(done)
  }, [ready])

  return (
    <span className="pack" ref={box} data-in={seen}>
      <img className="pack-heap" src={heap(ground === 'white' ? 'white' : shade)} alt="" />
      {image ? (
        <>
          {!isLoaded && <Sk shape="pack" className="pack-wait" />}
          <img
            key={image}
            className="pack-photo"
            data-ready={ready}
            data-landed={landed}
            src={image}
            alt={`${name}, ${label}`}
            loading={eager ? 'eager' : 'lazy'}
            ref={(el) => el?.complete && el.naturalWidth && !isLoaded && setLoaded(image)}
            onLoad={() => setLoaded(image)}
          />
        </>
      ) : (
        <span className="pack-note">{label} pack photo coming soon</span>
      )}
    </span>
  )
}
