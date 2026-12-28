import { Link } from 'react-router-dom'
import { categories } from '../data/catalogue.js'
import { company } from '../data/company.js'
import Email from './Email.jsx'
import Flood from './Flood.jsx'
import SplatText from './SplatText.jsx'

export default function Footer() {
  return (
    <Flood as="footer" shade="pink" edge className="footer">
      <div className="wrap">
        <SplatText as="p" className="footer-slogan dyed" rim lang="hi-Latn" text={company.slogan} />
        <div className="footer-cols">
          <div>
            <h2>Products</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/products/${c.slug}`} data-dip={c.shade}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Call</h2>
            <ul>
              {company.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Write</h2>
            <ul>
              <li>
                <Email />
              </li>
              <li>{company.address[0]}</li>
              <li>{company.address[1]}</li>
            </ul>
          </div>
        </div>
        <p className="footer-legal">
          Minas is a {company.group} brand, made by {company.legal}.
        </p>
      </div>
    </Flood>
  )
}
