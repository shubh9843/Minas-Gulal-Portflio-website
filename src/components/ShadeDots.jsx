import { dip } from '../lib/gulal.js'

// Small shade buttons. Hovering previews a shade, clicking keeps it.
export default function ShadeDots({ options, value, onChange, kind }) {
  if (options.length < 2) return null
  return (
    <div className="dots" role="group" aria-label={kind === 'size' ? 'Size' : 'Shade'}>
      {options.map((o, i) => (
        <button
          key={o.label}
          type="button"
          className={kind === 'size' ? 'dot-size' : 'dot'}
          style={{ '--c': `var(--${o.shade})` }}
          data-dip={o.shade}
          aria-pressed={i === value}
          aria-label={o.label}
          title={o.label}
          onPointerEnter={(e) => e.pointerType === 'mouse' && onChange(i)}
          onFocus={() => dip(o.shade)}
          onClick={() => onChange(i)}
        >
          {kind === 'size' ? o.label : null}
        </button>
      ))}
    </div>
  )
}
