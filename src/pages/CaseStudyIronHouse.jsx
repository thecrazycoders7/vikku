import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/work/iron-house-fitness'
const IMG = '/work/iron-house-fitness'
const DESCRIPTION = 'A mobile app to run a gym from your phone: members, renewals, QR check-in, fee collection, receipts, trainers and reports. Designed and built by Vikku Labs, Hyderabad.'

const SEO = {
  title: 'Gym Management App for Indian Gyms · Iron House Fitness · Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/og.jpg`,
  jsonLd: {
    '@type': 'Article',
    headline: 'Iron House Fitness: run your whole gym from one app',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    image: `${SITE}${IMG}/og.jpg`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const ALT = {
  dashboard: 'Gym dashboard with total and active members, expiring memberships, today’s revenue and quick actions',
  'dashboard-dark': 'The same gym dashboard in dark mode',
  'members-expiring': 'Members list filtered to memberships expiring soon, with pending payments flagged',
  'member-profile': 'Member profile with plan, days left, payment status and personal details',
  'qr-checkin': 'QR scanner for checking a member in at the door, with manual search as a backup',
  'record-payment': 'Record payment form with member, plan, discount and UPI or cash',
  receipt: 'Payment receipt with the gym’s name and address, ready to share or download',
  reports: 'Reports with registrations, renewals, expired memberships and the membership mix',
}
const shot = (file) => ({ src: `${IMG}/${file}.webp`, alt: ALT[file] })

const HERO = {
  eyebrow: 'Gym management app',
  title: <>Run your whole gym from <em>one app</em></>,
  lead: 'Members, renewals, check-ins, fees and reports in one place, built for how Indian gyms really work: UPI and cash, monthly plans, peak-hour rush and WhatsApp follow-ups.',
  secondary: { href: '#features', label: 'See the features' },
  facts: [
    { value: '✓', label: 'Know who’s expiring before they leave' },
    { value: '✓', label: 'QR check-in in seconds' },
    { value: '✓', label: 'Record fees and share receipts instantly' },
  ],
  phones: [shot('dashboard'), shot('dashboard-dark')],
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  paras: [
    'Most gyms still run on a register, a notebook of phone numbers and a WhatsApp group. The owner finds out a membership expired only when the member stops coming. Fees are collected in cash and UPI with nothing tying them to a member. Nobody knows the real peak hour, which trainer is busiest, or how much is still pending this month.',
    'Iron House Fitness is our answer: one app at the front desk and in the owner’s pocket that keeps every member, visit and rupee in one place.',
  ],
}

const TABS = {
  title: <>Everything the front desk <em>needs</em></>,
  items: [
    { label: 'Dashboard', title: 'The day at a glance', desc: 'Open the app and see the day at a glance.', points: ['Total members, active members, memberships expiring this week and today’s revenue', 'Quick actions: add member, record payment, mark attendance, create a plan', 'Membership overview: active, expired, pending renewals, new this month', 'Today’s attendance by hour, with the peak hour highlighted', 'Six-month revenue trend, split into membership sales and personal training', 'Live feed of recent activity: new joins, renewals, payments, check-ins'], ...shot('dashboard') },
    { label: 'Members', title: 'Every member’s full story on one screen', desc: 'Search by name, phone or member ID, and filter by active, expiring soon, expired, pending payment or personal training.', points: ['Plan, days left, personal details and emergency contact', 'Fitness goals with start weight, current weight and body fat', 'Attendance and payment history per member', 'One tap to call, renew, edit or record a payment', 'Add new members with a validated form'], ...shot('member-profile') },
    { label: 'Attendance', title: 'Check members in at the door in seconds', desc: 'Scan a member’s QR code, or search and check in manually.', points: ['Shows the plan, days left and pending dues before confirming', 'Warns the front desk when a member has dues to collect', 'Today’s list of who is inside and who has checked out, with time spent', 'Daily, weekly and monthly attendance charts and peak gym hours'], ...shot('qr-checkin') },
    { label: 'Payments', title: 'Every rupee tied to a member', desc: 'Today’s collection, monthly revenue, pending dues and total transactions, with collection split by UPI, cash, card and bank transfer.', points: ['Filter by paid, pending and failed', 'Record a payment: pick the member and plan, apply a discount, choose the method', 'Branded receipt with the gym’s name and address, ready to download or share', 'Send a payment link to members with pending dues'], ...shot('record-payment') },
    { label: 'Reports', title: 'Numbers the owner actually needs', desc: 'Daily, weekly and monthly views of the whole business.', points: ['New registrations, renewals and expired memberships', 'Revenue by plan and payment collection', 'Membership mix: how many members are on each plan', 'Training sessions and trainer performance'], ...shot('reports') },
  ].map(t => ({ ...t, img: t.src, phone: true })), // the tab panel reads `img`, not `src`
}

const MORE = {
  id: 'more',
  title: <>Plans, trainers, workouts <em>and staff</em></>,
  cards: [
    { title: 'Membership plans', desc: 'Monthly, quarterly, annual or custom plans with price, duration and included features.' },
    { title: 'Trainers', desc: 'Profiles, assigned members, training schedule and performance.' },
    { title: 'Workouts', desc: 'Workout programmes with exercises, level and goal, assigned to members, with progress tracking.' },
    { title: 'Staff', desc: 'Front desk, cleaning and management staff with roles and contact details.' },
  ],
}

const FEATURES = {
  title: <>Built for how gyms <em>really run</em></>,
  items: [
    { title: 'Renewal radar', desc: 'See every membership expiring in the next 7 days and follow up before the member walks away.' },
    { title: 'QR check-in', desc: 'Members scan in at the door, and the front desk sees dues and days left on the spot.' },
    { title: 'Fees without the mess', desc: 'UPI, cash, card or bank transfer recorded against the right member, with a receipt every time.' },
    { title: 'Peak-hour insight', desc: 'Know your busiest hours and plan trainers and floor staff around them.' },
    { title: 'Owner’s pocket view', desc: 'Today’s revenue, check-ins and pending dues from anywhere.' },
    { title: 'Light and dark mode', desc: 'Easy on the eyes at a 5 AM opening or a 10 PM close.' },
    { title: 'Your brand', desc: 'The app carries your gym’s name, logo and colours, not ours.' },
    { title: 'Indian by default', desc: '₹ with lakh formatting, Indian phone numbers, UPI first.' },
  ],
}

const FLOW = {
  title: <>How it <em>works</em></>,
  items: [
    'Tell us about your gym: plans, fees, timings, trainers and how you collect payments today.',
    'We set it up in your brand: your logo and colours, your plans, and your existing member list imported.',
    'Go live at the front desk: Android and iOS app for the owner and staff, with training for your team.',
  ],
}

const GALLERY = {
  title: <>Inside the <em>app</em></>,
  lead: 'Screens from the app, shown with sample data.',
  phones: true,
  items: [
    ['dashboard', 'Dashboard'],
    ['members-expiring', 'Members expiring soon'],
    ['member-profile', 'Member profile'],
    ['qr-checkin', 'QR check-in'],
    ['record-payment', 'Record a payment'],
    ['receipt', 'Receipt'],
    ['reports', 'Reports'],
    ['dashboard-dark', 'Dark mode'],
  ].map(([file, label]) => ({ ...shot(file), label })),
}

const STORY = [
  {
    id: 'who',
    title: <>Who it’s <em>for</em></>,
    cards: [
      { title: 'Independent gyms', desc: 'Independent gyms and fitness studios.' },
      { title: 'Gym chains', desc: 'Multi-branch gym chains.' },
      { title: 'Studios and boxes', desc: 'CrossFit boxes, yoga and dance studios with memberships.' },
      { title: 'Academies and clubs', desc: 'Sports academies and clubs with monthly fees.' },
    ],
  },
  {
    id: 'built-with',
    title: <>Built <em>with</em></>,
    lead: 'Flutter (one codebase for Android and iOS) · Material 3 design · Light and dark themes · Works on small and large phones',
  },
]

const RELATED = [
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
  { to: '/blog/does-my-business-need-an-app', title: "Your business probably doesn't need an app", desc: 'When an app makes sense for an Indian small business, and what to build instead.' },
  { to: '/blog/how-long-software-takes', title: 'How long software actually takes', desc: 'Where software timelines really go, and a simple rule for estimates.' },
]

const FAQS = [
  { q: 'Is this a ready app or a custom build?', a: 'It’s a complete gym app we set up in your gym’s brand. We change plans, fields and screens to match how your gym works.' },
  { q: 'Does it work on Android and iPhone?', a: 'Yes. It’s one app for both, built with Flutter.' },
  { q: 'Can members check in with a QR code?', a: 'Yes. Each member gets a QR code, and the front desk scans it from the app. Manual check-in by name or phone is always there as a backup.' },
  { q: 'Can it send renewal and payment reminders?', a: 'Yes. Reminders by SMS or WhatsApp are set up during onboarding, so expiring and pending members get a nudge automatically.' },
  { q: 'Which payment methods does it handle?', a: 'UPI, cash, card and bank transfer. Every payment is recorded against a member with a receipt, and online payment links can be connected to your payment gateway.' },
  { q: 'Can I move my existing members into the app?', a: 'Yes. Send us your register or Excel sheet and we import it during setup.' },
  { q: 'Can I use it for more than one branch?', a: 'Yes. Tell us how many branches you have and we set up the app to match.' },
  { q: 'Can I see a demo first?', a: 'Yes. Fill in the demo request form and we’ll send you a live demo link.' },
]

const CLOSING = {
  title: <>Want an app like this <em>for your gym?</em></>,
  text: 'See it working with sample data, then we set it up in your brand.',
}

export default function CaseStudyIronHouse() {
  return (
    <ProductLayout seo={SEO} crumb="Iron House Fitness" parent={{ to: '/work', label: 'Work' }} demo="gym" cta="case-iron-house"
      hero={HERO} intro={[PROBLEM]} tabs={TABS} features={FEATURES} flow={FLOW} gallery={GALLERY} story={[MORE, ...STORY]}
      related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
