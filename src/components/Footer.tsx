import { profile } from '../data/profile'
import { GitHubIcon, XIcon } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p className="footer__prompt">
        <span className="prompt-user">t0p_l1ght@sa2taka</span>
        <span className="prompt-path">~</span>
        <span className="prompt-sigil">%</span>
        <span className="footer__cmd">cat contact.txt</span>
      </p>

      <ul className="footer__links">
        <li>
          <a href={profile.x} target="_blank" rel="me noopener noreferrer">
            <XIcon className="footer__icon" />
            @t0p_l1ght
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="me noopener noreferrer">
            <GitHubIcon className="footer__icon" />
            sa2taka
          </a>
        </li>
        <li>
          <a href={profile.blog} target="_blank" rel="noopener noreferrer">
            blog
          </a>
        </li>
      </ul>

      <p className="footer__meta">
        © {year} とっぷら
        <span className="cursor" aria-hidden="true" />
      </p>
    </footer>
  )
}
