import { useState } from 'react'

export function Avatar() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="avatar avatar--fallback" aria-hidden="true">
        <span>&gt;_</span>
      </div>
    )
  }

  return (
    <img
      className="avatar"
      src="/avatar.png"
      alt="とっぷら（@t0p_l1ght）のアイコン"
      width={72}
      height={72}
      loading="eager"
      onError={() => setFailed(true)}
    />
  )
}
