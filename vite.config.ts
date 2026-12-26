import { createServer, defineConfig, type Plugin, type ViteDevServer } from 'vite'

/** Puts the page rendered from src/page.tsx into index.html, in dev and in the build. */
function prerender(): Plugin {
  const load = async (server: ViteDevServer) => {
    const { renderPage } = await server.ssrLoadModule('/src/page.tsx')
    return renderPage() as string
  }

  return {
    name: 'prerender',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { server }) {
        if (server) return html.replace('<!--page-->', await load(server))

        const temporary = await createServer({
          configFile: false,
          appType: 'custom',
          server: { middlewareMode: true, ws: false },
        })
        try {
          return html.replace('<!--page-->', await load(temporary))
        } finally {
          await temporary.close()
        }
      },
    },
    // The components never reach the browser, so there is nothing to swap in place.
    hotUpdate({ file }) {
      if (/\.tsx$|\/data\//.test(file)) this.environment.hot.send({ type: 'full-reload' })
    },
  }
}

/** Moves the script and the styles into index.html, so that the page is a single request. */
function inlineAssets(): Plugin {
  return {
    name: 'inline-assets',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      if (page?.type !== 'asset') return
      let html = String(page.source)

      for (const [fileName, file] of Object.entries(bundle)) {
        if (file.type === 'chunk') {
          const script = `<script type="module">${file.code.trim()}</script>`
          html = html.replace(new RegExp(`\\s*<script[^>]*${fileName}[^>]*></script>`), '')
          html = html.replace('</body>', () => `${script}</body>`)
        } else if (fileName.endsWith('.css')) {
          const style = `<style>${String(file.source).trim()}</style>`
          html = html.replace(new RegExp(`<link[^>]*${fileName}[^>]*>`), () => style)
        } else {
          continue
        }
        delete bundle[fileName]
      }
      page.source = html
    },
  }
}

export default defineConfig({
  plugins: [prerender(), inlineAssets()],
  build: {
    // The font goes into the styles, and with them into the page.
    assetsInlineLimit: 8192,
    modulePreload: { polyfill: false },
  },
})
