import { isValidElement, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SiteNav, { BookButton, WhatsAppButton } from './SiteNav'
import Footer from './Footer'
import Seo from './Seo'
import DemoRequest from './DemoRequest'
import { CASE_STUDIES } from '../data/company'
import '../pages/home3d.css'

// Product page in a SaaS-landing structure: hero with a big screenshot, module tabs, a module
// carousel, a problem-led banner, related reading, FAQ and a closing call to action.
// Every section is optional; pages pass only what is true for that product (no logos, ratings or
// numbers we can't back up).

// Desktop screenshots get a browser frame; phone screenshots (phone: true) a phone frame.
function Shot({ src, alt, eager, phone, w, h }) {
  return (
    <div className={phone ? 'pp-frame pp-phone' : 'pp-frame'}>
      {!phone && <div className="pp-frame-bar" aria-hidden="true"><i /><i /><i /></div>}
      <img src={src} alt={alt} width={w || (phone ? 520 : 1200)} height={h || (phone ? 1167 : 750)} loading={eager ? 'eager' : 'lazy'} />
    </div>
  )
}

// A story section from plain data (title, lead, paragraphs, cards, steps, note), or any element as is.
function Story({ s }) {
  if (isValidElement(s)) return s
  return (
    <section className="svc-section" id={s.id}>
      <h2>{s.title}</h2>
      {s.lead && <p className="lead">{s.lead}</p>}
      {s.paras?.map(p => <p className="lead pp-para" key={p}>{p}</p>)}
      {s.cards && (
        <ul className="cards">
          {s.cards.map((c, i) => <li key={c.title} className={s.cards.length % 2 && i === s.cards.length - 1 ? 'full' : ''}><strong>{c.title}</strong><span>{c.desc}</span></li>)}
        </ul>
      )}
      {s.steps && <ol className="pp-flow">{s.steps.map(x => <li key={x}>{x}</li>)}</ol>}
      {s.note && <p className="note">{s.note}</p>}
      {s.after}
    </section>
  )
}

// All panels stay in the page (hidden) so search engines and the prerender see every module.
function Tabs({ tabs, demo }) {
  const [active, setActive] = useState(0)
  const refs = useRef([])
  const onKey = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + tabs.length) % tabs.length
    setActive(next)
    refs.current[next]?.focus()
  }
  return (
    <>
      <div className="pp-tabs" role="tablist" aria-label="Modules" onKeyDown={onKey}>
        {tabs.map((x, i) => (
          <button key={x.label} ref={el => { refs.current[i] = el }} type="button" role="tab" id={`pp-tab-${i}`}
            aria-selected={i === active} aria-controls={`pp-panel-${i}`} tabIndex={i === active ? 0 : -1}
            className={i === active ? 'on' : ''} onClick={() => setActive(i)}>{x.label}</button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} className="pp-panel" role="tabpanel" id={`pp-panel-${i}`} aria-labelledby={`pp-tab-${i}`} hidden={i !== active}>
          <div className="pp-panel-text">
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            {t.points && <ul>{t.points.map(p => <li key={p}>{p}</li>)}</ul>}
            {demo && <DemoRequest product={demo} className="btn btn-primary btn-sm" />}
          </div>
          <Shot src={t.img} alt={t.alt} phone={t.phone} />
        </div>
      ))}
    </>
  )
}

function Carousel({ items }) {
  const row = useRef(null)
  const go = (dir) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <>
      <div className="pp-carousel-nav">
        <button type="button" className="pp-arrow" onClick={() => go(-1)} aria-label="Previous modules"><ChevronLeft size={18} /></button>
        <button type="button" className="pp-arrow" onClick={() => go(1)} aria-label="Next modules"><ChevronRight size={18} /></button>
      </div>
      <ul className="pp-carousel" ref={row} tabIndex={0} aria-label="All modules, scroll sideways">
        {items.map((m, i) => (
          <li key={m.title}>
            <i>{String(i + 1).padStart(2, '0')}</i>
            <strong>{m.title}</strong>
            <span>{m.desc}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

export default function ProductLayout({ seo, crumb, parent = { to: '/products', label: 'Products' }, hero, demo, cta, intro, tabs, features, flow, gallery, story, proof, band, related, faqs, closing }) {
  // Memoised so switching tabs doesn't rewrite the page's structured data on every render.
  const jsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@graph': [seo.jsonLd, ...(faqs?.length ? [{ '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [])],
  }), [seo, faqs])
  const ctas = (where, secondary) => (
    <div className="ctas">
      {demo && <DemoRequest product={demo} className="btn btn-primary" />}
      <BookButton className={demo ? 'btn-ghost' : ''} short="Book a free consultation" location={`${cta}-${where}`} />
      {secondary && <a className="btn btn-ghost" href={secondary.href}>{secondary.label}</a>}
    </div>
  )

  return (
    <div className="v3d svc">
      <Seo title={seo.title} description={seo.description} canonical={seo.path} image={seo.image} jsonLd={jsonLd} />
      <SiteNav />
      <WhatsAppButton />

      <main className="svc-main pp">
        <header className="pp-hero">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><Link to={parent.to}>{parent.label}</Link><span>/</span><span>{crumb}</span></nav>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p className="lead">{hero.lead}</p>
          {ctas('hero', hero.secondary)}
          {hero.facts && <ul className="pp-facts">{hero.facts.map(f => <li key={f.label}><b>{f.value}</b>{f.label}</li>)}</ul>}
          {hero.phones
            ? <div className="pp-phones">{hero.phones.map((ph, i) => <Shot key={ph.src} {...ph} phone eager={i === 0} />)}</div>
            : <Shot src={hero.img} alt={hero.alt} w={hero.w} h={hero.h} eager />}
        </header>

        {intro?.map((s, i) => <Story key={s.id || s.key || i} s={s} />)}

        {tabs && (
          <section className="svc-section">
            <h2>{tabs.title}</h2>
            {tabs.lead && <p className="lead">{tabs.lead}</p>}
            <Tabs tabs={tabs.items} demo={demo} />
          </section>
        )}

        {features && (
          <section className="svc-section pp-features" id="features">
            <h2>{features.title}</h2>
            {features.lead && <p className="lead">{features.lead}</p>}
            <Carousel items={features.items} />
          </section>
        )}

        {flow && (
          <section className="svc-section">
            <h2>{flow.title}</h2>
            <ol className="pp-flow">{flow.items.map(s => <li key={s}>{s}</li>)}</ol>
          </section>
        )}

        {gallery && (
          <section className="svc-section" id="screens">
            <h2>{gallery.title}</h2>
            {gallery.lead && <p className="lead">{gallery.lead}</p>}
            <div className={gallery.phones ? 'cs-phones' : 'cs-shots'}>
              {gallery.items.map(s => (
                <figure className="cs-shot" key={s.src}>
                  <img src={s.src} alt={s.alt} width={s.w || (gallery.phones ? 520 : 1200)} height={s.h || (gallery.phones ? 1167 : 750)} loading="lazy" />
                  <figcaption>{s.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {story?.map((s, i) => <Story key={s.id || s.key || i} s={s} />)}

        {proof && (
          <section className="svc-section">
            <h2>{proof.title}</h2>
            {proof.lead && <p className="lead">{proof.lead}</p>}
            <div className="pp-quotes">
              {proof.quotes.map(q => (
                <figure key={q.name}>
                  <blockquote>“{q.quote}”</blockquote>
                  <figcaption><strong>{q.name}</strong> · {q.role}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {band && (
          <section className="pp-band">
            <h2>{band.title}</h2>
            <p>{band.text}</p>
            {ctas('band')}
          </section>
        )}

        {related && (
          <section className="svc-section">
            <h2>Related <em>reading</em></h2>
            <ul className="pp-related">
              {related.map(r => <li key={r.to}><Link to={r.to}><strong>{r.title}</strong><span>{r.desc}</span></Link></li>)}
            </ul>
          </section>
        )}

        {faqs && (
          <section className="svc-section" id="faq">
            <h2>Frequently asked <em>questions</em></h2>
            <div className="faq">
              {faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </section>
        )}

        <section className="svc-section">
          <h2>More case <em>studies</em></h2>
          <ul className="pp-studies">
            {CASE_STUDIES.filter(c => c.to !== seo.path).map(c => (
              <li key={c.to}>
                <Link to={c.to} onClick={() => scrollTo(0, 0)}>
                  <div className={c.phone ? 'pp-thumb phone' : 'pp-thumb'}><img src={c.img} alt={c.alt} loading="lazy" /></div>
                  <small>{c.kind}</small>
                  <strong>{c.name}</strong>
                  <span>{c.desc}</span>
                  <em className="try">Read the case study</em>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="svc-cta">
          <h2>{closing.title}</h2>
          <p>{closing.text}</p>
          {ctas('footer')}
        </section>
      </main>

      <div className="v3d-footer"><Footer /></div>
    </div>
  )
}
