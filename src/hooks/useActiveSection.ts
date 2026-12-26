import { useEffect, useState } from 'react'

/**
 * Tracks which section is being read while scrolling.
 * Returns the id of the active section so its command line can be highlighted.
 *
 * The reading line moves from the top of the viewport to the bottom as the page
 * scrolls. That way the first section is active at the top and the last one at
 * the bottom, even when the viewport is tall enough to show several at once.
 */
export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0
      const readingLine = window.innerHeight * progress

      let current = elements[0].id
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= readingLine) current = element.id
      }

      setActiveId((previous) => (previous === current ? previous : current))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return activeId
}
