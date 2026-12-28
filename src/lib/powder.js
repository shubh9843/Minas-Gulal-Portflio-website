// Gulal, drawn on a 2D canvas. Each throw is a fan of soft textured puffs plus
// loose grains. When `keep` is true nothing is cleared, so the colour stains.

const SIZE = 128
const STEP = 1000 / 60
const masks = []
const sprites = new Map()

const rand = (a, b) => a + Math.random() * (b - a)

function buildMask() {
  const cells = 9
  const grid = Array.from({ length: (cells + 2) ** 2 * 3 }, Math.random)
  const at = (o, x, y) => grid[o * (cells + 2) ** 2 + y * (cells + 2) + x]
  const smooth = (t) => t * t * (3 - 2 * t)
  const noise = (o, u, v, freq) => {
    const x = (u * freq) % cells
    const y = (v * freq) % cells
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const fx = smooth(x - xi)
    const fy = smooth(y - yi)
    return (
      (at(o, xi, yi) * (1 - fx) + at(o, xi + 1, yi) * fx) * (1 - fy) +
      (at(o, xi, yi + 1) * (1 - fx) + at(o, xi + 1, yi + 1) * fx) * fy
    )
  }
  const alpha = new Uint8ClampedArray(SIZE * SIZE)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE
      const v = y / SIZE
      const r = Math.hypot(u - 0.5, v - 0.5) * 2
      const n = noise(0, u, v, 3.2) * 0.55 + noise(1, u, v, 7) * 0.3 + noise(2, u, v, 17) * 0.15
      const body = Math.max(0, Math.min(1, ((1 - r) * 1.25 + (n - 0.62) * 2.6) * 1.9))
      const fade = Math.max(0, Math.min(1, (1 - r) * 6))
      alpha[y * SIZE + x] = body * fade * (0.5 + Math.random() * 0.5) * 255
    }
  }
  return alpha
}

function sprite(hex, i) {
  const key = hex + i
  if (sprites.has(key)) return sprites.get(key)
  if (!masks[i]) masks[i] = buildMask()
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  const ctx = c.getContext('2d')
  const img = ctx.createImageData(SIZE, SIZE)
  // Each cloud is a touch lighter or darker, so overlaps read as volume.
  const shift = [0, 24, -16, 12, -26, 34][i]
  const [r, g, b] = [1, 3, 5].map((p) => parseInt(hex.slice(p, p + 2), 16))
  for (let p = 0; p < SIZE * SIZE; p++) {
    const lift = rand(-22, 34) + shift
    img.data[p * 4] = r + lift
    img.data[p * 4 + 1] = g + lift
    img.data[p * 4 + 2] = b + lift
    img.data[p * 4 + 3] = masks[i][p]
  }
  ctx.putImageData(img, 0, 0)
  sprites.set(key, c)
  return c
}

export class PowderField {
  constructor(canvas, { keep = false } = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.keep = keep
    this.parts = []
    this.raf = 0
    this.resize()
  }

  resize() {
    const { canvas } = this
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h || (w === this.w && h === this.h)) return
    let old = null
    if (this.keep && this.w) {
      old = document.createElement('canvas')
      old.width = canvas.width
      old.height = canvas.height
      old.getContext('2d').drawImage(canvas, 0, 0)
    }
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    // Stretch the existing stain to the new size instead of losing it.
    if (old) this.ctx.drawImage(old, 0, 0, w, h)
    this.w = w
    this.h = h
  }

  throw({ x, y, color, angle = -Math.PI / 2, spread = 0.5, reach = 260, size = 46, puffs = 22, grains = 70, life = 60 }) {
    const drag = 0.93
    const speed = reach * (1 - drag)
    for (let i = 0; i < puffs; i++) {
      const a = angle + rand(-spread, spread) * rand(0.3, 1)
      const v = speed * rand(0.15, 1)
      this.parts.push({
        x, y, drag,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        size: size * rand(0.22, 0.6),
        grow: (size * rand(0.3, 1.1)) / life,
        rot: rand(0, 6.3),
        spin: rand(-0.02, 0.02),
        alpha: this.keep ? rand(0.25, 0.7) : rand(0.4, 0.8),
        age: 0,
        life: life * rand(0.6, 1.1),
        img: sprite(color, i % 6),
      })
    }
    for (let i = 0; i < grains; i++) {
      const a = angle + rand(-spread, spread) * 1.35
      const v = speed * rand(0.2, 1.45)
      this.parts.push({
        x, y, drag,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        fall: rand(0.02, 0.09),
        dot: rand(0.7, 2.3),
        color,
        age: 0,
        life: life * rand(0.5, 1.2),
      })
    }
    this.start()
  }

  // Cover everything in one colour, rolling out from a point. The solid part is
  // laid ring by ring, so the clouds stamped along the front stay visible in it.
  flood(x, y, color, frames = 48) {
    const far = Math.hypot(Math.max(x, this.w - x), Math.max(y, this.h - y)) + 190
    this.wash = { x, y, color, far, frames, age: 0, inner: 0 }
    this.start()
  }

  roll() {
    const { ctx, wash } = this
    const r = wash.far * (1 - (1 - ++wash.age / wash.frames) ** 2.1)
    const inner = Math.max(0, r - 90)
    ctx.globalAlpha = 1
    ctx.strokeStyle = wash.color
    ctx.lineWidth = inner - wash.inner + 2
    ctx.beginPath()
    ctx.arc(wash.x, wash.y, (inner + wash.inner) / 2, 0, 7)
    ctx.stroke()
    // Thickest along the edge of the solid part, which would otherwise show as a line.
    const n = Math.min(60, 12 + r / 16)
    for (let i = 0, tries = 0; i < n && tries < 240; tries++) {
      const a = rand(0, 6.3)
      const d = Math.max(0, inner + rand(-95, 95))
      const size = rand(60, 140)
      const px = wash.x + Math.cos(a) * d
      const py = wash.y + Math.sin(a) * d
      if (px < -size || py < -size || px > this.w + size || py > this.h + size) continue
      ctx.globalAlpha = rand(0.45, 1)
      ctx.drawImage(sprite(wash.color, i % 6), px - size, py - size, size * 2, size * 2)
      i++
    }
    wash.inner = inner
    if (wash.age >= wash.frames) this.wash = null
  }

  // A few grains falling off the cursor as it moves.
  dust(x, y, color, n = 2) {
    for (let i = 0; i < n; i++) {
      this.parts.push({
        x: x + rand(-5, 5), y: y + rand(-5, 5), drag: 0.95,
        vx: rand(-0.6, 0.6), vy: rand(-0.3, 0.7), fall: 0.05,
        dot: rand(0.9, 2.6), color, age: 0, life: rand(24, 52),
      })
    }
    this.parts.push({
      x, y, drag: 0.96, vx: rand(-0.3, 0.3), vy: rand(-0.2, 0.3),
      size: rand(8, 14), grow: 0.5, rot: rand(0, 6.3), spin: 0.02,
      alpha: 0.4, age: 0, life: rand(18, 32), img: sprite(color, 0),
    })
    this.start()
  }

  step() {
    const { ctx, keep } = this
    if (!keep) ctx.clearRect(0, 0, this.w, this.h)
    if (this.wash) this.roll()
    for (const p of this.parts) {
      p.age++
      p.vx *= p.drag
      p.vy = p.vy * p.drag + (p.fall || 0)
      p.x += p.vx
      p.y += p.vy
      const left = 1 - p.age / p.life
      if (left <= 0) continue
      if (p.img) {
        p.size += p.grow
        p.rot += p.spin
        // On a stain, stamp now and then rather than every frame: the billows
        // stay visible instead of averaging into a smooth blur.
        if (keep && Math.random() > 0.3) continue
        ctx.globalAlpha = p.alpha * (keep ? Math.min(1, 0.25 + left) : left)
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.drawImage(p.img, -p.size, -p.size, p.size * 2, p.size * 2)
        ctx.restore()
      } else if (!keep || Math.random() < 0.3) {
        ctx.globalAlpha = keep ? 0.85 : Math.min(1, left * 2)
        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.dot, p.dot)
      }
    }
    ctx.globalAlpha = 1
    this.parts = this.parts.filter((p) => p.age < p.life)
  }

  start() {
    if (this.raf || this.still) return
    let last = performance.now()
    let owed = STEP
    const loop = (now) => {
      owed = Math.min(owed + now - last, STEP * 3)
      last = now
      while (owed >= STEP) {
        this.step()
        owed -= STEP
      }
      if (this.parts.length || this.wash) {
        this.raf = requestAnimationFrame(loop)
      } else {
        this.raf = 0
        if (!this.keep) this.ctx.clearRect(0, 0, this.w, this.h)
      }
    }
    this.raf = requestAnimationFrame(loop)
  }

  // Draw the finished stain at once, for people who prefer reduced motion.
  settle() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
    while (this.parts.length || this.wash) this.step()
  }

  clear() {
    this.wash = null
    this.parts = []
    this.ctx.clearRect(0, 0, this.w, this.h)
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
    this.wash = null
    this.parts = []
  }
}
