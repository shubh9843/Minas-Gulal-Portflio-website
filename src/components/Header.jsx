import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { pack } from '../data/catalogue.js'

const links = [
  { to: '/', label: 'Home', shade: 'pink' },
  { to: '/products', label: 'Products', shade: 'yellow' },
  { to: '/about', label: 'About', shade: 'green' },
  { to: '/contact', label: 'Contact', shade: 'blue' },
]

const cloth = (shade, n) => ({ '--c': `var(--${shade})`, '--c-on': `var(--${shade}-on)`, '--n': n })

// The header is the scalloped cloth canopy hung over a festival tent. Each link
// is printed on its own panel, and the panel for the current page hangs lower.
export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.classList.add('locked')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('locked')
    }
  }, [open])

  const link = (l, n, className) => (
    <NavLink
      key={l.to}
      to={l.to}
      end={l.to === '/'}
      className={className}
      data-dip={l.shade}
      data-active={l.to === '/products' && pathname.startsWith('/product')}
      style={cloth(l.shade, n)}
      onClick={() => setOpen(false)}
    >
      <span>{l.label}</span>
    </NavLink>
  )

  return (
    <header className="canopy" data-open={open}>
      <button className="skip" type="button" onClick={() => document.getElementById('main').focus()}>
        Skip to content
      </button>
      <nav className="canopy-cloth" aria-label="Main">
        <i className="cloth" style={cloth('violet', 4)} />
        <i className="cloth" style={cloth('orange', 3)} />
        {link(links[0], 2, 'cloth cloth-link')}
        {link(links[1], 1, 'cloth cloth-link')}
        <Link to="/" className="cloth cloth-logo" data-dip="yellow" style={{ '--c': 'var(--indigo)', '--n': 0 }}>
          <img src={pack('logo')} width="470" height="300" alt="Minas, home" />
        </Link>
        {link(links[2], 1, 'cloth cloth-link')}
        {link(links[3], 2, 'cloth cloth-link')}
        <i className="cloth cloth-spare" style={cloth('red', 3)} />
        <i className="cloth cloth-spare" style={cloth('violet', 4)} />
        <button
          className="cloth cloth-menu"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          style={cloth('yellow', 1)}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </nav>
      <nav id="site-menu" className="menu" aria-label="Menu">
        {links.map((l, i) => link(l, i))}
      </nav>
    </header>
  )
}
