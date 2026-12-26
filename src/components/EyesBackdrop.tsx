import { useRef } from 'react'
import { useGaze } from '../hooks/useGaze'
import { Eyes } from './Eyes'
import styles from './EyesBackdrop.module.css'

/** Plays the opening alone on screen, then stays behind the page and watches the pointer. */
export function EyesBackdrop({ intro }: { intro: boolean }) {
  const eyes = useRef<SVGSVGElement>(null)
  useGaze(eyes, intro)

  return (
    <div className={`${styles.backdrop} ${intro ? styles.intro : ''}`} aria-hidden="true">
      <Eyes className={styles.eyes} ref={eyes} />
    </div>
  )
}
