// The colour currently on the visitor's hand. Anything marked data-dip="shade"
// changes it on hover; the cursor, buttons and throws all use it.
import { shades } from '../data/catalogue.js'

let shade = 'pink'
let field = null

export const currentShade = () => shade
export const prefersLessMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function dip(next) {
  if (!shades[next]) return
  shade = next
  const root = document.documentElement.style
  root.setProperty('--dip', shades[next].hex)
  root.setProperty('--dip-on', shades[next].on)
}

export function setSplashField(next) {
  field = next
}

export const splashField = () => field

// A puff that floats over the page and fades. Coordinates are viewport pixels.
export function splash(x, y, from = shade, big = false) {
  if (!field || prefersLessMotion()) return
  field.throw({
    x,
    y,
    color: shades[from].hex,
    spread: Math.PI,
    reach: big ? 240 : 105,
    size: big ? 62 : 32,
    puffs: big ? 26 : 12,
    grains: big ? 130 : 46,
    life: big ? 58 : 40,
  })
}
