import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories, categoryBySlug, features, pack, productsIn } from '../data/catalogue.js'
import { dip } from '../lib/gulal.js'
import Flood from '../components/Flood.jsx'
import PageGate from '../components/PageGate.jsx'
import ProductTile from '../components/ProductTile.jsx'
import Rangoli from '../components/Rangoli.jsx'
import { CategorySkeleton } from '../components/Skeletons.jsx'
import SplatText from '../components/SplatText.jsx'
import NotFound from './NotFound.jsx'

export default function Category() {
  const { category: slug } = useParams()
  const category = categoryBySlug(slug)

  useEffect(() => {
    if (category) dip(category.shade)
  }, [category])

  if (!category) return <NotFound />
  const others = categories.filter((c) => c.slug !== slug)

  return (
    <PageGate
      key={slug}
      id={`category-${slug}`}
      title={category.name}
      description={category.blurb}
      images={category.cover.map(pack)}
      skeleton={<CategorySkeleton />}
    >
      <Flood shade={category.shade} className="category-head">
        <div className="wrap category-head-grid">
          <div>
            <SplatText as="h1" className="display display-xl" text={category.name} />
            <p className="lede">{category.blurb}</p>
          </div>
          <div className="category-cover" data-count={category.cover.length}>
            <Rangoli />
            {category.cover.map((name) => (
              <img key={name} src={pack(name)} alt="" />
            ))}
          </div>
        </div>
      </Flood>

      <div className="category-body">
        <section className="wrap section" aria-label={`${category.name} products`}>
          <div className="tiles">
            {productsIn(slug).map((p) => (
              <ProductTile key={p.slug} product={p} level="h2" />
            ))}
          </div>
        </section>

        <Flood shade="violet" edge className="promise">
          <div className="wrap section">
            <SplatText className="display" text="In every pack" />
            <dl>
              {features.map((f) => (
                <div key={f.title}>
                  <dt>{f.title}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Flood>

        <nav className="others" aria-label="Other ranges">
          {others.map((c) => (
            <Link
              key={c.slug}
              to={`/products/${c.slug}`}
              data-dip={c.shade}
              style={{ '--bg': `var(--${c.shade})`, '--on': `var(--${c.shade}-on)` }}
            >
              <img src={pack(c.cover[0])} alt="" loading="lazy" />
              <span>{c.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </PageGate>
  )
}
