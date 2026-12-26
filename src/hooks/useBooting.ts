import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/prefersReducedMotion'

/** The end of the boot sequence, whose steps are timed in Hero.module.css. */
const BOOT_MS = 2700

const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchmove', 'scroll'] as const

/** True while `whoami` is typed and answered. Any click, key or scroll skips the rest. */
export function useBooting(): boolean {
  const [booting, setBooting] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    if (!booting) return

    const finish = () => setBooting(false)
    const timer = window.setTimeout(finish, BOOT_MS)
    for (const event of SKIP_EVENTS) window.addEventListener(event, finish, { passive: true })
    return () => {
      window.clearTimeout(timer)
      for (const event of SKIP_EVENTS) window.removeEventListener(event, finish)
    }
  }, [booting])

  return booting
}
