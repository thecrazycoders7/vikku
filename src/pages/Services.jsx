import { Link } from 'react-router-dom'
import SiteNav, { BookButton, WhatsAppButton } from '../components/SiteNav'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import { commonFaqs, servicePages, servicePath } from '../data/servicePages'
import './home3d.css'

// /services: every service in one place. The five with their own page come from servicePages; the two
// below don't have a page yet, so they're listed without a link (same wording as the homepage).
const SITE = 'https://www.vikku.in'
const DESCRIPTION = 'AI services from Vikku Labs in Hyderabad: AI agents, business automation, AI integration, AI-powered software, voice and chat agents, custom software and AI product consulting.'

const MORE = [
  { title: 'Custom software', desc: 'Web apps, dashboards, CRM, HR and staffing platforms, e-commerce, portals, mobile apps, APIs and cloud deployment: the foundation that makes AI reliable.' },
  { title: 'AI product consulting', desc: 'Opportunity assessment, workflow analysis, feasibility, proof of concept, MVP planning, architecture and roadmaps. We understand your requirements before we promise anything.' },
]

const STEPS = [
  { title: 'Discover', desc: 'We learn how your team works today, what slows it down and what a good outcome looks like.' },
  { title: 'Design', desc: 'We choose the simplest approach that works, AI or plain automation, and agree on scope and safeguards.' },
  { title: 'Build', desc: 'We connect to your real systems and data and test on real examples before anything goes live.' },
  { title: 'Launch and improve', desc: 'It goes live with monitoring, and we keep improving it as real usage comes in.' },
]

const FAQS = [commonFaqs.cost, commonFaqs.data, commonFaqs.ownership, commonFaqs.support, commonFaqs.where]

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: 'AI services by Vikku Labs',
      url: `${SITE}/services`,
      description: DESCRIPTION,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: servicePages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.navLabel, url: `${SITE}${servicePath(p.slug)}` })),
      },
    },
    { '@type': 'FAQPage', mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
}

export default function Services() {
  return (
    <div className="v3d svc">
      <Seo title="AI Services | AI Agents, Automation and Software | Vikku Labs" description={DESCRIPTION} canonical="/services" jsonLd={JSON_LD} />
      <SiteNav />
      <WhatsAppButton />

      <main className="svc-main">
        <header className="svc-hero">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Services</span></nav>
          <p className="eyebrow">Services</p>
          <h1>Seven ways we put AI <em>to work</em></h1>
          <p className="lead">We build AI agents, automation and AI-powered software around how your business already works, and we use plain automation wherever it's more reliable than AI.</p>
          <div className="ctas">
            <BookButton short="Book an AI Discovery Call" location="services" />
            <a className="btn btn-ghost" href="#faq">Read the FAQ</a>
          </div>
        </header>

        <section className="svc-section">
          <h2>What we <em>build</em></h2>
          <ul className="cards">
            {servicePages.map(p => (
              <li key={p.slug}>
                <strong>{p.navLabel}</strong>
                <span>{p.summary}</span>
                <Link className="try" to={servicePath(p.slug)}>Explore {p.navLabel}</Link>
              </li>
            ))}
            {MORE.map((m, i) => (
              <li key={m.title} className={(servicePages.length + MORE.length) % 2 && i === MORE.length - 1 ? 'full' : ''}>
                <strong>{m.title}</strong>
                <span>{m.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="svc-section">
          <h2>How we <em>work</em></h2>
          <ol className="pp-flow">{STEPS.map(s => <li key={s.title}><strong>{s.title}.</strong> {s.desc}</li>)}</ol>
        </section>

        <section className="svc-section" id="faq">
          <h2>Frequently asked <em>questions</em></h2>
          <div className="faq">
            {FAQS.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="svc-cta">
          <h2>Not sure where to <em>start?</em></h2>
          <p>Book a free 30-minute call. Tell us how your team works today, and we'll show you where AI can help, and where it can't.</p>
          <div className="ctas"><BookButton short="Book an AI Discovery Call" location="services-footer" /></div>
        </section>
      </main>

      <div className="v3d-footer"><Footer /></div>
    </div>
  )
}
