import { useEffect, useState } from 'react'

type TypewriterState = {
  output: string
  done: boolean
}

export function useTypewriter(text: string, speedMs: number, enabled: boolean): TypewriterState {
  const [output, setOutput] = useState(enabled ? '' : text)
  const [done, setDone] = useState(!enabled)

  useEffect(() => {
    if (!enabled) {
      setOutput(text)
      setDone(true)
      return
    }

    setOutput('')
    setDone(false)

    let typed = 0
    const intervalId = window.setInterval(() => {
      typed += 1
      setOutput(text.slice(0, typed))
      if (typed >= text.length) {
        window.clearInterval(intervalId)
        setDone(true)
      }
    }, speedMs)

    return () => window.clearInterval(intervalId)
  }, [text, speedMs, enabled])

  return { output, done }
}
