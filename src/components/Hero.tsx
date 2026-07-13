import type { CSSProperties, ReactNode } from 'react'
import { profile } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useTypewriter } from '../hooks/useTypewriter'
import { Avatar } from './Avatar'
import { XIcon } from './Icons'

const codeLines: ReactNode[] = [
  <>
    <span className="tok-key">const</span> <span className="tok-fn">me</span> = {'{'}
  </>,
  <>
    {'  '}
    <span className="tok-prop">name</span>: {'  '}
    <span className="tok-str">"とっぷら"</span>,
  </>,
  <>
    {'  '}
    <span className="tok-prop">aka</span>: {'   '}[<span className="tok-str">"t0p_l1ght"</span>,{' '}
    <span className="tok-str">"sa2taka"</span>],
  </>,
  <>
    {'  '}
    <span className="tok-prop">role</span>: {'  '}
    <span className="tok-str">"Software Engineer"</span>,
  </>,
  <>
    {'  '}
    <span className="tok-prop">loves</span>: <span className="tok-str">"TypeScript"</span>,
  </>,
  <>{'}'}</>,
]

function riseStyle(index: number): CSSProperties {
  return { '--i': index } as CSSProperties
}

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const { output: command, done } = useTypewriter('whoami', 55, !reduced)

  return (
    <section className="hero" id="top">
      <div className={`hero__inner ${reduced ? '' : 'is-animated'}`}>
        <div className="hero__head">
          <Avatar />
          <p className="prompt">
            <span className="prompt-user">t0p_l1ght@sa2taka</span>
            <span className="prompt-path">~</span>
            <span className="prompt-sigil">%</span>
            <span className="prompt-cmd">{command}</span>
            <span className="cursor" aria-hidden="true" />
          </p>
        </div>

        {done && (
          <>
            <pre className="code" aria-label="プロフィール">
              <code>
                {codeLines.map((line, index) => (
                  <span className="code__line rise" style={riseStyle(index)} key={index}>
                    {line}
                  </span>
                ))}
              </code>
            </pre>

            <p className="hero__tagline rise" style={riseStyle(codeLines.length)}>
              {profile.tagline}
            </p>

            <div className="hero__cta rise" style={riseStyle(codeLines.length + 1)}>
              <a
                className="btn btn--primary"
                href={profile.x}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <XIcon className="btn__icon" />
                @t0p_l1ght をフォロー
              </a>
              <a
                className="btn btn--ghost"
                href={profile.blog}
                target="_blank"
                rel="noopener noreferrer"
              >
                ブログを読む <span aria-hidden="true">→</span>
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
