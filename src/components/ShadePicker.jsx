import { heap, shadeKeys, shades } from '../data/catalogue.js'
import useInView from '../lib/useInView.js'

// Seven heaps of gulal. `render` decides whether each one is a link or a button.
export default function ShadePicker({ render }) {
  const [ref, seen] = useInView(0.3)
  return (
    <ul className="heaps" ref={ref} data-in={seen}>
      {shadeKeys.map((key, i) => (
        <li key={key} style={{ '--n': i }}>
          {render(
            key,
            <>
              <img src={heap(key)} width="560" height="350" alt="" />
              <span>{shades[key].name}</span>
            </>,
          )}
        </li>
      ))}
    </ul>
  )
}
