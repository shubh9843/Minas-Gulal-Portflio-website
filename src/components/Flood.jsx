// A full-width section soaked in one shade. `edge` breaks its top into powder
// that spills over the section above.
export default function Flood({ shade, edge = false, as: Tag = 'section', className = '', children, ...rest }) {
  return (
    <Tag
      className={`flood ${edge ? 'flood-edge' : ''} ${className}`}
      style={{ '--bg': `var(--${shade})`, '--on': `var(--${shade}-on)` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
