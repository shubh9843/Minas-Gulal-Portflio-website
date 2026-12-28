import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Handprint from '../components/Handprint.jsx'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Minas Gulal'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute('content', 'The requested page could not be found. Explore Minas Gulal products and contact details.')
    }
  }, [])
  return (
    <section className="wrap page-top not-found">
      <Handprint className="not-found-hand" rough palm="var(--pink)" fingers="var(--pink)" />
      <h1 className="display">Someone was here, but the page is gone</h1>
      <p className="lede">The link may be old or mistyped. Every product is still on the products page.</p>
      <Link className="button" to="/products">
        See the products
      </Link>
    </section>
  )
}
