import { profile } from '../data/profile'
import term from '../styles/terminal.module.css'
import styles from './Footer.module.css'
import { GitHubIcon, XIcon } from './Icons'

export function Footer({ active }: { active: boolean }) {
  const year = new Date().getFullYear()
  const promptClass = [styles.prompt, term.command, active && term.active].filter(Boolean).join(' ')

  return (
    <footer className={styles.footer} id="contact">
      <p className={promptClass}>
        <span className={term.promptUser}>
          {profile.handles.x}@{profile.handles.github}
        </span>
        <span className={term.promptPath}>~</span>
        <span className={term.promptSigil}>%</span>
        <span className={styles.cmd}>cat contact.txt</span>
        <span className={term.cursor} aria-hidden="true" />
      </p>

      <ul className={styles.links}>
        <li>
          <a href={profile.x} target="_blank" rel="me noopener noreferrer">
            <XIcon className={styles.icon} />
            @{profile.handles.x}
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="me noopener noreferrer">
            <GitHubIcon className={styles.icon} />
            {profile.handles.github}
          </a>
        </li>
        <li>
          <a href={profile.blog} target="_blank" rel="noopener noreferrer">
            blog
          </a>
        </li>
      </ul>

      <p className={styles.meta}>© {year} {profile.name}</p>
    </footer>
  )
}
