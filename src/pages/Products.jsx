import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  categories,
  heap,
  pack,
  packsInShade,
  products,
  productsIn,
  shadeKeys,
  shades,
} from '../data/catalogue.js'
import { dip, prefersLessMotion } from '../lib/gulal.js'
import Flood from '../components/Flood.jsx'
import PageGate from '../components/PageGate.jsx'
import ProductTile from '../components/ProductTile.jsx'
import ShadePicker from '../components/ShadePicker.jsx'
import { ProductsSkeleton } from '../components/Skeletons.jsx'
import SplatText from '../components/SplatText.jsx'

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
const word = (n) => words[n] ?? n

// Packs sold in one shade. Brings itself into view whenever the shade changes.
function ShadeResults({ shade, onClear }) {
  const top = useRef(null)
  const hits = packsInShade(shade)

  useEffect(() => {
    top.current.scrollIntoView({ behavior: prefersLessMotion() ? 'instant' : 'smooth', block: 'start' })
  }, [shade])

  return (
    <Flood shade={shade} edge className="results">
      <div className="wrap section" ref={top}>
        <div className="range-head">
          <h2 className="display" aria-live="polite">
            {word(hits.length)} {hits.length === 1 ? 'pack' : 'packs'} in {shades[shade].name.toLowerCase()}
          </h2>
          <button className="button" type="button" onClick={onClear}>
            Show every range
          </button>
        </div>
        <div className="tiles">
          {hits.map(({ product, index }) => (
            <ProductTile key={`${product.slug}-${shade}`} product={product} start={index} ground="white" />
          ))}
        </div>
      </div>
    </Flood>
  )
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const asked = params.get('shade')
  const shade = shades[asked] ? asked : null

  useEffect(() => {
    if (shade) dip(shade)
  }, [shade])

  const choose = (key) => setParams(key ? { shade: key } : {}, { replace: true, preventScrollReset: true })

  return (
    <PageGate
      id="products"
      title="Products"
      description="Browse Minas Gulal scented 80 g pouches, 5 kg and 10 kg bulk bags, herbal gulal, and festive gift packs across 7 vibrant shades."
      images={[...shadeKeys.map(heap), ...categories[0].cover.map(pack)]}
      skeleton={<ProductsSkeleton />}
    >
      <Flood shade="violet" className="products-top">
        <div className="wrap page-top">
          <SplatText
            as="h1"
            className="display display-xl"
            text={`${word(products.length)} products, ${word(shadeKeys.length).toLowerCase()} shades`}
          />
          <p className="lede">Pick a heap to see which packs come in that colour, or scroll through every range.</p>
          <ShadePicker
            render={(key, inner) => (
              <button
                type="button"
                className="heap"
                data-dip={key}
                aria-pressed={shade === key}
                onClick={() => choose(shade === key ? null : key)}
              >
                {inner}
              </button>
            )}
          />
        </div>
      </Flood>

      {shade ? (
        <ShadeResults shade={shade} onClear={() => choose(null)} />
      ) : (
        categories.map((c) => (
          <Flood key={c.slug} shade={c.shade} edge>
            <div className="wrap section">
              <div className="range-head">
                <div>
                  <SplatText className="display" text={c.name} />
                  <p className="lede">{c.blurb}</p>
                </div>
                <Link className="button" to={`/products/${c.slug}`}>
                  Open {c.name.toLowerCase()}
                </Link>
              </div>
              <div className="tiles">
                {productsIn(c.slug).map((p) => (
                  <ProductTile key={p.slug} product={p} ground="white" />
                ))}
              </div>
            </div>
          </Flood>
        ))
      )}
    </PageGate>
  )
}
