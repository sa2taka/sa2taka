import { useState } from 'react'
import { profile } from '../data/profile'
import styles from './Avatar.module.css'

export function Avatar() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${styles.avatar} ${styles.fallback}`} aria-hidden="true">
        <span>&gt;_</span>
      </div>
    )
  }

  return (
    <img
      className={styles.avatar}
      src="/avatar.png"
      alt={`${profile.name}（@${profile.handles.x}）のアイコン`}
      width={72}
      height={72}
      loading="eager"
      onError={() => setFailed(true)}
    />
  )
}
