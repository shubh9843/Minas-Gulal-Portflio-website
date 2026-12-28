// Every product, shade and claim here comes from the existing Minas website.
// Add a product by copying one entry; the pages pick it up automatically.

const base = import.meta.env.BASE_URL
export const pack = (name) => `${base}packs/${name}.webp`
export const heap = (shade) => `${base}powder/heap-${shade}.webp`

// `on` is the text colour that stays readable on top of the shade.
export const shades = {
  pink: { name: 'Pink', hex: '#E6007E', on: '#FFFFFF' },
  red: { name: 'Red', hex: '#D81E2C', on: '#FFFFFF' },
  orange: { name: 'Orange', hex: '#FF7A00', on: '#1F1460' },
  yellow: { name: 'Yellow', hex: '#FFD000', on: '#1F1460' },
  green: { name: 'Green', hex: '#0B7F34', on: '#FFFFFF' },
  blue: { name: 'Blue', hex: '#1DB4D0', on: '#1F1460' },
  violet: { name: 'Violet', hex: '#6A1B9A', on: '#FFFFFF' },
}
export const shadeKeys = Object.keys(shades)

export const features = [
  { title: 'Scented', text: 'Infused with a pleasant fragrance for a delightful celebration.' },
  { title: 'Soft and silky', text: 'Smooth finish, gentle on skin and easy to wash off.' },
  { title: 'Vibrant, safe colours', text: 'Safe for people of all ages. External use only.' },
  { title: 'Fresh in the pack', text: 'Retains freshness, prevents moisture and keeps the gulal fluffy.' },
  { title: 'Made to be gifted', text: 'Eye-catching packs, perfect for gifting or bulk festive use.' },
]

export const categories = [
  {
    slug: 'pouches',
    name: 'Pouches',
    size: '80 g',
    shade: 'pink',
    blurb: 'Scented 80 g pouches in five or six shades. One for every hand in the crowd.',
    cover: ['tappu-violet', 'romio-yellow', 'gold-orange'],
  },
  {
    slug: 'bulk-bags',
    name: 'Bulk bags',
    size: '5 kg and 10 kg',
    shade: 'yellow',
    blurb: 'Scented gulal by the bag, in 5 kg and 10 kg, for bulk festive use.',
    cover: ['maakhanchor-pink', 'no1-green', 'tappu-10kg'],
  },
  {
    slug: 'gift-packs',
    name: 'Gift packs',
    size: '5 or 10 × 100 g',
    shade: 'blue',
    blurb: 'Herbal gulal in sets of five or ten colours, 100 g each, packed to give away.',
    cover: ['gift-5', 'gift-10'],
  },
  {
    slug: 'herbal',
    name: 'Herbal gulal',
    size: '100 g and 300 g',
    shade: 'green',
    blurb: 'The herbal range: Red Apple in a 300 g pouch, plus both herbal gift packs.',
    cover: ['red-apple', 'gift-10'],
  },
]

const inShades = (prefix, keys, missing = []) =>
  keys.map((shade) => ({
    shade,
    label: shades[shade].name,
    image: missing.includes(shade) ? null : pack(`${prefix}-${shade}`),
  }))

export const products = [
  {
    slug: 'tappu-scented-gulal',
    name: 'Tappu Scented Gulal',
    short: 'Tappu Scented',
    size: '80 g each, 6 colours',
    categories: ['pouches'],
    options: inShades('tappu', ['pink', 'yellow', 'orange', 'blue', 'violet', 'red']).map((o) =>
      o.shade === 'blue' ? { ...o, label: 'Sky blue' } : o,
    ),
  },
  {
    slug: 'tappu-romio',
    name: 'Tappu Romio Scented Gulal',
    short: 'Tappu Romio',
    size: '80 g each, 6 colours',
    categories: ['pouches'],
    options: inShades('romio', ['blue', 'pink', 'yellow', 'orange', 'green', 'violet']),
  },
  {
    slug: 'minas-gold',
    name: 'Minas Gold Gulal',
    short: 'Minas Gold',
    size: '80 g each, 5 colours',
    categories: ['pouches'],
    // The red photo is missing from the old website. Add public/packs/gold-red.webp
    // and drop 'red' from the second list to show it.
    options: inShades('gold', ['orange', 'pink', 'yellow', 'green', 'red'], ['red']),
  },
  {
    slug: 'tappu-maakhanchor',
    name: 'Tappu Maakhanchor Scented Gulal',
    short: 'Tappu Maakhanchor',
    size: '5 kg bag, 6 colours',
    categories: ['bulk-bags'],
    options: inShades('maakhanchor', ['violet', 'pink', 'orange', 'yellow', 'green', 'blue']),
  },
  {
    slug: 'minas-no-1',
    name: 'Minas No.1 Scented Gulal',
    short: 'Minas No.1',
    size: '5 kg bag, 5 colours',
    categories: ['bulk-bags'],
    options: inShades('no1', ['green', 'orange', 'pink', 'red', 'yellow']),
  },
  {
    slug: 'tappu-bulk-bag',
    name: 'Tappu Scented Gulal, bulk bag',
    short: 'Tappu bulk bag',
    size: '5 kg or 10 kg bag, 6 colours',
    categories: ['bulk-bags'],
    optionKind: 'size',
    options: [
      { shade: 'orange', label: '5 kg', image: pack('tappu-5kg') },
      { shade: 'orange', label: '10 kg', image: pack('tappu-10kg') },
    ],
    // Printed on the 5 kg and 10 kg bags themselves.
    label:
      'Use for rangoli decoration only. Harmful if taken internally. Keep away from eyes, nose and mouth, and out of reach of children.',
  },
  {
    slug: 'herbal-gift-box',
    name: 'Minas Herbal Gulal Gift Box',
    short: 'Herbal Gift Box',
    size: 'Pack of 5, 100 g each',
    categories: ['gift-packs', 'herbal'],
    options: [{ shade: 'red', label: 'Pack of 5', image: pack('gift-5') }],
  },
  {
    slug: 'herbal-10-colours',
    name: 'Minas Herbal Gulal 10 Colours Gift Pack',
    short: '10 Colours Gift Pack',
    size: '10 colours, 100 g each',
    categories: ['gift-packs', 'herbal'],
    options: [{ shade: 'blue', label: 'Pack of 10', image: pack('gift-10') }],
    photos: [
      { src: pack('gift-10-front'), alt: 'The ten 100 g sachets from the front', w: 1100, h: 825 },
      { src: pack('gift-10-back'), alt: 'The ten 100 g sachets from the back', w: 1100, h: 923 },
    ],
  },
  {
    slug: 'red-apple',
    name: 'Minas Red Apple Scented Herbal Gulal',
    short: 'Red Apple',
    size: '300 g each',
    categories: ['herbal'],
    options: [{ shade: 'red', label: '300 g', image: pack('red-apple') }],
  },
]

export const productBySlug = (slug) => products.find((p) => p.slug === slug)
export const categoryBySlug = (slug) => categories.find((c) => c.slug === slug)
export const productsIn = (slug) => products.filter((p) => p.categories.includes(slug))

// Only products sold by shade count here; size options are not a colour choice.
export const packsInShade = (shade) =>
  products
    .filter((p) => p.optionKind !== 'size' && p.options.length > 1)
    .map((product) => ({ product, index: product.options.findIndex((o) => o.shade === shade) }))
    .filter((hit) => hit.index !== -1)
