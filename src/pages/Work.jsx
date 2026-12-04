import { Link } from 'react-router-dom'
import SiteNav, { BookButton, WhatsAppButton } from '../components/SiteNav'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import { AI_PRODUCTS, CLIENT_WORK, TESTIMONIALS } from '../data/company'
import './home3d.css'

const DESCRIPTION = "Vikku Labs' work: AI products running in production and software built for businesses in India and the USA, with a full case study and client testimonials."

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Our work',
  url: 'https://www.vikku.in/work',
  description: DESCRIPTION,
}

// Product case studies, each with a screenshot from its own page.
const PRODUCT_STUDIES = [
  { name: 'Restaurant management system', desc: 'Billing, kitchen display, recipes and food cost, stock, delivery and online ordering for Indian restaurants.', to: '/products/restaurant-management-system', img: '/products/restaurant-management-system/dashboard.webp', alt: 'Restaurant dashboard with sales, orders and food cost' },
  { name: 'School management system', desc: 'Admissions, attendance, exams, fees, transport, staff and parents for schools with one or more campuses.', to: '/products/school-management-system', img: '/products/school-management-system/overview.webp', alt: 'School overview dashboard with students, attendance and fees' },
  { name: 'Harsha Farms', desc: 'A dairy subscription and delivery app for customers, delivery partners, vendors and administrators.', to: '/products/harsha-farms', img: '/products/harsha-farms/home.webp', alt: "Harsha Farms customer home with today's delivery", phone: true },
]

export default function Work() {
  return (
    <div className="v3d svc">
      <Seo title="Our Work: AI Products and Client Projects | Vikku Labs" description={DESCRIPTION} canonical="/work" jsonLd={JSON_LD} />
      <SiteNav />
      <WhatsAppButton />

      <main className="svc-main pp">
        <header className="pp-hero">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Work</span></nav>
          <p className="eyebrow">Our work</p>
          <h1>Work you can <em>try today</em></h1>
          <p className="lead">AI products we run in production, and software we built for real businesses in India and the USA.</p>
          <div className="ctas">
            <BookButton short="Book an AI Discovery Call" location="work" />
            <a className="btn btn-ghost" href="#case-studies">See the case studies</a>
          </div>
        </header>

        <section className="svc-section" id="case-studies">
          <Link className="pp-featured" to="/work/jobly-solutions">
            <div className="pp-featured-text">
              <p className="eyebrow">Client case study</p>
              <h2>Jobly Solutions: from WhatsApp and Excel to <em>one staffing platform</em></h2>
              <p className="lead">A US staffing company moved its day-to-day operations out of group chats and spreadsheets into five connected portals for HR, operations, finance, employees and admins.</p>
              <span className="try">Read the case study</span>
            </div>
            <div className="pp-frame">
              <div className="pp-frame-bar" aria-hidden="true"><i /><i /><i /></div>
              <img src="/case-studies/jobly/admin-dashboard.webp" alt="Jobly admin overview with employee, client, revenue and approval totals" width="1600" height="1000" loading="lazy" />
            </div>
          </Link>
        </section>

        <section className="svc-section">
          <h2>Products we've <em>built</em></h2>
          <ul className="pp-studies">
            {PRODUCT_STUDIES.map(p => (
              <li key={p.to}>
                <Link to={p.to}>
                  <div className={p.phone ? 'pp-thumb phone' : 'pp-thumb'}><img src={p.img} alt={p.alt} loading="lazy" /></div>
                  <strong>{p.name}</strong>
                  <span>{p.desc}</span>
                  <em className="try">Read the case study</em>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="svc-section">
          <h2>AI we've <em>shipped</em></h2>
          <p className="lead">Vikku Labs' own AI products, running GPT-4o in production behind rate-limited server functions. Try any of them free.</p>
          <ul className="pp-related pp-grid-2">
            {AI_PRODUCTS.map(p => <li key={p.name}><Link to={p.to}><strong>{p.name}</strong><span>{p.desc}</span><em className="try">Try it</em></Link></li>)}
          </ul>
        </section>

        <section className="svc-section">
          <h2>Client <em>engineering</em></h2>
          <p className="lead">Software we built for real businesses. These were not AI projects; they show the engineering foundation behind our AI work.</p>
          <ul className="pp-related">
            {CLIENT_WORK.map(c => (
              <li key={c.name}>
                <div className="pp-card">
                  <strong><a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a></strong>
                  <span>{c.desc}</span>
                  {c.note && <em className="pp-note">{c.note}</em>}
                  {c.caseStudy && <Link className="try" to={c.caseStudy}>Read the case study</Link>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="svc-section">
          <h2>What clients <em>say</em></h2>
          <div className="pp-quotes pp-grid-2">
            {TESTIMONIALS.map(t => (
              <figure key={t.name}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><strong>{t.name}</strong> · {t.role}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="pp-band">
          <h2>Want to be our <em>next case study?</em></h2>
          <p>Book a free 30-minute call. Tell us how your team works today, and we'll show you where AI can help.</p>
          <div className="ctas"><BookButton short="Book an AI Discovery Call" location="work-footer" /></div>
        </section>
      </main>

      <div className="v3d-footer"><Footer /></div>
    </div>
  )
}
