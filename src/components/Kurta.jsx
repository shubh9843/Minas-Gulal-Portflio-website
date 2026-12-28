import { useEffect, useRef, useState } from 'react'
import { PowderField } from '../lib/powder.js'
import { shades } from '../data/catalogue.js'
import { dip, prefersLessMotion } from '../lib/gulal.js'
import useInView from '../lib/useInView.js'
import Flood from './Flood.jsx'
import ShadePicker from './ShadePicker.jsx'
import SplatText from './SplatText.jsx'

const cut =
  'M236 46C260 76 340 76 364 46L424 66Q442 72 452 90L578 318Q582 328 573 333L506 364Q496 368 491 359L424 232L440 712Q441 722 431 724C360 738 240 738 169 724Q159 722 160 712L176 232L109 359Q104 368 94 364L27 333Q18 328 22 318L148 90Q158 72 176 66Z'

const rand = (a, b) => a + Math.random() * (b - a)

// The white kurta everyone wears to Holi, waiting on the line. Click or drag to
// throw the chosen colour at it; whatever lands on the cloth stays.
export default function Kurta() {
  const canvas = useRef(null)
  const field = useRef(null)
  const lastDrag = useRef(0)
  const [ref, seen] = useInView(0.45)
  const [brush, setBrush] = useState('pink')
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    const f = new PowderField(canvas.current, { keep: true })
    f.still = prefersLessMotion()
    field.current = f
    const watch = new ResizeObserver(() => f.resize())
    watch.observe(canvas.current)
    return () => {
      watch.disconnect()
      f.destroy()
    }
  }, [])

  const hit = (x, y, shade, power = 1) => {
    const f = field.current
    const r = f.w / 600
    f.throw({ x, y, color: shades[shade].hex, spread: Math.PI, reach: 120 * r * power, size: 86 * r * power, puffs: 26, grains: 170, life: 42 })
    if (f.still) f.settle()
    setDirty(true)
  }

  // Three handfuls land by themselves the first time, to show how it works.
  useEffect(() => {
    if (!seen) return
    const first = [['pink', 0.38, 0.3], ['yellow', 0.62, 0.52], ['violet', 0.42, 0.76]]
    const timers = first.map(([shade, x, y], i) =>
      setTimeout(() => hit(x * field.current.w, y * field.current.h, shade, 1.15), 500 + i * 420),
    )
    return () => timers.forEach(clearTimeout)
  }, [seen])

  const at = (e) => {
    // offsetX stays right even while the kurta swings on the line.
    const el = e.currentTarget
    return [(e.nativeEvent.offsetX / el.offsetWidth) * field.current.w, (e.nativeEvent.offsetY / el.offsetHeight) * field.current.h]
  }

  const onMove = (e) => {
    if (!(e.buttons & 1) || e.timeStamp - lastDrag.current < 70) return
    lastDrag.current = e.timeStamp
    hit(...at(e), brush, 0.7)
  }

  const choose = (shade) => {
    setBrush(shade)
    dip(shade)
  }

  return (
    <Flood shade="blue" className="kurta">
      <div className="wrap kurta-grid">
        <div className="kurta-text">
          <SplatText className="display display-xl dyed" rim text={['Come in white,', 'leave in colour']} />
          <p className="lede">Take some gulal from a heap, then throw it at the kurta. Drag to throw more.</p>
          <ShadePicker
            render={(key, inner) => (
              <button type="button" className="heap" data-dip={key} aria-pressed={brush === key} onClick={() => choose(key)}>
                {inner}
              </button>
            )}
          />
          <div className="kurta-actions">
            <button
              className="button"
              type="button"
              data-dip={brush}
              onClick={() => hit(rand(0.32, 0.68) * field.current.w, rand(0.25, 0.85) * field.current.h, brush, 1.2)}
            >
              Throw {shades[brush].name.toLowerCase()}
            </button>
            {dirty && (
              <button
                className="button button-plain"
                type="button"
                onClick={() => {
                  field.current.clear()
                  setDirty(false)
                }}
              >
                Wash it white
              </button>
            )}
          </div>
        </div>

        <div className="kurta-side">
          <svg className="kurta-line" viewBox="0 0 2000 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0Q1000 194 2000 0" />
          </svg>
          <div className="kurta-hang" ref={ref}>
            <i className="peg" />
            <i className="peg" />
            <div
              className="kurta-cloth"
              data-stage
              data-dip={brush}
              onPointerDown={(e) => e.button === 0 && hit(...at(e), brush)}
              onPointerMove={onMove}
            >
              <svg viewBox="0 0 600 750" aria-hidden="true">
                <path d={cut} fill="#fff" />
              </svg>
              <canvas ref={canvas} aria-hidden="true" />
              <svg viewBox="0 0 600 750" aria-hidden="true" className="kurta-seams">
                <path className="fold" d="M206 270Q226 480 198 714M262 350Q252 520 266 726M394 260Q380 480 404 714M340 380Q352 540 334 726" />
                <path className="fold" d="M176 232Q198 212 202 168M424 232Q402 212 398 168M84 262L58 322M516 262L542 322M120 214L88 280M480 214L512 280" />
                <path className="seam" d="M148 90Q186 146 176 232M452 90Q414 146 424 232M99 344L36 314M501 344L564 314M164 702C240 718 360 718 436 702" />
                <path className="seam" d="M178 590V720M422 590V720" />
                <path className="seam" d="M283 70V306L300 320L317 306V70" />
                <path className="stitch" d="M272 72V312L300 336L328 312V72M106 330L43 300M494 330L557 300" />
                <path className="collar" d="M236 46C260 76 340 76 364 46L358 32C336 54 264 54 242 32Z" />
                {[104, 152, 200, 248].map((y) => (
                  <circle key={y} cx="300" cy={y} r="5.5" className="stud" />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Flood>
  )
}
