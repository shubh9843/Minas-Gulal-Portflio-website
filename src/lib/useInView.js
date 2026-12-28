import { useEffect, useRef, useState } from 'react'

// Turns true the first time the element scrolls into view, then stays true.
export default function useInView(threshold = 0.25) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          watch.disconnect()
        }
      },
      { threshold },
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [seen, threshold])
  return [ref, seen]
}
