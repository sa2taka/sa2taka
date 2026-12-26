import { useEffect, useRef, type RefObject } from 'react'
import { EYES, EYES_VIEW_BOX_WIDTH } from '../components/Eyes'
import { prefersReducedMotion } from '../lib/prefersReducedMotion'

type Point = { x: number; y: number }

/** How far a pupil can travel before it touches the outline, in viewBox units. */
const REACH: Point = { x: 3.4, y: 2.6 }
/** Distance from the eye, in viewBox units, at which the pupil is fully turned. */
const FULL_TURN = 16
/** Time constant of the easing: smaller follows more tightly. */
const EASE_MS = 90
/** A finger leaves no cursor behind, so look ahead again after a while. */
const TOUCH_HOLD_MS = 1500

const AHEAD: Point = { x: 0, y: 0 }

/** What the eyes do during the opening: look left, right, then ahead. */
const INTRO_GLANCES = [
  { at: 800, look: { x: -REACH.x, y: 0 } },
  { at: 1200, look: { x: REACH.x, y: 0 } },
  { at: 1600, look: AHEAD },
]

/**
 * Turns the `[data-pupil]` elements of an <Eyes> towards the pointer. Moves the
 * DOM nodes directly, since re-rendering on every pointer move would be wasteful.
 */
export function useGaze(ref: RefObject<SVGSVGElement | null>, intro: boolean) {
  // Outlives the switch from the opening to following, so the pupils do not jump.
  const position = useRef<Point[]>(EYES.map(() => ({ ...AHEAD })))

  useEffect(() => {
    const svg = ref.current
    if (!svg || prefersReducedMotion()) return

    const pupils = [...svg.querySelectorAll<SVGGElement>('[data-pupil]')]
    const current = position.current
    let targets: Point[] = pupils.map(() => AHEAD)
    let frame = 0
    let lastTime = 0
    const timers: number[] = []

    const step = (time: number) => {
      const ease = 1 - Math.exp(-(time - lastTime) / EASE_MS)
      lastTime = time
      let moving = false
      pupils.forEach((pupil, index) => {
        const from = current[index]
        const to = targets[index]
        from.x += (to.x - from.x) * ease
        from.y += (to.y - from.y) * ease
        pupil.setAttribute('transform', `translate(${from.x.toFixed(3)} ${from.y.toFixed(3)})`)
        if (Math.hypot(to.x - from.x, to.y - from.y) > 0.01) moving = true
      })
      frame = moving ? requestAnimationFrame(step) : 0
    }

    const turn = (next: Point[]) => {
      targets = next
      if (frame !== 0) return
      lastTime = performance.now()
      frame = requestAnimationFrame(step)
    }
    const lookAhead = () => turn(pupils.map(() => AHEAD))
    // Lifting a finger also counts as leaving; TOUCH_HOLD_MS handles that case.
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') lookAhead()
    }

    const lookAt = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect()
      const scale = box.width / EYES_VIEW_BOX_WIDTH
      turn(
        EYES.map(({ cx, cy }) => {
          const dx = (event.clientX - box.left) / scale - cx
          const dy = (event.clientY - box.top) / scale - cy
          const distance = Math.hypot(dx, dy)
          const amount = Math.min(distance / FULL_TURN, 1) / (distance || 1)
          return { x: dx * amount * REACH.x, y: dy * amount * REACH.y }
        }),
      )

      timers.splice(0).forEach((timer) => window.clearTimeout(timer))
      if (event.pointerType !== 'mouse') timers.push(window.setTimeout(lookAhead, TOUCH_HOLD_MS))
    }

    if (intro) {
      for (const { at, look } of INTRO_GLANCES) {
        timers.push(window.setTimeout(() => turn(pupils.map(() => look)), at))
      }
    } else {
      lookAhead()
      window.addEventListener('pointermove', lookAt, { passive: true })
      window.addEventListener('pointerdown', lookAt, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
    }

    return () => {
      cancelAnimationFrame(frame)
      timers.forEach((timer) => window.clearTimeout(timer))
      window.removeEventListener('pointermove', lookAt)
      window.removeEventListener('pointerdown', lookAt)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, intro])
}
