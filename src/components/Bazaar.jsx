import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PowderField } from '../lib/powder.js'
import { heap, pack, productBySlug, shades } from '../data/catalogue.js'
import { dip, prefersLessMotion } from '../lib/gulal.js'
import SplatText from './SplatText.jsx'

// One pack per shade, from across the range. `word` is the colour of the big
// Hindi name behind the pack.
const stall = [
  { shade: 'pink', hindi: 'गुलाबी', image: 'tappu-pink', slug: 'tappu-scented-gulal', word: '#FFD000' },
  { shade: 'red', hindi: 'लाल', image: 'no1-red', slug: 'minas-no-1', word: '#FFFFFF' },
  { shade: 'orange', hindi: 'नारंगी', image: 'gold-orange', slug: 'minas-gold', word: '#FFFFFF' },
  { shade: 'yellow', hindi: 'पीला', image: 'romio-yellow', slug: 'tappu-romio', word: '#E6007E' },
  { shade: 'green', hindi: 'हरा', image: 'maakhanchor-green', slug: 'tappu-maakhanchor', word: '#FFD000' },
  { shade: 'blue', hindi: 'नीला', image: 'tappu-blue', slug: 'tappu-scented-gulal', word: '#FFFFFF' },
  { shade: 'violet', hindi: 'बैंगनी', image: 'romio-violet', slug: 'tappu-romio', word: '#FF4FAE' },
]
export const stallImages = stall.map((s) => pack(s.image))

const HOLD = 5200
const NEXT = 3 // step through the row so neighbouring floods always contrast

// A gulal stall: seven heaps along the front. Picking one floods the screen with
// its powder and its pack jumps out of the heap.
export default function Bazaar() {
  const stage = useRef(null)
  const canvas = useRef(null)
  const field = useRef(null)
  const heaps = useRef([])
  const [at, setAt] = useState(0)
  const [last, setLast] = useState(null)
  const [playing, setPlaying] = useState(() => !prefersLessMotion())
  const [ground, setGround] = useState(null)

  const item = stall[at]
  const product = productBySlug(item.slug)
  const option = Math.max(0, product.options.findIndex((o) => o.shade === item.shade))
  const from = (at + 0.5) / stall.length - 0.5

  const go = (i) => {
    if (i === at) return
    setLast(at)
    setAt(i)
  }

  useEffect(() => {
    const f = new PowderField(canvas.current, { keep: true })
    field.current = f
    const watch = new ResizeObserver(() => f.resize())
    watch.observe(canvas.current)
    return () => {
      watch.disconnect()
      f.destroy()
      field.current = null
    }
  }, [])

  // The flood starts at the heap and rolls out to the far corner.
  useEffect(() => {
    const { shade } = stall[at]
    if (prefersLessMotion()) {
      field.current.clear()
      setGround(shade)
      return
    }
    const s = stage.current.getBoundingClientRect()
    const b = heaps.current[at].getBoundingClientRect()
    field.current.flood(b.left - s.left + b.width / 2, b.top - s.top + b.height / 2, shades[shade].hex)
    const done = setTimeout(() => setGround(shade), 1000)
    return () => clearTimeout(done)
  }, [at])

  // Moves on by itself until someone takes over, and only while it is on screen.
  useEffect(() => {
    if (!playing) return
    let visible = true
    const watch = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.35 })
    watch.observe(stage.current)
    const timer = setInterval(() => {
      if (!visible || document.hidden) return
      setLast(at)
      setAt((at + NEXT) % stall.length)
    }, HOLD)
    return () => {
      clearInterval(timer)
      watch.disconnect()
    }
  }, [playing, at])

  const choose = (i) => {
    setPlaying(false)
    dip(stall[i].shade)
    go(i)
  }

  // Clicking open space throws a handful in a colour that shows up on this one.
  const onThrow = (e) => {
    if (e.button > 0 || e.target.closest('a, button') || prefersLessMotion()) return
    const s = stage.current.getBoundingClientRect()
    const other = stall[(at + 1 + Math.floor(Math.random() * 6)) % stall.length]
    field.current?.throw({
      x: e.clientX - s.left, y: e.clientY - s.top, color: shades[other.shade].hex,
      spread: Math.PI, reach: 170, size: 74, puffs: 34, grains: 200, life: 50,
    })
  }

  return (
    <section
      className="bazaar"
      ref={stage}
      data-stage
      onPointerDown={onThrow}
      style={{ '--bg': ground ? `var(--${ground})` : '#fff', '--on': `var(--${item.shade}-on)`, '--shade': `var(--${item.shade})`, '--word': item.word, '--from': from }}
    >
      <canvas ref={canvas} className="bazaar-canvas" aria-hidden="true" />
      <p className="bazaar-word" lang="hi" aria-hidden="true" key={`w${at}`}>
        {item.hindi}
      </p>

      <div className="bazaar-text">
        <SplatText as="h1" className="display" rim text={['Holi comes in', 'seven colours']} />
        <p>Scented and herbal gulal, made in India since 1989.</p>
      </div>

      <div className="bazaar-pack">
        {last !== null && (
          <img key={`out${last}-${at}`} className="bazaar-out" src={pack(stall[last].image)} alt="" />
        )}
        <Link
          key={at}
          className="bazaar-in"
          to={`/product/${item.slug}${option ? `?option=${option}` : ''}`}
          draggable="false"
          aria-label={`${product.name} in ${shades[item.shade].name.toLowerCase()}`}
        >
          <img src={pack(item.image)} width="460" height="560" alt="" draggable="false" />
        </Link>
      </div>

      <div className="bazaar-info" aria-live={playing ? 'off' : 'polite'}>
        <div key={at}>
          <h2>{product.name}</h2>
          <p>
            {shades[item.shade].name}, {product.size.split(',')[0].replace(' each', '')}
          </p>
        </div>
        <Link className="button" to="/products" data-dip={item.shade}>
          See all products
        </Link>
      </div>

      <ul className="bazaar-heaps">
        {stall.map((s, i) => (
          <li key={s.shade} style={{ '--n': i }}>
            <button
              type="button"
              data-dip={s.shade}
              aria-pressed={i === at}
              ref={(el) => {
                heaps.current[i] = el
              }}
              onClick={() => choose(i)}
            >
              <img src={heap(s.shade)} width="560" height="350" alt="" draggable="false" />
              <span>{shades[s.shade].name}</span>
            </button>
          </li>
        ))}
      </ul>
      <button className="bazaar-pause" type="button" onClick={() => setPlaying((v) => !v)}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </section>
  )
}
