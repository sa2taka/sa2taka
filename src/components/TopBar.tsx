import type { Ref } from 'react'
import { profile } from '../data/profile'
import styles from './TopBar.module.css'
import { GitHubIcon, XIcon } from './Icons'

export function TopBar({ eyesSlot }: { eyesSlot: Ref<HTMLSpanElement> }) {
  return (
    <header className={styles.topbar}>
      <a className={styles.brand} href="#top">
        <span className={styles.mark} aria-hidden="true">
          <span className={styles.sigil}>&gt;_</span>
          <span className={styles.eyesSlot} ref={eyesSlot} />
        </span>
        sa2taka.com
      </a>
      <nav className={styles.nav} aria-label="外部リンク">
        <a className={styles.link} href="#works">
          works
        </a>
        <a
          className={styles.icon}
          href={profile.x}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label={`X (@${profile.handles.x})`}
        >
          <XIcon />
        </a>
        <a
          className={styles.icon}
          href={profile.github}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label={`GitHub (${profile.handles.github})`}
        >
          <GitHubIcon />
        </a>
      </nav>
    </header>
  )
}
