import type { CSSProperties, ReactNode, Ref } from 'react'
import { profile } from '../data/profile'
import term from '../styles/terminal.module.css'
import styles from './Hero.module.css'
import { XIcon } from './Icons'
import { Portrait } from './Portrait'

const codeLines: ReactNode[] = [
  <>
    <span className={styles.tokKey}>const</span> <span className={styles.tokFn}>me</span> = {'{'}
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>name</span>: <span className={styles.tokStr}>"{profile.name}"</span>,
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>aliases</span>: [<span className={styles.tokStr}>"{profile.handles.x}"</span>
    , <span className={styles.tokStr}>"{profile.handles.github}"</span>],
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>role</span>: <span className={styles.tokStr}>"{profile.role}"</span>,
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>mainLanguage</span>: <span className={styles.tokStr}>"{profile.mainLanguage}"</span>,
  </>,
  <>{'}'}</>,
]

type HeroProps = {
  active: boolean
  booting: boolean
  portrait: Ref<SVGSVGElement>
}

export function Hero({ active, booting, portrait }: HeroProps) {
  const promptClass = [styles.prompt, term.command, active && term.active].filter(Boolean).join(' ')

  return (
    <section className={`${styles.hero} ${booting ? styles.booting : ''}`} id="top">
      <div className={styles.terminal}>
        <p className={promptClass}>
          <span className={term.promptUser}>
            {profile.handles.x}@{profile.handles.github}
          </span>
          <span className={term.promptPath}>~</span>
          <span className={term.promptSigil}>%</span>
          <span className={styles.cmd}>whoami</span>
          <span className={term.cursor} aria-hidden="true" />
        </p>

        <div className={styles.portrait}>
          <Portrait ref={portrait} />
        </div>

        <pre className={styles.code} aria-label="プロフィール">
          <code>
            {codeLines.map((line, index) => (
              <span
                className={styles.codeLine}
                key={index}
                style={{ '--line': index } as CSSProperties}
              >
                {line}
              </span>
            ))}
          </code>
        </pre>
      </div>

      <p className={styles.tagline}>{profile.tagline}</p>

      <div className={styles.cta}>
        <a
          className={`${styles.btn} ${styles.btnPrimary}`}
          href={profile.x}
          target="_blank"
          rel="me noopener noreferrer"
        >
          <XIcon className={styles.btnIcon} />
          @{profile.handles.x} をフォロー
        </a>
        <a
          className={`${styles.btn} ${styles.btnGhost}`}
          href={profile.blog}
          target="_blank"
          rel="noopener noreferrer"
        >
          ブログを読む <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
