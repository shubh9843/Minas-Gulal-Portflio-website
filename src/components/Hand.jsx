import { reasons } from '../data/company.js'
import useInView from '../lib/useInView.js'
import Handprint from './Handprint.jsx'

const fingerShades = ['orange', 'pink', 'yellow', 'blue', 'green']

// The hand slaps the wall, then a reason pops up from each finger.
export default function Hand() {
  const [ref, seen] = useInView(0.35)
  return (
    <div className="hand" ref={ref} data-in={seen}>
      <Handprint className="hand-print" rough palm="#FFFFFF" fingers={fingerShades.map((s) => `var(--${s}-lit)`)} />
      <ul>
        {reasons.map((r, i) => (
          <li key={r} style={{ '--c': `var(--${fingerShades[i]}-lit)`, '--n': i }} data-dip={fingerShades[i]}>
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
