import { EYES, EYES_BOX, PORTRAIT_VIEW_BOX } from '../geometry'
import { HOOD_ATS, OUTLINE } from './portraitPaths'

const BROW_Y = 5.5

/** The icon as line art. src/client/eyes.ts takes the `data-eyes` group out and moves it. */
export function Portrait() {
  const { x, y, width, height } = PORTRAIT_VIEW_BOX

  return (
    <svg
      className="portrait"
      viewBox={`${x} ${y} ${width} ${height}`}
      role="img"
      aria-label="sa2taka のアイコン"
      data-portrait
    >
      <path className="portrait-outline" d={OUTLINE} />
      {HOOD_ATS.map(([cx, cy]) => (
        <text
          className="portrait-at"
          key={`${cx} ${cy}`}
          transform={`translate(${cx} ${cy + 3.4}) scale(1.2 1)`}
        >
          @
        </text>
      ))}
      <g transform={`translate(${EYES_BOX.x} ${EYES_BOX.y})`}>
        <g className="eyes" data-eyes>
          {EYES.map(({ cx, cy, browX }) => (
            <g key={cx}>
              <path
                d={`M${browX - 7} ${BROW_Y}q2.4 -2.8 7 -2.8t7 2.8M${cx - 9.2} ${cy - 7.4}q-5.4 7.4 0 14.8M${cx + 9.2} ${cy - 7.4}q5.4 7.4 0 14.8`}
              />
              <g data-pupil>
                <circle cx={cx} cy={cy} r={7} />
              </g>
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}
