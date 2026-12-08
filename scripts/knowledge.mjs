// Writes dist/knowledge.json: the text of every prerendered page and blog post, split into short
// sections, for the "Ask Vikku" site assistant (supabase/functions/site-assistant). Runs after the
// prerender, so a page edit reaches the assistant on the next deploy with nothing else to update.
import { readFile, writeFile } from 'node:fs/promises'
import { POSTS } from '../src/data/blog/index.js'

const SITE = 'https://www.vikku.in'
const MAX = 1600 // characters per section; long sections are split on paragraph breaks
const SKIP = /^(More case studies|Related reading)$/i // repeated on many pages, adds noise

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…', rarr: '→' }
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENTITIES[e] ?? m)
const clean = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim()

// Splits text into sections at headings ("\n## Title\n"), then splits long sections on blank lines.
function sections(url, page, text) {
  const out = []
  const parts = ('\n' + text).split(/\n## /)
  parts.forEach((part, i) => {
    const [first, ...rest] = part.split('\n')
    const heading = i === 0 ? '' : first.trim()
    const body = (i === 0 ? part : rest.join('\n')).trim()
    if (!body || SKIP.test(heading)) return
    let chunk = ''
    for (const para of body.split(/\n\n+/)) {
      if (chunk && chunk.length + para.length > MAX) { out.push({ url, page, heading, text: chunk.trim() }); chunk = '' }
      chunk += para.slice(0, MAX * 2) + '\n\n'
    }
    if (chunk.trim()) out.push({ url, page, heading, text: chunk.trim() })
  })
  return out
}

function fromHtml(html) {
  const title = decode(html.match(/<title>([^<]*)/)?.[1] || '').split(' | ')[0].split(' · ')[0]
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '')
  // Pages without <main> (policies, tools): the body minus site header, menus and footer.
  let main = html.match(/<main[\s\S]*?<\/main>/)?.[0]
    || (html.match(/<body[\s\S]*<\/body>/)?.[0] || '').replace(/<(header|nav|footer)\b[\s\S]*?<\/\1>/gi, '')
  main = main
    .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, '')
    .replace(/<div[^>]*aria-label="Cookie consent"[\s\S]*?Terms of Service<\/a>/gi, '') // cookie banner
    .replace(/<nav[^>]*aria-label="Breadcrumb"[\s\S]*?<\/nav>/gi, '')
    .replace(/<h[12][^>]*>/gi, '\n## ').replace(/<\/h[12]>/gi, '\n')
    .replace(/<h[3-6][^>]*>/gi, '\n\n').replace(/<\/h[3-6]>/gi, ': ')
    .replace(/<(li)[^>]*>/gi, '\n- ').replace(/<\/(p|div|section|li|ul|ol|summary|details|figure|tr)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
  return { title, desc, text: clean(main) }
}

const xml = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
const items = []
for (const route of routes) {
  const file = new URL(`../dist${route === '/' ? '' : route}/index.html`, import.meta.url)
  const html = await readFile(file, 'utf8').catch(() => null)
  if (!html) continue // not prerendered (app-only routes)
  const { title, desc, text } = fromHtml(html)
  items.push(...sections(SITE + route, title, (desc ? desc + '\n\n' : '') + text))
}
for (const p of POSTS) {
  const text = [p.summary, p.takeaways?.length ? 'Key takeaways:\n' + p.takeaways.map(t => '- ' + t).join('\n') : '', p.body.replace(/\*\*/g, '')].filter(Boolean).join('\n\n')
  items.push(...sections(`${SITE}/blog/${p.slug}`, `Blog: ${p.title}`, text))
}

// The llms.txt summary (written just before this) lists every service, product, tool and guide. The
// assistant always sees it, so broad questions and questions in Telugu or Hindi still find the right page.
const overview = await readFile(new URL('../dist/llms.txt', import.meta.url), 'utf8')
await writeFile(new URL('../dist/knowledge.json', import.meta.url), JSON.stringify({ built: new Date().toISOString(), overview, items }))
console.log(`knowledge.json: ${items.length} sections from ${new Set(items.map(i => i.url)).size} pages`)
