import type { ReactNode } from 'react'
import { profile } from '../data/profile'
import term from '../styles/terminal.module.css'
import styles from './Hero.module.css'
import { Avatar } from './Avatar'
import { XIcon } from './Icons'

const codeLines: ReactNode[] = [
  <>
    <span className={styles.tokKey}>const</span> <span className={styles.tokFn}>me</span> = {'{'}
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>name</span>: <span className={styles.tokStr}>"とっぷら"</span>,
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>aliases</span>: [<span className={styles.tokStr}>"t0p_l1ght"</span>,{' '}
    <span className={styles.tokStr}>"sa2taka"</span>],
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>role</span>: <span className={styles.tokStr}>"Software Engineer"</span>,
  </>,
  <>
    {'  '}
    <span className={styles.tokProp}>mainLanguage</span>: <span className={styles.tokStr}>"TypeScript"</span>,
  </>,
  <>{'}'}</>,
]

export function Hero({ active }: { active: boolean }) {
  const promptClass = [styles.prompt, term.command, active && term.active].filter(Boolean).join(' ')

  return (
    <section className={styles.hero} id="top">
      <div className={styles.head}>
        <Avatar />
        <p className={promptClass}>
          <span className={term.promptUser}>t0p_l1ght@sa2taka</span>
          <span className={term.promptPath}>~</span>
          <span className={term.promptSigil}>%</span>
          <span className={styles.cmd}>whoami</span>
          <span className={term.cursor} aria-hidden="true" />
        </p>
      </div>

      <pre className={styles.code} aria-label="プロフィール">
        <code>
          {codeLines.map((line, index) => (
            <span className={styles.codeLine} key={index}>
              {line}
            </span>
          ))}
        </code>
      </pre>

      <p className={styles.tagline}>{profile.tagline}</p>

      <div className={styles.cta}>
        <a
          className={`${styles.btn} ${styles.btnPrimary}`}
          href={profile.x}
          target="_blank"
          rel="me noopener noreferrer"
        >
          <XIcon className={styles.btnIcon} />
          @t0p_l1ght をフォロー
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
