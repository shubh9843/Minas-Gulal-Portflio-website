import { Link } from 'react-router-dom'
import { categories, heap, pack } from '../data/catalogue.js'
import { company } from '../data/company.js'
import Bazaar, { stallImages } from '../components/Bazaar.jsx'
import Flood from '../components/Flood.jsx'
import Hand from '../components/Hand.jsx'
import Kurta from '../components/Kurta.jsx'
import PageGate from '../components/PageGate.jsx'
import Ribbons from '../components/Ribbons.jsx'
import Rangoli from '../components/Rangoli.jsx'
import { HomeSkeleton } from '../components/Skeletons.jsx'
import SplatText from '../components/SplatText.jsx'

export default function Home() {
  return (
    <PageGate
      id="home"
      images={stallImages}
      hindi
      skeleton={<HomeSkeleton />}
    >
      <Bazaar />
      <Ribbons />
      <Kurta />

      <section className="vats" aria-label="Product ranges">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/products/${c.slug}`}
            className="vat"
            data-dip={c.shade}
            style={{ '--bg': `var(--${c.shade})`, '--on': `var(--${c.shade}-on)` }}
          >
            <span className="vat-text">
              <h2>{c.name}</h2>
              <span>{c.size}</span>
            </span>
            <span className="vat-packs" data-count={c.cover.length}>
              {c.cover.map((name) => (
                <img key={name} src={pack(name)} alt="" loading="lazy" />
              ))}
            </span>
          </Link>
        ))}
      </section>

      <Flood shade="violet" edge className="reasons">
        <div className="wrap section">
          <SplatText className="display" text="Five reasons, one hand" />
          <div className="reasons-hand">
            <Rangoli />
            <Hand />
          </div>
        </div>
      </Flood>

      <Flood shade="yellow" edge className="story-home">
        <div className="wrap section story-home-grid">
          <SplatText className="display" text={`Making colour since ${company.since}`} />
          <div>
            <p className="lede">
              {company.founder} started {company.legal} in {company.since}. More than 30 years later we are one of the
              leading manufacturers of herbal and Holi gulal, still eco-friendly, non-toxic and kind to skin.
            </p>
            <Link className="button" to="/about" data-dip="orange">
              Read our story
            </Link>
          </div>
        </div>
        <div className="range" aria-hidden="true">
          {['violet', 'green', 'pink', 'blue', 'red', 'orange'].map((s) => (
            <img key={s} src={heap(s)} alt="" loading="lazy" />
          ))}
        </div>
      </Flood>
    </PageGate>
  )
}
