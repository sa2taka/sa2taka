import type { Ref } from 'react'
import styles from './Portrait.module.css'
import { HOOD_ATS, OUTLINE } from './portraitPaths'

/** The drawn part of the icon, in icon px. */
export const PORTRAIT_VIEW_BOX = { x: 38, y: 18, width: 208, height: 240 }
/** Where the <Eyes> view box starts on the portrait, in icon px. */
export const PORTRAIT_EYES = { x: 76.5, y: 130 }

/** The icon as line art, with empty sockets: <TravellingEyes> puts the eyes in. */
export function Portrait({ ref }: { ref: Ref<SVGSVGElement> }) {
  const { x, y, width, height } = PORTRAIT_VIEW_BOX

  return (
    <svg
      ref={ref}
      className={styles.portrait}
      viewBox={`${x} ${y} ${width} ${height}`}
      role="img"
      aria-label="sa2taka のアイコン"
    >
      <path className={styles.outline} d={OUTLINE} />
      {HOOD_ATS.map(([cx, cy]) => (
        <text
          className={styles.at}
          key={`${cx} ${cy}`}
          transform={`translate(${cx} ${cy + 3.4}) scale(1.2 1)`}
        >
          @
        </text>
      ))}
    </svg>
  )
}
