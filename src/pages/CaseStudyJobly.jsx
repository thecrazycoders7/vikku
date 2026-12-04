import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductLayout from '../components/ProductLayout'
import { JOBLY_PORTALS } from '../data/joblyPortals'

const SITE = 'https://www.vikku.in'
const PATH = '/work/jobly-solutions'
const DESCRIPTION = 'How Vikku Labs moved Jobly Solutions, a US staffing company, from WhatsApp groups and Excel sheets to one platform for HR, timesheets, invoicing and immigration cases.'

const AT_A_GLANCE = [
  { label: 'Client', value: 'Jobly Solutions' },
  { label: 'Industry', value: 'Recruitment and staffing' },
  { label: 'Location', value: 'Cumming, Georgia, USA' },
  { label: 'What we built', value: 'A workforce management platform' },
]

const WORKFLOWS = [
  { title: 'From hours to invoice', desc: 'Consultants log their week and attach client proof. A manager approves it or sends it back with a reason. Finance turns approved hours into an invoice, sends it with a secure link, and tracks it until it is paid.' },
  { title: 'Immigration in one place', desc: 'H-1B, PERM, STEM OPT, TN and L-1 cases sit on one 11-step timeline, from the first questionnaire to the USCIS response, with receipts, RFEs, attorney and petitioner on the same record.' },
  { title: 'Expiring documents surface early', desc: 'Visa and document expiry dates feed a single queue for HR, so a lapse shows up as a task instead of a surprise.' },
  { title: 'One record for every team', desc: 'HR, Operations and Finance work from the same employee and client data, so details are entered once and every role sees only what it should.' },
]

const SCOPE = [
  { title: '5 portals, 6 roles', desc: 'Admin, HR, Operations, Finance and Employee, plus Legal review.' },
  { title: '70+ screens', desc: 'Built to work on desktop and on a phone.' },
  { title: '48 database tables', desc: 'People, clients, timesheets, invoices, cases and more.', full: true },
]

const STACK = [
  { label: 'Frontend', items: 'React, TypeScript, Tailwind CSS' },
  { label: 'Backend', items: 'Node.js, Express, PostgreSQL' },
  { label: 'Cloud', items: 'AWS Lambda, RDS, Cognito, S3' },
]

const JSON_LD = {
  '@type': 'Article',
  headline: 'Jobly Solutions: from WhatsApp and Excel to one staffing platform',
  description: DESCRIPTION,
  url: `${SITE}${PATH}`,
  author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
  publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
}

// One portal at a time. All panels stay in the page (hidden) so search engines and the prerender see them.
function PortalTabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + JOBLY_PORTALS.length) % JOBLY_PORTALS.length
    setActive(next)
    tabs.current[next]?.focus()
  }
  return (
    <>
      <div className="pp-tabs" role="tablist" aria-label="The five portals" onKeyDown={onKey}>
        {JOBLY_PORTALS.map((p, i) => (
          <button key={p.id} type="button" role="tab" id={`tab-${p.id}`} aria-selected={i === active} aria-controls={`panel-${p.id}`}
            tabIndex={i === active ? 0 : -1} className={i === active ? 'on' : ''} ref={el => { tabs.current[i] = el }} onClick={() => setActive(i)}>
            {p.name}
          </button>
        ))}
      </div>
      {JOBLY_PORTALS.map((p, i) => (
        <div key={p.id} className="cs-panel" role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} hidden={i !== active}>
          <p className="eyebrow">For {p.audience.toLowerCase()}</p>
          <h3>{p.tagline}</h3>
          <p className="lead">{p.summary}</p>
          <div className="cs-shots">
            {p.shots.map(([file, alt, caption]) => (
              <figure className="cs-shot" key={file}>
                <a href={`/case-studies/jobly/${file}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${caption}`}>
                  <img src={`/case-studies/jobly/${file}.webp`} alt={alt} width="1600" height="1000" loading="lazy" />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <ul className="cards">
            {p.features.map(([title, desc]) => <li key={title}><strong>{title}</strong><span>{desc}</span></li>)}
          </ul>
          <h4>A typical week</h4>
          <ol className="cs-week">{p.week.map(step => <li key={step}>{step}</li>)}</ol>
        </div>
      ))}
    </>
  )
}

const SEO = {
  title: 'Jobly Solutions Case Study | Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}/case-studies/jobly/admin-dashboard.webp`,
  jsonLd: JSON_LD,
}

const HERO = {
  eyebrow: 'Case study · Recruitment and staffing',
  title: <>From WhatsApp and Excel to <em>one staffing platform</em></>,
  lead: <><a href="https://www.joblysolutions.com/" target="_blank" rel="noopener noreferrer">Jobly Solutions</a> is a US staffing company. Vikku Labs moved its day-to-day operations out of group chats and spreadsheets and into a single platform that covers the whole consultant lifecycle, from onboarding to the paid invoice.</>,
  secondary: { href: '#built', label: 'See what we built' },
  facts: [
    { value: '5', label: 'portals' },
    { value: '6', label: 'roles' },
    { value: '70+', label: 'screens' },
    { value: '48', label: 'database tables' },
  ],
  img: '/case-studies/jobly/admin-dashboard.webp',
  alt: 'Admin system overview with employee, client, project, revenue and approval totals above revenue and hiring charts',
  w: 1600,
  h: 1000,
}

const INTRO = [
  {
    id: 'glance',
    title: <>At a <em>glance</em></>,
    cards: AT_A_GLANCE.map(f => ({ title: f.label, desc: f.value })),
  },
  {
    id: 'challenge',
    title: <>The <em>challenge</em></>,
    paras: [
      'A staffing company runs on detail. Every consultant comes with a client assignment, weekly hours, an invoice to raise and, often, a visa with an expiry date. At Jobly, that work lived in WhatsApp groups and Excel sheets.',
      'That setup leaves no single current version of anything. Information sits in chat threads, spreadsheets get copied between people, and each team has its own picture of the same consultant. Jobly needed one place for all of it.',
    ],
  },
  <section className="svc-section" id="built" key="built">
    <h2>What we <em>built</em></h2>
    <p className="lead">Five portals on one shared record, with a dedicated workspace for each role. Access is enforced on the server, so each person sees only what their job needs. Pick a portal to see its screens.</p>
    <PortalTabs />
    <p className="note">Screens are from a demo build with sample data, so they show Vikku's branding and made-up people, clients and amounts. No real Jobly employee or client data appears on this page.</p>
  </section>,
]

const STORY = [
  { id: 'flows', title: <>How the work <em>flows now</em></>, cards: WORKFLOWS },
  {
    id: 'real-use',
    title: <>Built for <em>real use</em></>,
    paras: [
      'The platform kept growing after launch. Legal review, an org chart and overdue invoice digests were all added along the way, in small updates.',
      'In September 2026 we moved the platform onto AWS, including its production data, logins and documents.',
    ],
    cards: SCOPE.map(({ title, desc }) => ({ title, desc })),
  },
  <section className="svc-section" key="stack">
    <h2>What we built it <em>with</em></h2>
    <div className="stack">
      {STACK.map(s => <p key={s.label}><b>{s.label}</b>{s.items}</p>)}
    </div>
    <p className="proof">Planning something similar? Try our free <Link to="/tools/project-estimator">Project Estimator</Link>.</p>
  </section>,
]

const PROOF = {
  title: <>The <em>result</em></>,
  lead: 'Jobly replaced its Excel and WhatsApp workflows with one central app, and its teams now work from the same record.',
  quotes: [{ quote: 'Vikku took our entire staffing workflow from WhatsApp groups and Excel sheets into a proper platform.', name: 'Jagan', role: 'Director, Jobly Solutions' }],
}

const BAND = {
  title: <>Still running on <em>WhatsApp and Excel?</em></>,
  text: "Tell us how your team works today, and we'll show you what a single platform could look like.",
}

const RELATED = [
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
  { to: '/blog/excel-is-not-a-system', title: 'Excel is not a system', desc: 'Five signs you have outgrown spreadsheets, and what to move to.' },
  { to: '/blog/custom-software-vs-off-the-shelf', title: 'Custom or off-the-shelf: how to decide', desc: 'Build your edge, buy the rest, with examples for small businesses.' },
]

const FAQS = [
  { q: 'What did Vikku Labs build for Jobly Solutions?', a: 'A workforce management platform with five portals, for Admin, HR, Operations, Finance and Employees, plus Legal review, all working from one shared record.' },
  { q: 'What does the platform cover?', a: 'Onboarding, I-9 and visa compliance, immigration cases, timesheets and approvals, invoicing and payment tracking, documents with expiry alerts, leave and reports.' },
  { q: 'What is it built with?', a: 'React, TypeScript and Tailwind CSS on the frontend, Node.js, Express and PostgreSQL on the backend, running on AWS Lambda, RDS, Cognito and S3.' },
  { q: "Does this page show Jobly's real data?", a: "No. The screens are from a demo build with sample data, so they show Vikku's branding and made-up people, clients and amounts." },
  { q: 'Can you build something like this for my company?', a: 'Yes. Book a free consultation, tell us how your team works today, and we will show you what a single platform could look like.' },
]

const CLOSING = {
  title: <>Still running on <em>WhatsApp and Excel?</em></>,
  text: "Book a free consultation. Tell us how your team works today, and we'll show you what a single platform could look like.",
}

export default function CaseStudyJobly() {
  return (
    <ProductLayout seo={SEO} crumb="Jobly Solutions" parent={{ to: '/work', label: 'Work' }} cta="case-jobly"
      hero={HERO} intro={INTRO} story={STORY} proof={PROOF} band={BAND} related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
