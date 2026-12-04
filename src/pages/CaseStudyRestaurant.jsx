import { Link } from 'react-router-dom'
import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/restaurant-management-system'
const IMG = '/products/restaurant-management-system'
const DESCRIPTION = 'A restaurant management system for Indian restaurants: POS, kitchen display, recipes and food cost, inventory, delivery, staff and online ordering in one place.'

const SEO = {
  title: 'Restaurant Management System Case Study | Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/dashboard.webp`,
  jsonLd: {
    '@type': 'Article',
    headline: 'Restaurant management system: one place for the whole restaurant',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const HERO = {
  eyebrow: 'Case study · Restaurant operations',
  title: <>One system for the whole <em>restaurant</em></>,
  lead: 'A restaurant management system that runs billing, the kitchen, recipes and food cost, stock, delivery, staff and online ordering from one place, built around how Indian restaurants actually work.',
  facts: [
    { value: '7', label: 'roles, from owner to kitchen' },
    { value: '~20', label: 'screens, plus a customer ordering page' },
    { value: 'Dine-in', label: 'takeaway and delivery' },
  ],
  img: `${IMG}/dashboard.webp`,
  alt: 'Restaurant dashboard with net sales, orders, gross profit, food cost and hourly revenue',
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  lead: "Most restaurants run on several tools that don't talk to each other, and the gaps between them are where money disappears.",
  cards: [
    { title: 'Separate tools that never agree', desc: 'Billing in one app, orders on paper slips, stock in a notebook, delivery on the phone and staff on WhatsApp. Nothing adds up at closing.' },
    { title: 'Food cost nobody can see', desc: 'Prices are set once and ingredient costs keep rising. Without recipes linked to stock, a popular dish can quietly lose money.' },
    { title: 'Cash that leaks', desc: 'Discounts with no limits, cash-on-delivery that never reaches the counter, and shifts that close without anyone checking.' },
    { title: 'A kitchen that runs on shouting', desc: 'Slips get lost, nobody knows which order is late, and the same table waits twice as long as the next one.' },
  ],
}

const TABS = {
  title: <>Everything the restaurant <em>runs on</em></>,
  items: [
    {
      label: 'Point of sale',
      title: 'Billing that keeps up with a busy counter',
      desc: 'Split, merge and held bills, role-limited discounts, coupons, split payments and GST invoices, with keyboard shortcuts and quick search for speed.',
      points: ['Orders, tables, transfers and waitlist', 'Reservations', 'Discounts capped by role'],
      img: `${IMG}/pos.webp`,
      alt: 'Point of sale with menu categories, dishes and the order panel with GST',
    },
    {
      label: 'Kitchen display',
      title: 'Every ticket on screen, by station',
      desc: 'Tickets go to the right station with a timer against their target time, and late tickets are flagged before the guest complains.',
      points: ['Delayed and rush flags', 'Timers against target times', 'Kitchen performance view'],
      img: `${IMG}/kitchen.webp`,
      alt: 'Kitchen display with new, preparing and ready tickets, timers and delayed flags',
    },
    {
      label: 'Recipes and food cost',
      title: 'Food cost as a live number',
      desc: 'Every dish has a recipe, so food cost and margin update as ingredient prices change, and stock moves when the kitchen ticket is sent.',
      points: ['Portions, add-ons and combos', 'Happy hours and serving times', 'Margin per dish'],
      img: `${IMG}/recipes.webp`,
      alt: 'Recipe costing table with food cost percentage and margin for each dish',
    },
    {
      label: 'Inventory',
      title: 'Stock you can trust at closing',
      desc: 'Inventory with batches and expiry, wastage, stock counts and transfers, plus purchase orders, goods received, supplier returns, ledgers and payments.',
      points: ['Batches and expiry', 'Wastage and stock counts', 'Purchasing and suppliers'],
      img: `${IMG}/inventory.webp`,
      alt: 'Inventory with stock levels, reorder points, suppliers and expiring batches',
    },
    {
      label: 'Delivery',
      title: 'Own-fleet delivery, cash included',
      desc: "Website and phone orders go to your own riders, with an OTP at the door and cash-on-delivery tracked per rider, so it can't go missing between the rider and the till.",
      points: ['OTP at the door', 'Cash-on-delivery per rider', 'One cash shift for all money'],
      img: `${IMG}/delivery.webp`,
      alt: 'Delivery board with orders in the kitchen, ready to assign, with riders and out for delivery',
    },
    {
      label: 'Online ordering',
      title: 'Customers order from their phone',
      desc: 'Customers order for delivery, pickup or at the table by QR code, then track their order.',
      points: ['Delivery and pickup', 'Order at the table by QR code', 'Order tracking'],
      img: `${IMG}/order-phone.webp`,
      alt: 'Customer ordering page on a phone with delivery and pickup and the menu',
      phone: true,
    },
  ],
}

const FEATURES = {
  title: <>What it <em>covers</em></>,
  items: [
    { title: 'Point of sale', desc: 'Split, merge and held bills, coupons, split payments and GST invoices.' },
    { title: 'Orders and tables', desc: 'Table transfers, waitlist and reservations.' },
    { title: 'Kitchen display', desc: 'Tickets by station, timers, delayed and rush flags.' },
    { title: 'Menu', desc: 'Portions, add-ons, combos, happy hours and serving times.' },
    { title: 'Recipes and food cost', desc: 'Food cost and margin that follow ingredient prices.' },
    { title: 'Inventory', desc: 'Batches and expiry, wastage, stock counts and transfers.' },
    { title: 'Purchasing', desc: 'Purchase orders, goods received, supplier returns, ledgers and payments.' },
    { title: 'Delivery', desc: 'Own-fleet riders, OTP at the door, cash-on-delivery per rider.' },
    { title: 'Online ordering', desc: 'Delivery, pickup and QR ordering at the table, with tracking.' },
    { title: 'Customers', desc: 'Customer records and feedback.' },
    { title: 'Staff', desc: 'Attendance, roster, leave and payroll.' },
    { title: 'Roles and access', desc: 'Editable role access, so each role sees only its own screens.' },
    { title: 'Finance and reports', desc: 'Finance, reports and insights across branches.' },
  ],
}

const FLOW = {
  title: <>How an order <em>moves</em></>,
  items: [
    'An order comes in from the counter, a table QR code, the website or a phone call.',
    'A kitchen ticket goes to the right station, with a timer against its target time.',
    "Sending the ticket takes the ingredients out of stock, using each dish's recipe.",
    'The kitchen marks it ready, and late tickets are flagged before the guest complains.',
    'The bill is split across UPI, card or cash, with discounts limited by role and GST shown on the invoice.',
    'Cash, including cash collected by delivery riders, is checked against the shift when it closes.',
  ],
}

const STORY = [
  {
    id: 'decisions',
    title: <>Key <em>decisions</em></>,
    cards: [
      { title: 'Recipes drive stock', desc: 'Stock moves when the kitchen ticket is sent, not when someone remembers to update it. Food cost becomes a live number instead of a yearly guess.' },
      { title: 'One cash shift for all money', desc: "Counter cash and delivery cash end up in the same shift, so cash-on-delivery can't go missing between the rider and the till." },
      { title: 'Limits by role', desc: 'Each role sees only its own screens, and discounts are capped by role. The owner can change who can do what.' },
      { title: 'Built for speed at the counter', desc: 'Keyboard shortcuts, quick search and number keys to add dishes, because a slow POS is the one a busy cashier stops using.' },
    ],
  },
  {
    id: 'next',
    title: <>Next <em>steps</em></>,
    steps: [
      'Connect a real backend for shared data across devices and branches.',
      'Add live payment, WhatsApp and printer integrations.',
      'Add barcode scanning and a multi-restaurant admin console.',
    ],
    after: <p className="proof">Thinking about software for your own restaurant? Read <Link to="/blog/scaling-to-multiple-locations">one outlet to five: what breaks first</Link>, or try the free <Link to="/tools/project-estimator">Project Estimator</Link>.</p>,
  },
]

const BAND = {
  title: <>Running a restaurant on <em>paper and five apps?</em></>,
  text: "Tell us how your restaurant runs today, and we'll show you what one system could look like. Request the demo and we'll send you a link.",
}

const RELATED = [
  { to: '/blog/scaling-to-multiple-locations', title: 'One outlet to five: what breaks first', desc: 'What breaks when you add a second location, and what to write down first.' },
  { to: '/blog/unused-software-subscriptions', title: 'The software you pay for and never open', desc: 'A 15-minute audit to find tools nobody uses, and a rule for cancelling.' },
  { to: '/blog/custom-software-vs-off-the-shelf', title: 'Custom or off-the-shelf: how to decide', desc: 'Build your edge, buy the rest, with examples for small businesses.' },
]

const FAQS = [
  { q: 'What is the Vikku Labs restaurant management system?', a: 'One system for billing, the kitchen display, recipes and food cost, stock and purchasing, delivery, online ordering, staff and reports, built around how Indian restaurants work.' },
  { q: 'Who is it for?', a: 'Indian restaurants with dine-in, takeaway and delivery. It has 7 roles: owner, manager, cashier, waiter, kitchen, inventory and accounts, and each role sees only its own screens.' },
  { q: 'Does it handle GST invoices?', a: 'Yes. The point of sale shows GST on every invoice, alongside split payments, coupons and role-limited discounts.' },
  { q: 'How does it work out food cost?', a: "Every dish has a recipe linked to stock. When ingredient prices change, the dish's food cost and margin change with them." },
  { q: 'Can customers order online?', a: 'Yes. Customers can order for delivery, pickup or at the table by QR code, then track their order.' },
  { q: 'How do I see a demo?', a: "Click Request a live demo on this page and tell us about your restaurant. We'll email you a link to the demo." },
]

const CLOSING = {
  title: <>See it with <em>your restaurant in mind</em></>,
  text: "Request the live demo and we'll send you a link, or book a free consultation to walk through how your restaurant runs today.",
}

export default function CaseStudyRestaurant() {
  return (
    <ProductLayout seo={SEO} crumb="Restaurant management system" demo="restaurant" cta="case-restaurant"
      hero={HERO} intro={[PROBLEM]} tabs={TABS} features={FEATURES} flow={FLOW} story={STORY}
      band={BAND} related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
