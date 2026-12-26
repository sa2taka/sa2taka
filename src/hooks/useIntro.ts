import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/prefersReducedMotion'

/** Must match the `open` animation in EyesBackdrop.module.css. */
const INTRO_MS = 2200

const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const

/** True while the opening plays. Any click, key or scroll skips the rest of it. */
export function useIntro(): boolean {
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    if (!playing) return

    const finish = () => setPlaying(false)
    const timer = window.setTimeout(finish, INTRO_MS)
    for (const event of SKIP_EVENTS) window.addEventListener(event, finish, { passive: true })
    return () => {
      window.clearTimeout(timer)
      for (const event of SKIP_EVENTS) window.removeEventListener(event, finish)
    }
  }, [playing])

  return playing
}
