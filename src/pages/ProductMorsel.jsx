import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/morsel'
const IMG = '/products/morsel'
const DESCRIPTION = 'Morsel is a food delivery app with three apps in one: Diner for ordering, Kitchen for running service and the menu, and Rider for deliveries. Designed and built by Vikku Labs, Hyderabad.'

const SEO = {
  title: 'Food Delivery App for Restaurants and Cloud Kitchens · Morsel · Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/restaurant.webp`,
  jsonLd: {
    '@type': 'Article',
    headline: 'Morsel: one food delivery app for diners, kitchens and riders',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const ALT = {
  roles: 'Start screen where you choose to enter as a diner, kitchen or rider',
  customer: 'Diner home with search and tonight’s featured biryani offer',
  restaurant: 'Restaurant page with rating, delivery time, distance and the cart bar',
  cart: 'Checkout with two dishes, the delivery address and the place order button',
  order: 'Order placed confirmation with the order number and arrival time',
  owner: 'Kitchen overview with new orders waiting, today’s revenue, orders and rating',
  'owner-menu': 'Menu studio with dishes, bestseller tags and on/off switches',
  'owner-analytics': 'Kitchen analytics with daily revenue, returning customers and peak-hour orders',
  rider: 'New delivery request for the rider with earnings, distance, time and a countdown',
  'rider-active': 'Rider delivery screen with the route map and step-by-step instructions',
}
const shot = (file) => ({ src: `${IMG}/${file}.webp`, alt: ALT[file] })

const HERO = {
  eyebrow: 'Product · Food delivery app',
  title: <>One table, three apps, <em>one order</em></>,
  lead: 'Morsel is a food delivery app for restaurants, cloud kitchens and local delivery businesses: diners order, the kitchen runs service, and riders deliver, all from one shared order.',
  secondary: { href: '#screens', label: 'See the app' },
  facts: [
    { value: '3', label: 'apps: Diner, Kitchen and Rider' },
    { value: '1', label: 'order, seen live by all three' },
    { value: 'Android', label: 'app, ready to set up in your brand' },
  ],
  phones: [shot('restaurant'), shot('owner'), shot('rider-active')],
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  lead: 'Restaurants that rely on delivery aggregators pay a commission on every order and never own the customer.',
  cards: [
    { title: 'Commission on every order', desc: 'Aggregators take a cut of each bill, so the busiest nights are not always the most profitable.' },
    { title: 'Customers you don’t own', desc: 'The diner belongs to the platform. You can’t reach them with your own offers or loyalty.' },
    { title: 'Three tools that don’t talk', desc: 'Orders on a tablet, the menu on a portal and riders on the phone means delays and mistakes.' },
  ],
}

const TABS = {
  title: <>Three apps, <em>one kitchen</em></>,
  items: [
    { label: 'Diner', title: 'Ordering that feels like your restaurant', desc: 'Diners discover kitchens, browse dishes with photos, add to the cart and check out in a few taps, then track the order.', points: ['Search by dish, cuisine or craving', 'Offers and coupon codes', 'Saved addresses and order history'], ...shot('restaurant') },
    { label: 'Checkout', title: 'From cart to kitchen in seconds', desc: 'The cart shows every dish with its options, the delivery address and the total, and the order reaches the kitchen the moment it’s placed.', points: ['Dish options like portion and spice level', 'Delivery address picker', 'Order confirmation with arrival time'], ...shot('cart') },
    { label: 'Kitchen', title: 'Run service from one screen', desc: 'New orders, revenue, active orders and ratings at a glance, with a switch to pause new orders when the kitchen is full.', points: ['Order board from new to ready', 'Accepting-orders switch', 'Daily revenue and order value'], ...shot('owner') },
    { label: 'Menu', title: 'Menu changes go live instantly', desc: 'Add dishes, set prices and add-ons, mark bestsellers and switch items off when they sell out, and the diner app updates straight away.', points: ['Dishes, add-ons and categories', 'Sold-out switch per dish', 'Offers managed from the kitchen'], ...shot('owner-menu') },
    { label: 'Rider', title: 'Every delivery, step by step', desc: 'Riders see each request with earnings, distance and time, accept it before the countdown ends, and follow the route from pickup to drop.', points: ['Requests with a countdown', 'Route map and step-by-step delivery', 'Earnings and payout history'], ...shot('rider-active') },
  ].map(t => ({ ...t, img: t.src, phone: true })),
}

const FEATURES = {
  title: <>Built for <em>Indian kitchens</em></>,
  items: [
    { title: 'One live order', desc: 'An order placed by a diner appears on the kitchen board and as a rider request at once.' },
    { title: 'Your brand, not a marketplace', desc: 'Your name, colours and dishes. The customers and their data are yours.' },
    { title: 'Craving-first discovery', desc: 'Diners search for “smash burgers” or “biryani” and see the dishes, not just restaurant names.' },
    { title: 'Kitchen in control', desc: 'Pause new orders, switch off sold-out dishes and change prices without calling anyone.' },
    { title: 'Rider-friendly', desc: 'Large buttons, a slide-to-confirm at every step and a clear route for use on the road.' },
    { title: 'Numbers that matter', desc: 'Daily revenue, returning customers, cancellation rate and peak-hour orders, with CSV export.' },
    { title: 'Offers built in', desc: 'Percentage offers and coupon codes set by the kitchen and shown to diners.' },
    { title: 'Indian by default', desc: '₹ pricing, veg and non-veg marks, and Indian addresses and phone numbers.' },
  ],
}

const FLOW = {
  title: <>How an order <em>moves</em></>,
  items: [
    'A diner picks dishes, chooses options and places the order.',
    'The order lands on the kitchen board, where staff accept it and move it from preparing to ready.',
    'Nearby riders get a delivery request with earnings, distance and a countdown to accept.',
    'The rider follows the route to the restaurant, picks up and slides to confirm each step.',
    'The diner tracks the order until it reaches the door.',
  ],
}

const GALLERY = {
  title: <>Inside <em>Morsel</em></>,
  lead: 'Screens from the app, shown with sample restaurants and orders.',
  phones: true,
  items: [
    ['roles', 'Choose your app'],
    ['customer', 'Diner home'],
    ['restaurant', 'Restaurant'],
    ['cart', 'Checkout'],
    ['order', 'Order placed'],
    ['owner', 'Kitchen overview'],
    ['owner-menu', 'Menu studio'],
    ['owner-analytics', 'Kitchen analytics'],
    ['rider', 'Delivery request'],
    ['rider-active', 'Delivery in progress'],
  ].map(([file, label]) => ({ ...shot(file), label })),
}

const STORY = [
  {
    id: 'who',
    title: <>Who it’s <em>for</em></>,
    cards: [
      { title: 'Restaurant chains', desc: 'Their own ordering app for every outlet, without an aggregator in the middle.' },
      { title: 'Cloud kitchens', desc: 'Direct orders from your own app, with one board for the whole kitchen.' },
      { title: 'Local delivery startups', desc: 'A ready diner, kitchen and rider app to launch in a city or neighbourhood.' },
      { title: 'Caterers and tiffin services', desc: 'Regular customers ordering directly, with riders managed in the same app.' },
    ],
  },
  {
    id: 'status',
    title: <>Where it <em>stands</em></>,
    lead: 'Morsel is a working design prototype with sample restaurants and orders, packaged as an Android app.',
    paras: ['Orders, menus and riders work end to end on one device. Online payments, live maps and rider GPS are connected when we set it up for a business, and the iOS build needs to be completed.'],
  },
]

const RELATED = [
  { to: '/blog/does-my-business-need-an-app', title: "Your business probably doesn't need an app", desc: 'When an app makes sense for an Indian small business, and what to build instead.' },
  { to: '/blog/scaling-to-multiple-locations', title: 'Scaling to multiple locations', desc: 'What changes in your systems when you open a second or third outlet.' },
  { to: '/blog/custom-software-vs-off-the-shelf', title: 'Custom software or off the shelf?', desc: 'How to decide between building your own and buying a ready tool.' },
]

const FAQS = [
  { q: 'What is Morsel?', a: 'A food delivery app with three parts: Diner for ordering, Kitchen for running service and the menu, and Rider for deliveries. All three work from the same order.' },
  { q: 'Is it a marketplace like the big delivery apps?', a: 'No. Morsel is set up in your brand for your restaurant, chain or cloud kitchen, so the customers and their orders are yours.' },
  { q: 'Does it work on Android and iPhone?', a: 'It runs on Android today. The iPhone build is completed when we set it up for your business.' },
  { q: 'Can it take online payments?', a: 'The prototype uses sample payments. When we set it up for you, we connect a payment gateway such as Razorpay.' },
  { q: 'Can I use my own riders?', a: 'Yes. Your riders use the Rider app to accept requests and deliver, and you see every delivery from the kitchen.' },
  { q: 'Can I see a demo?', a: 'Yes. Request a live demo and we will send you the Android app or a walkthrough.' },
]

const CLOSING = {
  title: <>Want your own <em>delivery app?</em></>,
  text: 'See Morsel take an order from diner to door, then we set it up in your brand.',
}

export default function ProductMorsel() {
  return (
    <ProductLayout seo={SEO} crumb="Morsel" demo="food" cta="product-morsel"
      hero={HERO} intro={[PROBLEM]} tabs={TABS} features={FEATURES} flow={FLOW} gallery={GALLERY} story={STORY}
      related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
