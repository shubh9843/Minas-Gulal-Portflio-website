import { Link } from 'react-router-dom'
import { heap } from '../data/catalogue.js'
import { company } from '../data/company.js'
import Flood from '../components/Flood.jsx'
import PageGate from '../components/PageGate.jsx'
import { StorySkeleton } from '../components/Skeletons.jsx'
import SplatText from '../components/SplatText.jsx'

export default function About() {
  return (
    <PageGate
      id="about"
      title="About"
      description="Learn about National Dyestuff and Chemical (VSR Group), makers of Minas eco-friendly herbal and Holi gulal since 1989."
      hindi
      images={[heap('green'), heap('pink')]}
      skeleton={<StorySkeleton />}
    >
      <Flood shade="yellow" className="about-top">
        <div className="wrap page-top about">
          <h1 className="display display-xl">
            Making colour since <span className="year">{company.since}</span>
          </h1>
          <div className="about-text">
            <p className="lede">
              {company.founder} established {company.legal}, part of the {company.group}, in {company.since}. With more
              than 30 years in the field, we have become one of the leading manufacturers and traders of herbal gulal,
              Holi gulal, Holi colours, water colours, industrial paints and chemicals.
            </p>
            <p>
              Our advanced facility and machinery let us create a wide variety of colours, tailored to what each customer
              needs. Minas gulal comes in a range of vibrant shades and is known for its quality. It is eco-friendly,
              herbal and non-toxic, and specially formulated so there are no side effects on the skin.
            </p>
            <p>
              Today we keep growing through the persistent efforts and guidance of Mr Vishnu Dayal Agrawal. His vision
              pushes us to keep improving, so that what we make is both safe to use and of the highest quality.
            </p>
          </div>
          <p className="about-word" lang="hi" aria-hidden="true">
            रंग
          </p>
          <div className="about-heaps" aria-hidden="true">
            {['green', 'pink', 'violet'].map((s) => (
              <img key={s} src={heap(s)} alt="" />
            ))}
          </div>
        </div>
      </Flood>

      <section aria-labelledby="makes">
        <div className="wrap">
          <SplatText id="makes" className="display makes-title" text="What we make" />
        </div>
        <ul className="makes">
          {company.makes.map((m) => (
            <li key={m.name} data-dip={m.shade} style={{ '--bg': `var(--${m.shade})`, '--on': `var(--${m.shade}-on)` }}>
              <span>{m.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section about-end">
        <SplatText className="display" text="Stocking up for Holi?" />
        <Link className="button" to="/contact">
          Talk to us
        </Link>
      </section>
    </PageGate>
  )
}
