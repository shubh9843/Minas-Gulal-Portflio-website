import { useEffect, useRef } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { categoryBySlug, features, productBySlug, products, productsIn } from '../data/catalogue.js'
import { dip, splash } from '../lib/gulal.js'
import Flood from '../components/Flood.jsx'
import Pack from '../components/Pack.jsx'
import PageGate from '../components/PageGate.jsx'
import ProductTile from '../components/ProductTile.jsx'
import Rangoli from '../components/Rangoli.jsx'
import { ProductSkeleton } from '../components/Skeletons.jsx'
import SplatText from '../components/SplatText.jsx'
import NotFound from './NotFound.jsx'

function Detail({ product }) {
  const [params, setParams] = useSearchParams()
  const stage = useRef(null)
  const asked = Number(params.get('option'))
  const index = product.options[asked] ? asked : 0
  const option = product.options[index]
  const range = categoryBySlug(product.categories[0])

  useEffect(() => dip(option.shade), [option.shade])

  const choose = (i) => {
    setParams(i ? { option: i } : {}, { replace: true, preventScrollReset: true })
    const box = stage.current.getBoundingClientRect()
    splash(box.left + box.width / 2, box.top + box.height * 0.6, product.options[i].shade, true)
  }

  const siblings = productsIn(range.slug).filter((p) => p !== product)
  const more = [...siblings, ...products.filter((p) => p !== product && !siblings.includes(p))].slice(0, 3)
  const bySize = product.optionKind === 'size'

  return (
    <>
      <Flood shade={option.shade} className="product">
        <div className="wrap page-top product-grid">
          <div ref={stage} className="product-stage">
            <Rangoli />
            <Pack option={option} name={product.name} ground="white" eager />
          </div>
          <div className="product-info">
            <Link className="back" to={`/products/${range.slug}`}>
              All {range.name.toLowerCase()}
            </Link>
            <SplatText as="h1" className="display" text={product.name} />
            <p className="product-size">{product.size}</p>

            {product.options.length > 1 && (
              <div className="choices" role="group" aria-label={bySize ? 'Size' : 'Shade'}>
                {product.options.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    className="choice"
                    aria-pressed={i === index}
                    data-dip={o.shade}
                    style={{ '--c': `var(--${o.shade})` }}
                    onClick={() => choose(i)}
                  >
                    {!bySize && <span className="choice-dot" />}
                    {o.label}
                  </button>
                ))}
              </div>
            )}

            <Link className="button" to={`/contact?product=${product.slug}`}>
              Ask about this pack
            </Link>

            {product.label && (
              <p className="pack-label">
                <strong>Printed on this bag:</strong> {product.label}
              </p>
            )}
          </div>
        </div>
      </Flood>

      <Flood shade={['yellow', 'orange'].includes(option.shade) ? 'violet' : 'yellow'} edge className="promise">
        <div className="wrap section">
          <SplatText className="display" text="What you get" />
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

      {product.photos && (
        <section className="wrap product-photos" aria-label="Photos">
          {product.photos.map((p) => (
            <img key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
          ))}
        </section>
      )}

      <section className="wrap section">
        <SplatText className="display" text="More to throw" />
        <div className="tiles">
          {more.map((p) => (
            <ProductTile key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  )
}

export default function Product() {
  const { slug } = useParams()
  const product = productBySlug(slug)
  if (!product) return <NotFound />
  return (
    <PageGate
      key={slug}
      id={`product-${slug}`}
      title={product.name}
      description={`${product.name} (${product.size}) by Minas Gulal. Safe, skin-friendly scented Holi colour from National Dyestuff and Chemical.`}
      images={product.options.map((o) => o.image).filter(Boolean)}
      skeleton={<ProductSkeleton />}
    >
      <Detail product={product} />
    </PageGate>
  )
}
