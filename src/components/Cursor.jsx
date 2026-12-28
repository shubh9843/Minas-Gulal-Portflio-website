import { useEffect, useRef } from 'react'
import { PowderField } from '../lib/powder.js'
import { shadeKeys, shades } from '../data/catalogue.js'
import { currentShade, dip, prefersLessMotion, setSplashField, splash } from '../lib/gulal.js'
import Handprint from './Handprint.jsx'

// A pinch of gulal that takes the colour of whatever it touches, turns into a
// handprint over anything clickable, and bursts on click.
export default function Cursor() {
  const canvas = useRef(null)
  const pointer = useRef(null)

  useEffect(() => {
    const field = new PowderField(canvas.current)
    setSplashField(field)
    dip(currentShade())

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const root = document.documentElement
    const el = pointer.current
    let lastX = 0
    let lastY = 0

    const setMode = (target) => {
      const dipped = target.closest?.('[data-dip]')
      if (dipped) dip(dipped.dataset.dip)
      if (target.closest?.('input, textarea')) el.dataset.mode = 'text'
      else if (target.closest?.('a, button, label')) el.dataset.mode = 'hand'
      else el.dataset.mode = 'pinch'
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      root.classList.add('gulal-cursor')
      el.dataset.on = 'true'
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      if (prefersLessMotion() || el.dataset.mode === 'text') return
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) > 14) {
        lastX = e.clientX
        lastY = e.clientY
        const speed = Math.min(6, 2 + Math.hypot(e.movementX, e.movementY) * 0.08)
        field.dust(e.clientX, e.clientY, shades[currentShade()].hex, speed)
        if (Math.random() < 0.3) field.dust(e.clientX, e.clientY, shades[shadeKeys[Math.floor(Math.random() * 7)]].hex, 1)
      }
    }
    const onOver = (e) => {
      if (e.pointerType !== 'touch') setMode(e.target)
    }
    const onDown = (e) => {
      if (e.pointerType === 'touch') setMode(e.target)
      el.dataset.down = 'true'
      // The hero keeps its own permanent stain, so it handles its own throws.
      const onStage = e.target.closest?.('[data-stage]') && !e.target.closest('a, button')
      if (!onStage && !e.target.closest?.('input, textarea')) splash(e.clientX, e.clientY)
    }
    const onUp = () => delete el.dataset.down
    const onLeave = () => delete el.dataset.on
    const onResize = () => field.resize()
    const onFine = () => {
      if (!fine.matches) root.classList.remove('gulal-cursor')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('resize', onResize)
    root.addEventListener('pointerleave', onLeave)
    fine.addEventListener('change', onFine)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('resize', onResize)
      root.removeEventListener('pointerleave', onLeave)
      fine.removeEventListener('change', onFine)
      root.classList.remove('gulal-cursor')
      setSplashField(null)
      field.destroy()
    }
  }, [])

  return (
    <>
      <canvas ref={canvas} className="splash-canvas" aria-hidden="true" />
      <div ref={pointer} className="cursor" data-mode="pinch" aria-hidden="true">
        <svg className="cursor-pinch" viewBox="0 0 40 40">
          <path d="M20 5c4-2 8 1 10 4s5 5 5 10-2 8-5 11-7 5-11 4-8-1-11-5-4-8-2-13 3-6 6-8 5-2 8-3Z" />
          <circle cx="35" cy="7" r="2.4" />
          <circle cx="5" cy="30" r="1.8" />
          <circle cx="33" cy="35" r="1.6" />
        </svg>
        <Handprint className="cursor-hand" />
      </div>
    </>
  )
}
