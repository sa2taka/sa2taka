import { useEffect, type RefObject } from 'react'
import { EYES_VIEW_BOX } from '../components/Eyes'
import { PORTRAIT_EYES, PORTRAIT_VIEW_BOX } from '../components/Portrait'
import { prefersReducedMotion } from '../lib/prefersReducedMotion'

type DockRefs = {
  /** The sticky line that carries the eyes. */
  track: RefObject<HTMLElement | null>
  eyes: RefObject<SVGSVGElement | null>
  /** Where the eyes start. */
  portrait: RefObject<SVGSVGElement | null>
  /** Where the eyes end up. */
  slot: RefObject<HTMLElement | null>
}

/** How much scrolling the eyes take to slide along the top bar. */
const SLIDE_DISTANCE = 220
/** Free space the eyes need next to the site name to enter the bar right above the portrait. */
const CLEARANCE = 24

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount

/**
 * Moves the eyes from the portrait to the top bar while the page scrolls: up into
 * the bar, shrinking, and then along it to the slot. Where the site name is in the
 * way, as on a phone, they drift towards the slot while going up instead.
 *
 * Both parts, 0 to 1, are published for the CSS that goes along: `--eyes-left` is
 * how far they have left the portrait and `--eyes-docked` how close the slot is.
 */
export function useDock({ track, eyes, portrait, slot }: DockRefs) {
  // Not a layout effect: the portrait comes later in the tree, so its ref is not set yet then.
  useEffect(() => {
    const [line, svg, face, target] = [track.current, eyes.current, portrait.current, slot.current]
    const bar = target?.closest('header')
    const brand = target?.closest('a')
    if (!line || !svg || !face || !target || !bar || !brand) return

    const reducedMotion = prefersReducedMotion()
    const root = document.documentElement
    let start = { x: 0, y: 0, width: 1 }
    let end = { x: 0, y: 0, width: 1 }
    let slides = false

    const place = () => {
      const distance = start.y - end.y
      const rise = clamp(window.scrollY / distance)
      const slide = slides ? clamp((window.scrollY - distance) / SLIDE_DISTANCE) : rise
      // Without motion they are either in the portrait or in the slot.
      const left = reducedMotion ? Math.floor(rise) : rise
      const docked = reducedMotion ? left : slide

      const width = mix(start.width, end.width, left)
      const above = start.x + (start.width - width) / 2
      const x = mix(above, end.x, docked * docked * (3 - 2 * docked))
      svg.style.transform = `translateX(${x}px) scale(${width / start.width})`
      root.style.setProperty('--eyes-left', left.toFixed(3))
      root.style.setProperty('--eyes-docked', docked.toFixed(3))
    }

    const measure = () => {
      const faceBox = face.getBoundingClientRect()
      const unit = faceBox.width / PORTRAIT_VIEW_BOX.width
      start = {
        x: faceBox.left + (PORTRAIT_EYES.x - PORTRAIT_VIEW_BOX.x) * unit,
        y: faceBox.top + window.scrollY + (PORTRAIT_EYES.y - PORTRAIT_VIEW_BOX.y) * unit,
        width: EYES_VIEW_BOX.width * unit,
      }
      const slotBox = target.getBoundingClientRect()
      const barBox = bar.getBoundingClientRect()
      const height = (slotBox.width / EYES_VIEW_BOX.width) * EYES_VIEW_BOX.height
      end = {
        x: slotBox.left,
        y: slotBox.top - barBox.top + (slotBox.height - height) / 2,
        width: slotBox.width,
      }
      slides = start.x > brand.getBoundingClientRect().right + CLEARANCE
      // The line follows the bar in the document, so its margins count from there.
      const offset = start.y - bar.offsetHeight
      line.style.marginTop = `${offset}px`
      line.style.marginBottom = `${-offset}px`
      line.style.top = `${end.y}px`
      svg.style.width = `${start.width}px`
      place()
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    observer.observe(face)
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', place)
      window.removeEventListener('resize', measure)
      root.style.removeProperty('--eyes-left')
      root.style.removeProperty('--eyes-docked')
    }
  }, [track, eyes, portrait, slot])
}
