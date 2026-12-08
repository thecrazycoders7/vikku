import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { preview } from 'vite'
import puppeteer from 'puppeteer'

const ASSET_RE = /\/assets\/[^"']+\.(?:js|css)/g

async function getRoutes() {
  const xml = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
}

async function main() {
  const routes = await getRoutes()

  const originalIndexHtml = await readFile('dist/index.html', 'utf8')
  const expectedAssets = new Set(originalIndexHtml.match(ASSET_RE) ?? [])

  // Keep the empty shell as app.html for the SPA fallback. index.html gets
  // overwritten with the prerendered homepage below, but non-prerendered
  // routes (dashboard, /pm/*) rewrite to app.html so they don't flash the
  // homepage before React mounts.
  await writeFile('dist/app.html', originalIndexHtml)

  const server = await preview({ preview: { port: 4173, strictPort: true } })
  const base = server.resolvedUrls.local[0]

  // Locally use puppeteer's bundled Chromium; on Vercel its build image lacks
  // the shared libs Chromium needs, so use @sparticuz/chromium's self-contained one.
  let launchOpts = { headless: 'new' }
  if (process.env.VERCEL) {
    const chromium = (await import('@sparticuz/chromium')).default
    launchOpts = {
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
    }
  }
  const browser = await puppeteer.launch(launchOpts)

  try {
    for (const route of routes) {
      const page = await browser.newPage()
      try {
        await page.goto(base + route.slice(1), { waitUntil: 'networkidle0' })
        await page.waitForSelector('html[data-seo-ready="true"]', { timeout: 10000 })
        // Vite injects <link rel="modulepreload"> tags for the page's lazy chunks with this preview
        // server's absolute URL (http://localhost:4173/assets/...). Make them site-relative, so on
        // vikku.in they preload instead of failing the CSP.
        let html = (await page.content()).replaceAll(base, '/')

        // Cal's loader injects <script src=embed.js> at runtime. Prerender
        // captures it, so on the client embed.js loads twice (baked tag + the
        // inline init loader) — which throws "cal-modal-box already defined"
        // and breaks the booking modal. Strip the injected tag; the inline
        // init in index.html loads embed.js exactly once on the client.
        html = html.replace(
          /<script\b[^>]*\bsrc="https:\/\/app\.cal\.com\/embed\/embed\.js"[^>]*><\/script>/gi,
          '',
        )

        const missing = [...expectedAssets].filter((asset) => !html.includes(asset))
        if (missing.length) {
          throw new Error(`Prerendered ${route} is missing expected asset(s): ${missing.join(', ')}`)
        }

        const outPath = route === '/'
          ? path.join('dist', 'index.html')
          : path.join('dist', route, 'index.html')
        await mkdir(path.dirname(outPath), { recursive: true })
        await writeFile(outPath, html)
        console.log(`prerendered ${route} -> ${outPath}`)
      } finally {
        await page.close()
      }
    }
  } finally {
    await browser.close()
    await new Promise((resolve, reject) => {
      server.httpServer.close((err) => (err ? reject(err) : resolve()))
    })
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
