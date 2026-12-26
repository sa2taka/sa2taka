import { useRef, type RefObject } from 'react'
import { useDock } from '../hooks/useDock'
import { useGaze } from '../hooks/useGaze'
import { Eyes } from './Eyes'
import styles from './TravellingEyes.module.css'

type TravellingEyesProps = {
  portrait: RefObject<SVGSVGElement | null>
  slot: RefObject<HTMLSpanElement | null>
  booting: boolean
}

/** The one pair of eyes on the page: in the portrait at the top, in the top bar after scrolling. */
export function TravellingEyes({ portrait, slot, booting }: TravellingEyesProps) {
  const track = useRef<HTMLDivElement>(null)
  const eyes = useRef<SVGSVGElement>(null)
  useDock({ track, eyes, portrait, slot })
  useGaze(eyes, booting)

  return (
    <div className={styles.track} ref={track} aria-hidden="true">
      <Eyes className={`${styles.eyes} ${booting ? styles.booting : ''}`} ref={eyes} />
    </div>
  )
}
