import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { CAL_ATTRS } from '../lib/cal'
import { toolLinks } from './Navbar'
import { servicePages, servicePath } from '../data/servicePages'
import { CASE_STUDIES } from '../data/company'
import { trackEvent } from '../utils/analytics'
import AskVikku from './AskVikku'
import '../pages/home3d.css'

// Shared header for the homepage and the AI service pages (styles live under .v3d in home3d.css).

// WhatsApp business number in international format, digits only.
const WHATSAPP_NUMBER = '919393979892'
const WHATSAPP_TEXT = "Hi Vikku Labs, I'd like to talk about automating part of my business."

// One-line descriptions shown under each link in the menus.
const SERVICE_DESC = {
  'ai-agents': 'Software that answers, looks things up and takes approved actions',
  'ai-automation': 'Hand the repetitive steps between your tools to automation',
  'ai-integration': 'Add AI features to the website or system you already have',
  'ai-software-development': 'AI-powered products and SaaS, from first sketch to launch',
  'ai-voice-agents': 'Voice and chat assistants that answer, book and hand over',
}

// The three menus. Each column is a heading (optional) and its links; `more` is the "see all" link.
const MENUS = [
  {
    id: 'services', label: 'Services', more: { label: 'All services', path: '/services' },
    columns: [{ items: servicePages.map(({ slug, navLabel }) => ({ label: navLabel, path: servicePath(slug), desc: SERVICE_DESC[slug] })) }],
  },
  {
    id: 'work', label: 'Work', more: { label: 'All work', path: '/work' },
    columns: [
      {
        title: 'Products',
        items: [
          { label: 'Vikku AI Receptionist', path: '/products/hospital-receptionist', desc: 'AI phone receptionist for hospitals' },
          { label: 'Vikku HMS', path: '/products/hospital-management-system', desc: 'Hospital management system' },
          { label: 'Nivasa AI', path: '/products/nivasa-ai', desc: 'AI receptionist for real estate' },
          { label: 'Vikku PMS', path: '/products/pharmacy-management-system', desc: 'Pharmacy management system' },
          { label: 'Restaurant management system', path: '/products/restaurant-management-system', desc: 'Billing, kitchen, stock and delivery' },
          { label: 'School management system', path: '/products/school-management-system', desc: 'Admissions, attendance, exams and fees' },
          { label: 'Harsha Farms', path: '/products/harsha-farms', desc: 'Dairy subscription and delivery app' },
          { label: 'Iron House Fitness', path: '/work/iron-house-fitness', desc: 'Gym management app' },
          { label: 'Morsel', path: '/products/morsel', desc: 'Food delivery app' },
          { label: 'Vikku PM', path: '/pm', desc: 'AI project management' },
        ],
      },
      {
        title: 'Client case studies',
        items: CASE_STUDIES.filter(c => c.kind !== 'Product').map(c => ({ label: c.name, path: c.to, desc: c.short || c.desc })),
      },
    ],
  },
  {
    id: 'resources', label: 'Resources',
    columns: [
      { title: 'Read', items: [{ label: 'Blog', path: '/blog', desc: 'Plain-English guides for business owners' }] },
      { title: 'Free tools', items: toolLinks.filter(t => t.path !== '/pm').map(({ label, path }) => ({ label, path })) },
    ],
  },
]

// Which top-level item the current page belongs to, for the highlight.
function sectionOf(path) {
  if (path === '/services' || path.startsWith('/services/')) return 'services'
  if (path.startsWith('/products') || path.startsWith('/work')) return 'work'
  if (path.startsWith('/blog') || path.startsWith('/tools')) return 'resources'
  if (path.startsWith('/about')) return 'about'
  return null
}

export function BookButton({ className = '', short = 'Book a call', location }) {
  return (
    <button type="button" {...CAL_ATTRS} className={`btn btn-primary ${className}`}
      onClick={() => trackEvent('book_call_click', { event_category: 'conversion', location })}>
      <span className="cta-long">Book an AI Discovery Call</span>
      <span className="cta-short">{short}</span>
    </button>
  )
}

// Every public page renders this, so the "Ask Vikku" assistant rides along with it.
export function WhatsAppButton() {
  return (
    <>
    <AskVikku />
    <a className="wa" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`} target="_blank" rel="noopener noreferrer"
      aria-label="Chat with Vikku Labs on WhatsApp" onClick={() => trackEvent('whatsapp_click', { event_category: 'conversion' })}>
      <MessageCircle size={20} /><span>Chat on WhatsApp</span>
    </a>
    </>
  )
}

function MenuLink({ item, path, onPick }) {
  const current = item.path === path
  return (
    <Link className="menu-item" to={item.path} aria-current={current ? 'page' : undefined} onClick={onPick}>
      <span>{item.label}</span>
      {item.desc && <small>{item.desc}</small>}
    </Link>
  )
}

// Opens on hover or click; closes on Escape (handled in SiteNav), on leaving, or when focus moves out.
function Dropdown({ menu, open, setOpen, current, path, onPick }) {
  return (
    <div className="tools" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <button type="button" className={`nav-link${current ? ' current' : ''}`} aria-expanded={open} aria-controls={`menu-${menu.id}`} onClick={() => setOpen(!open)}>
        {menu.label} <ChevronDown size={14} />
      </button>
      {open && (
        <div className="tools-menu" id={`menu-${menu.id}`}>
          <div className={`mega cols-${menu.columns.length}`}>
            {menu.columns.map((col, i) => (
              <div className="mega-col" key={col.title || i}>
                {col.title && <p className="mega-title">{col.title}</p>}
                {col.items.map(item => <MenuLink key={item.path} item={item} path={path} onPick={onPick} />)}
              </div>
            ))}
            {menu.more && <Link className="mega-more" to={menu.more.path} onClick={onPick}>{menu.more.label} →</Link>}
          </div>
        </div>
      )}
    </div>
  )
}

// Links use "/#…" so they scroll on the homepage and navigate there from any other page.
export default function SiteNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { user, signOut } = useAuth()
  const [open, setOpen] = useState(null) // a MENUS id, or null
  const [menuOpen, setMenuOpen] = useState(false)
  const section = sectionOf(pathname)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMenuOpen(false) } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const pick = () => { setOpen(null); setMenuOpen(false); scrollTo(0, 0) }
  const go = (path) => { pick(); navigate(path) }
  const toggle = (name) => (v) => setOpen(v ? name : null)
  // Sign-in is for Vikku PM accounts, so one quiet link is enough; Sign up is on the sign-in page.
  const auth = user
    ? <button type="button" className="nav-link" onClick={() => go('/dashboard')}>Dashboard</button>
    : <button type="button" className="nav-link" onClick={() => go('/login')}>Sign in</button>

  return (
    <>
      <header className="top">
        <div className="top-inner">
          <a className="logo" href="/#top" onClick={() => setMenuOpen(false)}><img className="logo-mark" src="/logo.png" alt="" />Vikku Labs</a>
          <nav className="nav" aria-label="Main">
            <div className="nav-links">
              {MENUS.map(m => (
                <Dropdown key={m.id} menu={m} open={open === m.id} setOpen={toggle(m.id)} current={section === m.id} path={pathname} onPick={pick} />
              ))}
              <Link className={`nav-link${section === 'about' ? ' current' : ''}`} to="/about" aria-current={pathname === '/about' ? 'page' : undefined} onClick={pick}>About</Link>
            </div>
            <div className="auth">{auth}</div>
            <BookButton className="btn-sm" location="nav" />
            <button type="button" className="menu-btn" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>
        <div className="progress" id="progress" />
      </header>
      {/* Outside the header: its backdrop-filter would trap a fixed child inside the 64px bar. */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-scroll">
            {MENUS.map(m => (
              <details key={m.id} className="mobile-group" open={section === m.id}>
                <summary>{m.label}</summary>
                {m.columns.map((col, i) => (
                  <div key={col.title || i}>
                    {col.title && <p className="label">{col.title}</p>}
                    {col.items.map(item => <MenuLink key={item.path} item={{ ...item, desc: undefined }} path={pathname} onPick={pick} />)}
                  </div>
                ))}
                {m.more && <Link className="menu-item more" to={m.more.path} onClick={pick}>{m.more.label} →</Link>}
              </details>
            ))}
            <Link className="menu-item top-level" to="/about" aria-current={pathname === '/about' ? 'page' : undefined} onClick={pick}>About</Link>
            <a className="menu-item top-level" href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <div className="auth">
              {auth}
              {user && <button type="button" className="nav-link" onClick={async () => { await signOut(); setMenuOpen(false) }}>Sign out</button>}
            </div>
          </div>
          <div className="mobile-cta"><BookButton location="mobile-menu" /></div>
        </div>
      )}
    </>
  )
}
