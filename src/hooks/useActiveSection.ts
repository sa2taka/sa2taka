import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently at the viewport center while scrolling.
 * Returns the id of the active section so its command line can be highlighted.
 */
export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    const update = () => {
      const centerLine = window.scrollY + window.innerHeight * 0.5
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4

      let current = elements[0].id
      if (atBottom) {
        current = elements[elements.length - 1].id
      } else {
        for (const element of elements) {
          const top = element.getBoundingClientRect().top + window.scrollY
          if (top <= centerLine) current = element.id
        }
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
