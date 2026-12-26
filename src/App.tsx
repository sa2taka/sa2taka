import { useRef } from 'react'
import styles from './App.module.css'
import { TopBar } from './components/TopBar'
import { TravellingEyes } from './components/TravellingEyes'
import { Hero } from './components/Hero'
import { Works } from './components/Works'
import { Footer } from './components/Footer'
import { useActiveSection } from './hooks/useActiveSection'
import { useBooting } from './hooks/useBooting'

const SECTION_IDS = ['top', 'works', 'contact']

export function App() {
  const active = useActiveSection(SECTION_IDS)
  const booting = useBooting()
  const portrait = useRef<SVGSVGElement>(null)
  const slot = useRef<HTMLSpanElement>(null)

  return (
    <div className={styles.page}>
      <TopBar eyesSlot={slot} />
      <TravellingEyes portrait={portrait} slot={slot} booting={booting} />
      <main className={styles.main}>
        <Hero active={active === 'top'} booting={booting} portrait={portrait} />
        <div className={booting ? styles.waiting : styles.ready}>
          <Works active={active === 'works'} />
        </div>
      </main>
      <Footer active={active === 'contact'} />
    </div>
  )
}
