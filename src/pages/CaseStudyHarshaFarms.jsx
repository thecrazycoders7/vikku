import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/harsha-farms'
const IMG = '/products/harsha-farms'
const DESCRIPTION = 'Harsha Farms is a pre-launch Flutter app that runs a daily milk delivery business, with subscriptions, routes and billing for customers, delivery partners, vendors and administrators.'

const SEO = {
  title: 'Harsha Farms Case Study: Dairy Delivery App | Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  jsonLd: {
    '@type': 'Article',
    headline: 'Harsha Farms: one app for a daily milk delivery business',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const phone = (file, alt) => ({ src: `${IMG}/${file}.webp`, alt })

const HERO = {
  eyebrow: 'Case study · Dairy subscription and delivery',
  title: <>One app for a <em>daily milk delivery business</em></>,
  lead: 'Harsha Farms is a working, pre-launch mobile platform that runs a daily milk delivery business from one app, for customers, delivery partners, vendors and administrators.',
  secondary: { href: '#screens', label: 'See the app' },
  facts: [
    { value: '4', label: 'roles in one app' },
    { value: '1', label: 'Flutter codebase for Android and iOS' },
    { value: '38', label: 'automated tests' },
  ],
  phones: [
    phone('home', "Customer home showing today's delivery, delivery code and offers"),
    phone('partner-today', 'Delivery partner screen with the next stop and instructions'),
    phone('vendor-dashboard', 'Vendor dashboard with orders, milk needed and revenue'),
  ],
}

const AT_A_GLANCE = {
  id: 'glance',
  title: <>At a <em>glance</em></>,
  cards: [
    { title: 'Product', desc: 'Dairy subscription and delivery platform' },
    { title: 'Platform', desc: 'Flutter, one codebase for Android and iOS' },
    { title: 'Users', desc: 'Customers, delivery partners, vendors, administrators' },
    { title: 'Size', desc: 'About 7,500 lines of Dart in the app, plus 38 automated tests' },
    { title: 'Status', desc: 'Runs on Android with sample data; not launched, so no customer or revenue results yet' },
  ],
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  lead: "Milk repeats every day, and every household's schedule is different, so a normal shopping app can't run this business.",
  paras: [
    'One family wants a litre of cow milk each morning, buffalo milk each evening and curd on alternate days. They travel, skip a Sunday, or double an order for guests. Each change has to reach the right vendor and delivery partner before a nightly cutoff.',
    'The business needs those small decisions turned into exact daily quantities, routes and charges, with no double orders and no missed changes.',
  ],
}

const TABS = {
  title: <>One app, <em>four jobs</em></>,
  lead: 'One app gives each role the tools for its own job, and all four work from the same schedule.',
  items: [
    { label: 'Customer', title: 'Milk on a schedule that fits the household', desc: 'Shop and cart, flexible subscriptions, pause and vacation mode, a delivery calendar, a prepaid wallet or monthly billing, offers and complaints.', points: ['Subscriptions with pause and vacation mode', 'Delivery calendar with the nightly cutoff', 'Prepaid wallet or monthly billing'], img: `${IMG}/subscriptions.webp`, alt: 'Subscriptions screen with quantity controls and pause buttons', phone: true },
    { label: 'Delivery partner', title: 'Every stop, in order', desc: 'The route in stop order, a consolidated load sheet, customer instructions, a code check at the door, missed-delivery reporting and history.', points: ['Route and load sheet', 'One code per household at the door', 'Missed-delivery reporting'], img: `${IMG}/partner-routes.webp`, alt: 'Delivery partner load sheet and stops in order', phone: true },
    { label: 'Vendor', title: "Tomorrow's milk, worked out tonight", desc: "Tomorrow's requirement, stock shortages, inventory, procurement, suppliers, pricing, cutoffs, holidays and complaint refunds.", points: ["Tomorrow's requirement", 'Inventory and suppliers', 'Cutoffs and holidays'], img: `${IMG}/vendor-inventory.webp`, alt: 'Vendor inventory with stock levels and suppliers', phone: true },
    { label: 'Administrator', title: 'The whole business in numbers', desc: 'Monthly recurring revenue, active and paused subscriptions, milk volume, churn, failed payments, partner performance and vendor approvals.', points: ['Recurring revenue and churn', 'Active and paused subscriptions', 'Partner performance'], img: `${IMG}/admin-analytics.webp`, alt: 'Admin analytics with revenue, milk volume and churn', phone: true },
  ],
}

const FLOW = {
  title: <>How a day <em>moves</em></>,
  items: [
    'Each subscription follows its own rule: daily, alternate days, chosen weekdays or every few days.',
    "Customers can change any day until the vendor's cutoff, such as 10 PM for Harsha Farms.",
    "At the cutoff, the engine applies quantity changes, skips, pauses and holidays, then creates the day's orders.",
    'Prepaid wallets are charged. If stock or money runs short, the order is held and released automatically once that is fixed.',
    "Orders flow into each partner's route and load sheet. One code per household confirms the whole drop at the door.",
    'Delivered orders close into monthly invoices, and missed prepaid deliveries are refunded to the wallet.',
  ],
}

const GALLERY = {
  title: <>Inside the <em>app</em></>,
  lead: 'Screens for all four roles, shown with sample data.',
  phones: true,
  items: [
    ['sign-in', 'Sign-in', 'Sign-in screen with role tabs and demo accounts'],
    ['home', 'Customer home', "Customer home showing today's delivery, delivery code and offers"],
    ['shop', 'Shop', 'Shop screen with milk products and prices'],
    ['subscriptions', 'Subscriptions', 'Subscriptions screen with quantity controls and pause buttons'],
    ['calendar', 'Delivery calendar', 'Delivery calendar with the nightly cutoff notice'],
    ['wallet', 'Wallet', 'Wallet screen with balance, add money and spending'],
    ['partner-today', 'Partner: today', 'Delivery partner screen with the next stop and instructions'],
    ['partner-routes', 'Partner: routes and load sheet', 'Delivery partner load sheet and stops in order'],
    ['vendor-dashboard', 'Vendor dashboard', 'Vendor dashboard with orders, milk needed and revenue'],
    ['vendor-inventory', 'Vendor inventory', 'Vendor inventory with stock levels and suppliers'],
    ['admin-overview', 'Admin overview', 'Admin overview with recurring revenue and subscriptions'],
    ['admin-analytics', 'Admin analytics', 'Admin analytics with revenue, milk volume and churn'],
  ].map(([file, label, alt]) => ({ src: `${IMG}/${file}.webp`, label, alt })),
}

const STORY = [
  {
    id: 'decisions',
    title: <>Key <em>decisions</em></>,
    lead: 'Four decisions shaped the build, and each one traded a little flexibility for fewer ways to go wrong.',
    cards: [
      { title: 'Flutter instead of Swift', desc: 'One codebase for Android and iOS. The first version was a Swift build, which was retired. iOS builds still need Xcode or a cloud Mac.' },
      { title: 'One order per subscription per day', desc: "An order's ID is its subscription and day, and each subscription records how far it has been generated. The automation can run any number of times without creating or charging an order twice." },
      { title: "Cutoffs follow the city's time zone", desc: "A phone's clock should not decide when a day locks. Tests confirm the cutoff follows the city, not the device." },
      { title: 'Cart built on the same engine', desc: 'Checkout creates one-time subscriptions with a locked price, charged the evening before. Charging, orders and refunds need no second code path.' },
    ],
  },
  {
    id: 'design',
    title: <><em>Design</em></>,
    lead: 'The brand is designed to feel like a premium Indian dairy, not a generic delivery app.',
    cards: [
      { title: 'Identity', desc: 'Deep forest green, warm milk white and soft gold, with Fraunces for headings and DM Sans for information.' },
      { title: 'Design system', desc: 'Shared colour, type, spacing and motion tokens plus reusable components keep all four roles feeling like one product.' },
      { title: 'Built for the job', desc: 'Customer screens are photo-led, while partner screens use large targets and big text for use outdoors.' },
      { title: 'Motion', desc: 'A milk bottle fills when an order is placed, the product flies into the cart, and a gold burst marks a finished route.' },
    ],
  },
  {
    id: 'testing',
    title: <><em>Testing</em></>,
    lead: 'The project has 38 automated tests, and 37 passed on the latest run on 31 October 2026.',
    paras: [
      "The one failure is a calendar test that taps tomorrow on the current month's grid. On the last day of a month, tomorrow is on the next page, so the test can't find it. The problem is in the test's date assumption, not in the delivery logic.",
      "Four engine tests cover the rules that cost money when they break, including generation, cutoffs, wallet charges, refunds and billing. Interface tests drive sign-up, subscribing, checkout and the code check at delivery, then check each role's main screens at four screen sizes and with large system text.",
    ],
  },
  {
    id: 'status',
    title: <>Status and <em>next steps</em></>,
    lead: 'Harsha Farms works end to end on one device, but it needs a backend before real customers can use it.',
    paras: ['Data is stored on the device as JSON, and sign-in uses demo accounts. Payments always approve through a simulated gateway, and the scheduler runs inside the app. Push notifications and QR scanning are not built.'],
    steps: [
      'Connect a cloud backend for real accounts, shared data and a server-side scheduler.',
      'Add phone sign-in and live payments through a gateway such as Razorpay.',
      'Complete the iOS build.',
    ],
  },
]

const BAND = {
  title: <>Planning a subscription or <em>delivery app?</em></>,
  text: "Tell us how your business runs today, and we'll show you what one app could look like.",
}

const RELATED = [
  { to: '/blog/does-my-business-need-an-app', title: "Your business probably doesn't need an app", desc: 'When an app makes sense for an Indian small business, and what to build instead.' },
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
  { to: '/blog/how-long-software-takes', title: 'How long software actually takes', desc: 'Where software timelines really go, and a simple rule for estimates.' },
]

const FAQS = [
  { q: 'What is Harsha Farms?', a: 'A mobile app that runs a daily milk delivery business: subscriptions, nightly cutoffs, routes, wallets and monthly billing, for customers, delivery partners, vendors and administrators.' },
  { q: 'Which phones does it run on?', a: 'It is built in Flutter, one codebase for Android and iOS. It runs on Android today; the iOS build still needs to be completed.' },
  { q: 'Is it live?', a: 'Not yet. It works end to end on one device with sample data and needs a cloud backend, phone sign-in and live payments before real customers can use it.' },
  { q: 'How are subscriptions turned into daily orders?', a: "At each vendor's nightly cutoff, the app applies quantity changes, skips, pauses and holidays, creates the day's orders and charges prepaid wallets, without ever creating or charging an order twice." },
  { q: 'Can you build something like this for my business?', a: 'Yes. Book a free consultation, tell us how your business runs today, and we will show you what an app could look like.' },
]

const CLOSING = {
  title: <>Planning a subscription or <em>delivery app?</em></>,
  text: "Book a free consultation. Tell us how your business runs today, and we'll show you what one app could look like.",
}

export default function CaseStudyHarshaFarms() {
  return (
    <ProductLayout seo={SEO} crumb="Harsha Farms" cta="case-harsha-farms"
      hero={HERO} intro={[AT_A_GLANCE, PROBLEM]} tabs={TABS} flow={FLOW} gallery={GALLERY} story={STORY}
      band={BAND} related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
