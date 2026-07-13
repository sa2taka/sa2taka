import { TopBar } from './components/TopBar'
import { Hero } from './components/Hero'
import { Works } from './components/Works'
import { Footer } from './components/Footer'

export function App() {
  return (
    <div className="page">
      <TopBar />
      <main>
        <Hero />
        <Works />
      </main>
      <Footer />
    </div>
  )
}
