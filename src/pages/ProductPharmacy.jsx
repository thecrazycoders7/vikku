import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/pharmacy-management-system'
const IMG = '/products/pharmacy-management-system'
const DESCRIPTION = 'Vikku PMS is a pharmacy management app for Android and iOS: medicine stock by batch and expiry, GST billing at the counter, prescriptions, purchase orders, suppliers, customers on credit and sales reports. Designed and built by Vikku Labs, Hyderabad.'

const SEO = {
  title: 'Pharmacy Management System App · Vikku PMS · Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/og.jpg`,
  jsonLd: {
    '@type': 'Article',
    headline: 'Vikku PMS: run the medical store from one app',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    image: `${SITE}${IMG}/og.jpg`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const ALT = {
  dashboard: 'Pharmacy dashboard with today’s sales, orders, products, low stock, expiring medicines, inventory value and a weekly sales chart',
  inventory: 'Medicine list with stock status, rack location and price, filtered by category',
  cart: 'Point of sale cart with prescription medicines, quantities, a 5% discount and the bill summary',
  invoice: 'GST tax invoice with batch numbers, CGST and SGST, paid by UPI',
  reports: 'Reports with revenue, gross profit, orders, average bill, sales trend and payment methods',
  prescription: 'Verified prescription with doctor details, three medicines and a button to dispense through the POS',
  expiry: 'Expiry management with expired stock and batches expiring within 30, 60 and 90 days, with return and remove actions',
  'purchase-order': 'Purchase order with status steps, supplier details, partly received medicines and GST totals',
}
const shot = (file) => ({ src: `${IMG}/${file}.webp`, alt: ALT[file] })

const HERO = {
  eyebrow: 'Pharmacy management system',
  title: <>Run the medical store from <em>one app</em></>,
  lead: 'Billing at the counter, stock by batch and expiry, prescriptions, purchases and suppliers, all on one phone or tablet. Built for Indian pharmacies: GST, UPI and ₹ by default.',
  secondary: { href: '#features', label: 'See the features' },
  facts: [
    { value: '✓', label: 'Earliest-expiry batch sold first, expired stock never billed' },
    { value: '✓', label: 'Schedule H medicines need a prescription at checkout' },
    { value: '✓', label: 'CGST and SGST worked out on every bill' },
  ],
  phones: [shot('dashboard'), shot('cart')],
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  paras: [
    'Many independent medical stores still bill from one tool, track stock in a notebook and find expired strips only when a customer complains. Reorders depend on someone remembering what ran out. Credit given to regular customers sits in a diary, and the owner sees the day’s sales only after closing the counter.',
    'This app puts the counter, the shelves and the books on one system. Every sale reduces the right batch, every purchase adds a new one, and the owner sees sales, stock and money owed from their phone.',
  ],
}

const TABS = {
  title: <>Everything the store does, <em>in one place</em></>,
  items: [
    { label: 'Dashboard', title: 'The store at a glance', desc: 'Open the app and see how the day is going.', points: ['Today’s sales and orders, compared with yesterday', 'Total products, low-stock items, expiring medicines and inventory value', 'Weekly sales chart with a this-week vs last-week view', 'Quick actions: new sale, add medicine, purchase stock, scan barcode, add customer'], ...shot('dashboard') },
    { label: 'Billing', title: 'Fast billing at the counter', desc: 'Search or scan, tap to add, and the bill is ready.', points: ['Stock shown on every item; you can’t sell more than you have', 'Discounts, GST per item and a CGST/SGST breakdown', 'Cash with change due, UPI QR, card or credit to the customer’s account', 'Prescription medicines are blocked until a prescription is attached'], ...shot('cart') },
    { label: 'Inventory', title: 'Stock by batch and rack', desc: 'Every medicine with its batches, expiry dates and where it sits.', points: ['Search by name, generic name or barcode; filter by category, brand and stock status', 'Purchase price, selling price and margin on each medicine', 'Batch list with manufacturing and expiry dates', 'Stock adjustments with a reason, kept in the stock history'], ...shot('inventory') },
    { label: 'Prescriptions', title: 'Verify, then dispense', desc: 'Prescriptions are uploaded, checked and dispensed from the same place.', points: ['Photo or PDF upload with doctor name, registration number and clinic', 'Medicines with dosage, frequency and duration', 'Pending, verified, dispensed or rejected with a reason', 'One tap puts the prescribed medicines into the POS cart'], ...shot('prescription') },
    { label: 'Expiry', title: 'Catch expiry before the customer does', desc: 'Batches grouped by how soon they expire, with the stock value at risk.', points: ['Expired, within 30, 60 and 90 days', 'Quantity, batch, supplier and value for each batch', 'Return to supplier with a credit note, or remove from stock', 'Expiry report ready to export'], ...shot('expiry') },
    { label: 'Purchases', title: 'Reorder and receive stock', desc: 'Purchase orders from draft to received, with suppliers on the same record.', points: ['Low-stock medicines suggested for the supplier you pick', 'Draft, pending, ordered, partly received, received or cancelled', 'Receiving goods adds a new batch with its expiry date', 'Supplier balances, payments and purchase history'], ...shot('purchase-order') },
  ].map(t => ({ ...t, img: t.src, phone: true })), // the tab panel reads `img`, not `src`
}

const MORE = {
  id: 'more',
  title: <>Also in the <em>app</em></>,
  cards: [
    { title: 'Customers', desc: 'Purchase history, credit outstanding, loyalty points and prescriptions for every regular customer.' },
    { title: 'Employees', desc: 'Roles from owner to cashier, attendance, shifts and sales by staff member.' },
    { title: 'Expenses', desc: 'Rent, electricity, salaries, transport and maintenance, with a monthly breakdown.' },
    { title: 'Notifications', desc: 'Low stock, expiry, purchase orders, supplier payments and the daily sales summary.' },
    { title: 'Scanner', desc: 'Barcode search for medicines and QR lookup for prescriptions.' },
    { title: 'Branches', desc: 'Switch between branches of the same pharmacy from the dashboard.' },
  ],
}

const FEATURES = {
  title: <>Built for how pharmacies <em>really run</em></>,
  items: [
    { title: 'First expiry, first out', desc: 'Sales take stock from the batch that expires first. Expired batches stay off the bill.' },
    { title: 'Prescription checks', desc: 'Schedule H medicines can’t be billed without a prescription for the same patient.' },
    { title: 'GST done for you', desc: 'GST per item, discount spread before tax, and CGST/SGST on every invoice.' },
    { title: 'Credit without the diary', desc: 'Credit sales go on the customer’s account; payments clear it.' },
    { title: 'Reports the owner reads', desc: 'Daily, weekly, monthly and yearly sales, profit and loss, GST, payments, best and slow sellers.' },
    { title: 'Roles and permissions', desc: 'Choose what owners, pharmacists, cashiers and inventory managers can do.' },
    { title: 'Indian by default', desc: '₹ with lakh formatting, DD/MM/YYYY dates, UPI first.' },
    { title: 'Light and dark', desc: 'A clean, calm design that works in both themes.' },
  ],
}

const FLOW = {
  title: <>How it <em>works</em></>,
  items: [
    'Tell us about your store: branches, how you bill today, your suppliers and the medicines you stock.',
    'We set it up in your brand on a secure server and load your medicines, batches, suppliers and customers.',
    'Go live at the counter first, then purchases and reports, with training for your staff.',
  ],
}

const GALLERY = {
  title: <>Inside the <em>app</em></>,
  lead: 'Real screens from the app, shown with sample data.',
  phones: true,
  items: [
    ['dashboard', 'Dashboard'],
    ['inventory', 'Inventory'],
    ['cart', 'Billing cart'],
    ['invoice', 'GST invoice'],
    ['prescription', 'Prescription'],
    ['expiry', 'Expiry management'],
    ['purchase-order', 'Purchase order'],
    ['reports', 'Reports'],
  ].map(([file, label]) => ({ ...shot(file), label })),
}

const STORY = [
  {
    id: 'who',
    title: <>Who it’s <em>for</em></>,
    cards: [
      { title: 'Independent pharmacies', desc: 'Single medical stores that want billing, stock and expiry in one place.' },
      { title: 'Pharmacy chains', desc: 'Owners running several branches who want to see every store from one app.' },
      { title: 'Hospital pharmacies', desc: 'In-house pharmacies that dispense against doctors’ prescriptions.' },
      { title: 'Surgical and medical suppliers', desc: 'Stores that also sell equipment, first aid and surgical supplies.' },
    ],
  },
  {
    id: 'status',
    title: <>Where it <em>stands</em></>,
    lead: 'The app runs end to end on Android with sample data: billing, inventory, prescriptions, expiry, purchases, reports and settings are built and tested. It is not yet live in a pharmacy. For a store, we add the secure server, your data and the printer, SMS and payment connections during setup.',
  },
  {
    id: 'built-with',
    title: <>Built <em>with</em></>,
    lead: 'Flutter (one codebase for Android and iOS) · Material 3 design · Light and dark themes · Tested on small and large phones',
  },
]

const RELATED = [
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
  { to: '/blog/does-my-business-need-an-app', title: "Your business probably doesn't need an app", desc: 'When an app makes sense for an Indian small business, and what to build instead.' },
  { to: '/blog/how-long-software-takes', title: 'How long software actually takes', desc: 'Where software timelines really go, and a simple rule for estimates.' },
]

const FAQS = [
  { q: 'Is Vikku PMS live in a pharmacy today?', a: 'Not yet. The complete app runs on sample data so you can try every screen. We set it up for your store with a secure server and your own data.' },
  { q: 'Does it work on Android and iPhone?', a: 'Yes. It’s one app for both, built with Flutter.' },
  { q: 'How does it handle expiry?', a: 'Every medicine is stocked by batch with its expiry date. Sales use the batch that expires first, expired batches are never billed, and the expiry screen shows what expires within 30, 60 and 90 days.' },
  { q: 'Does it calculate GST?', a: 'Yes. Each medicine has its GST rate, discounts are applied before tax, and invoices show CGST and SGST.' },
  { q: 'Can customers buy on credit?', a: 'Yes. Credit sales go on the customer’s account, and you record payments as they come in.' },
  { q: 'Can I see a demo first?', a: 'Yes. Fill in the demo request form and we’ll send you the app to try with sample data.' },
]

const CLOSING = {
  title: <>Want a system like this <em>for your pharmacy?</em></>,
  text: 'Try it with sample data, then we set it up for your store.',
}

export default function ProductPharmacy() {
  return (
    <ProductLayout seo={SEO} crumb="Vikku PMS" demo="pharmacy" cta="product-pharmacy"
      hero={HERO} intro={[PROBLEM]} tabs={TABS} features={FEATURES} flow={FLOW} gallery={GALLERY} story={[MORE, ...STORY]}
      related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
