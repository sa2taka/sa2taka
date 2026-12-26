import type { Ref } from 'react'
import styles from './Eyes.module.css'

/*
 * The eyes of the sa2taka icon, traced from the original ASCII art: 1 unit = 1px
 * of the 258px icon. The left brow sits closer to the nose than the right one
 * does. That offset is what gives the face its expression, so keep it.
 */
export const EYES_VIEW_BOX_WIDTH = 66
const EYES_VIEW_BOX_HEIGHT = 36
const BROW_Y = 5.5

export const EYES = [
  { cx: 14.5, cy: 25, browX: 21 },
  { cx: 51.5, cy: 25, browX: 53 },
] as const

type EyesProps = {
  className?: string
  /** Receives the <svg>, so that a caller can move the `[data-pupil]` elements. */
  ref?: Ref<SVGSVGElement>
}

export function Eyes({ className, ref }: EyesProps) {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox={`0 0 ${EYES_VIEW_BOX_WIDTH} ${EYES_VIEW_BOX_HEIGHT}`}
      aria-hidden="true"
    >
      {EYES.map(({ cx, cy, browX }) => (
        <g key={cx}>
          <path className={styles.stroke} d={`M${browX - 7} ${BROW_Y}q2.4 -2.8 7 -2.8t7 2.8`} />
          <path
            className={styles.stroke}
            d={`M${cx - 9.2} ${cy - 7.4}q-5.4 7.4 0 14.8M${cx + 9.2} ${cy - 7.4}q5.4 7.4 0 14.8`}
          />
          <g data-pupil>
            <circle
              className={styles.pupil}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
              cx={cx}
              cy={cy}
              r={7}
            />
          </g>
        </g>
      ))}
    </svg>
  )
}
