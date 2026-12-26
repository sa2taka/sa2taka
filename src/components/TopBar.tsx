import { profile } from '../data/profile'
import { GitHubIcon, XIcon } from './Icons'

export function TopBar() {
  return (
    <header className="topbar">
      <a className="brand" href="#top" data-brand>
        <span className="brand-sigil" aria-hidden="true">
          &gt;_
        </span>
        <span className="brand-name">sa2taka.com</span>
        <span className="brand-eyes" data-eyes-slot />
      </a>
      <nav className="nav" aria-label="メニュー">
        <a href="#tools">ツール</a>
        <a href={profile.x} rel="me" aria-label={`X（@${profile.handles.x}）`}>
          <XIcon />
        </a>
        <a href={profile.github} rel="me" aria-label={`GitHub（${profile.handles.github}）`}>
          <GitHubIcon />
        </a>
      </nav>
    </header>
  )
}
