import styles from './App.module.css'
import { TopBar } from './components/TopBar'
import { Hero } from './components/Hero'
import { Works } from './components/Works'
import { Footer } from './components/Footer'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = ['top', 'works', 'contact']

export function App() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <div className={styles.page}>
      <TopBar />
      <main className={styles.main}>
        <Hero active={active === 'top'} />
        <Works active={active === 'works'} />
      </main>
      <Footer active={active === 'contact'} />
    </div>
  )
}
