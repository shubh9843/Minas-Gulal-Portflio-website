import { useState } from 'react'
import { Link } from 'react-router-dom'
import Pack from './Pack.jsx'
import ShadeDots from './ShadeDots.jsx'

export default function ProductTile({ product, start = 0, ground, level: H = 'h3' }) {
  const [index, setIndex] = useState(start)
  const option = product.options[index]
  const query = index ? `?option=${index}` : ''
  return (
    <article className="tile">
      <Link className="tile-link" to={`/product/${product.slug}${query}`} data-dip={option.shade}>
        <Pack option={option} name={product.name} ground={ground} />
        <H className="tile-name">{product.short}</H>
      </Link>
      <p className="tile-size">{product.size}</p>
      <ShadeDots options={product.options} value={index} onChange={setIndex} kind={product.optionKind} />
    </article>
  )
}
