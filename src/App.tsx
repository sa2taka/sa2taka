import styles from './App.module.css'
import { EyesBackdrop } from './components/EyesBackdrop'
import { TopBar } from './components/TopBar'
import { Hero } from './components/Hero'
import { Works } from './components/Works'
import { Footer } from './components/Footer'
import { useActiveSection } from './hooks/useActiveSection'
import { useIntro } from './hooks/useIntro'

const SECTION_IDS = ['top', 'works', 'contact']

export function App() {
  const active = useActiveSection(SECTION_IDS)
  const intro = useIntro()

  return (
    <>
      <EyesBackdrop intro={intro} />
      <div className={`${styles.page} ${intro ? styles.waiting : ''}`}>
        <TopBar />
        <main className={styles.main}>
          <Hero active={active === 'top'} />
          <Works active={active === 'works'} />
        </main>
        <Footer active={active === 'contact'} />
      </div>
    </>
  )
}
