import { useEffect, useState } from 'react'

const seen = new Set()
const MIN_MS = 650 // long enough for the skeleton to read as a screen, not a flicker
const MAX_MS = 5000 // never hold the page back for one slow photo

const wait = (ms) => new Promise((done) => setTimeout(done, ms))
const load = (src) =>
  new Promise((done) => {
    const img = new Image()
    img.onload = img.onerror = done
    img.src = src
  })

const DEFAULT_TITLE = 'Minas Gulal | Scented & Herbal Holi Gulal Since 1989'
const DEFAULT_DESCRIPTION =
  'Minas scented and herbal Holi gulal, made by National Dyestuff and Chemical since 1989. Pouches, bulk bags and gift packs.'

// Shows the skeleton until the page's main photos have loaded. Pages already
// visited open straight away. Give it a key when `id` can change.
export default function PageGate({ id, title, description, images = [], hindi = false, skeleton, children }) {
  const [ready, setReady] = useState(() => seen.has(id))

  useEffect(() => {
    document.title = title ? `${title} | Minas Gulal` : DEFAULT_TITLE
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description || DEFAULT_DESCRIPTION)
  }, [title, description])

  useEffect(() => {
    if (ready) return
    let live = true
    const fonts = [document.fonts.load('800 1em "Baloo 2"')]
    if (hindi) fonts.push(document.fonts.load('1em Modak', 'रंग'))
    Promise.race([wait(MAX_MS), Promise.all([wait(MIN_MS), ...fonts, ...images.map(load)])]).then(() => {
      if (!live) return
      seen.add(id)
      setReady(true)
    })
    return () => {
      live = false
    }
    // The gate runs once per mount; callers remount it with a key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ready ? children : skeleton
}
