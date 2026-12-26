import { profile } from '../data/profile'
import { XIcon } from './Icons'
import { Portrait } from './Portrait'

export function Hero() {
  const { name, handles, bio, x } = profile

  return (
    <section className="terminal" id="top" aria-labelledby="name">
      <p className="prompt" aria-hidden="true">
        <span className="prompt-user">
          {handles.x}@{handles.github}
        </span>{' '}
        ~ % <span className="prompt-command">whoami</span>
        <span className="prompt-cursor" />
      </p>

      <Portrait />

      <div className="profile">
        <h1 id="name">{name}</h1>
        <p className="handles">
          {handles.github} / {handles.x}
        </p>
        <p>{bio}</p>
        <a className="follow" href={x} rel="me">
          <XIcon />@{handles.x} をフォロー
        </a>
      </div>
    </section>
  )
}
