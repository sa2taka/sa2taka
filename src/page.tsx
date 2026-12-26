import { renderToStaticMarkup } from 'react-dom/server'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LinkList } from './components/LinkList'
import { TopBar } from './components/TopBar'
import { blog, tools } from './data/links'

/** The body of index.html. Runs at build time only: no React reaches the browser. */
export function renderPage(): string {
  return renderToStaticMarkup(
    <>
      <TopBar />
      <main>
        <Hero />
        <LinkList id="blog" title="ブログ" links={[blog]} />
        <LinkList id="tools" title="ツール" links={tools} />
      </main>
      <Footer />
    </>,
  )
}
