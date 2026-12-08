import { Link } from 'react-router-dom'
import SiteNav, { BookButton, WhatsAppButton } from '../components/SiteNav'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import './home3d.css'

const DESCRIPTION = 'Software built and run by Vikku Labs, including Vikku, an AI phone receptionist for hospitals, Vikku HMS, a hospital management system, Vikku PMS, a pharmacy management system, Nivasa, an AI receptionist for real estate, Morsel, a food delivery app, Harsha Farms, a dairy delivery app, Iron House Fitness, a gym management app, a restaurant management system, a school management system and Vikku PM.'

const PRODUCTS = [
  { name: 'Vikku AI Receptionist', status: 'In testing, no live hospital yet', desc: 'An AI phone receptionist for hospitals. It answers calls in Telugu, English and Hindi, books patients into the doctor\'s real queue, and hands emergencies to staff.', to: '/products/hospital-receptionist', cta: 'View product' },
  { name: 'Vikku HMS', status: 'Prototype with sample data, demo on request', desc: 'A hospital management app for Android and iOS: patients, appointments, OPD queue, admissions and beds, medical records, prescriptions, pharmacy, lab, billing, staff and emergency, with a screen for every role.', to: '/products/hospital-management-system', cta: 'View product' },
  { name: 'Vikku PMS', status: 'Prototype with sample data, demo on request', desc: 'A pharmacy app for Android and iOS: GST billing at the counter, stock by batch and expiry, prescriptions, purchase orders, suppliers, customers on credit and reports.', to: '/products/pharmacy-management-system', cta: 'View product' },
  { name: 'Nivasa AI', status: 'Live with a demo agency, demo on request', desc: 'An AI receptionist and CRM for real estate agencies. It answers buyers in Telugu, Tanglish, English and Hindi, recommends real listings and books site visits.', to: '/products/nivasa-ai', cta: 'View product' },
  { name: 'Harsha Farms', status: 'Pre-launch, runs on Android with sample data', desc: 'A dairy subscription and delivery app that runs a daily milk business from one place, for customers, delivery partners, vendors and administrators.', to: '/products/harsha-farms', cta: 'Read the case study' },
  { name: 'Iron House Fitness', status: 'Demo on request', desc: 'A gym management app for members, renewals, QR check-in, fees, receipts, trainers and reports, on Android and iOS.', to: '/work/iron-house-fitness', cta: 'View product' },
  { name: 'Morsel', status: 'Android prototype, demo on request', desc: 'A food delivery app with three parts: Diner for ordering, Kitchen for service and the menu, and Rider for deliveries, all from one order.', to: '/products/morsel', cta: 'View product' },
  { name: 'Restaurant management system', status: 'Demo on request', desc: 'Billing, kitchen display, recipes and food cost, stock, delivery, staff and online ordering for Indian restaurants, in one place.', to: '/products/restaurant-management-system', cta: 'Read the case study' },
  { name: 'School management system', status: 'Demo on request', desc: 'Admissions, attendance, exams, fees, transport, library, hostel, staff and payroll for schools, in one place.', to: '/products/school-management-system', cta: 'View product' },
  { name: 'Vikku PM', status: 'Live', desc: 'Project management for founders and small teams. Describe a project and the AI drafts a realistic task and milestone plan.', to: '/pm', cta: 'Open Vikku PM' },
]

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Products by Vikku Labs',
  url: 'https://www.vikku.in/products',
  description: DESCRIPTION,
}

export default function Products() {
  return (
    <div className="v3d svc">
      <Seo title="Products | Vikku Labs" description={DESCRIPTION} canonical="/products" jsonLd={JSON_LD} />
      <SiteNav />
      <WhatsAppButton />

      <main className="svc-main">
        <header className="svc-hero">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Products</span></nav>
          <p className="eyebrow">Products</p>
          <h1>Software we <em>build and run</em></h1>
          <p className="lead">Alongside custom work for clients, Vikku Labs builds products of its own.</p>
        </header>

        <section className="svc-section">
          <ul className="cards">
            {PRODUCTS.map((p, i) => (
              <li key={p.name} className={i === PRODUCTS.length - 1 ? 'full' : ''}>
                <strong>{p.name}</strong>
                <span>{p.desc}</span>
                <em>{p.status}</em>
                <Link className="try" to={p.to}>{p.cta}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="svc-cta">
          <h2>Need something <em>built for you?</em></h2>
          <p>Book a free 30-minute call. Tell us how your team works today, and we'll show you where AI can help.</p>
          <div className="ctas"><BookButton short="Book an AI Discovery Call" location="products" /></div>
        </section>
      </main>

      <div className="v3d-footer"><Footer /></div>
    </div>
  )
}
