import { profile } from '../data/profile'
import { GitHubIcon, XIcon } from './Icons'

export function TopBar() {
  return (
    <header className="topbar">
      <a className="topbar__brand" href="#top">
        <span className="topbar__sigil">&gt;_</span> sa2taka.com
      </a>
      <nav className="topbar__nav" aria-label="外部リンク">
        <a className="topbar__link" href="#works">
          works
        </a>
        <a
          className="topbar__icon"
          href={profile.x}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label="X (@t0p_l1ght)"
        >
          <XIcon />
        </a>
        <a
          className="topbar__icon"
          href={profile.github}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label="GitHub (sa2taka)"
        >
          <GitHubIcon />
        </a>
      </nav>
    </header>
  )
}
