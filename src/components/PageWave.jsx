import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { shadeKeys } from '../data/catalogue.js'
import { currentShade } from '../lib/gulal.js'

// Three walls of powder roll up the screen whenever the page changes, led by
// the colour on the visitor's hand.
export default function PageWave() {
  const { pathname } = useLocation()
  const last = useRef(pathname)
  const [wave, setWave] = useState(null)

  useEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    const at = shadeKeys.indexOf(currentShade())
    setWave({ id: pathname + performance.now(), shades: [0, 3, 5].map((n) => shadeKeys[(at + n) % shadeKeys.length]) })
    const timer = setTimeout(() => setWave(null), 1500)
    return () => clearTimeout(timer)
  }, [pathname])

  if (!wave) return null
  return (
    <div className="wave" key={wave.id} aria-hidden="true">
      {wave.shades.map((s, i) => (
        <i key={s} style={{ '--c': `var(--${s})`, '--n': i }} />
      ))}
    </div>
  )
}
