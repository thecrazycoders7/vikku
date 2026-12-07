import { Link } from 'react-router-dom'
import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/nivasa-ai'
const IMG = '/products/nivasa-ai'
const DESCRIPTION = 'Nivasa is an AI receptionist and CRM for real estate agencies in Andhra Pradesh and Telangana. It answers buyers in Telugu, Tanglish, English and Hindi, recommends real listings and books site visits.'

const SEO = {
  title: 'AI Receptionist for Real Estate Agencies · Nivasa AI · Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/dashboard.webp`,
  jsonLd: {
    '@type': 'Article',
    headline: 'Nivasa AI: an AI receptionist that turns property enquiries into site visits',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    image: `${SITE}${IMG}/dashboard.webp`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const HERO = {
  eyebrow: 'Product · AI receptionist for real estate',
  title: <>Every property enquiry answered, <em>in Telugu too</em></>,
  lead: 'Nivasa answers buyers on the phone, WhatsApp and your website, recommends listings from your own records, books site visits with the right consultant and keeps every lead in one CRM.',
  secondary: { href: '#screens', label: 'See the app' },
  facts: [
    { value: '4', label: 'languages: Telugu, Tanglish, English, Hindi' },
    { value: '3', label: 'channels: phone, WhatsApp, website' },
    { value: '15', label: 'actions the AI can take, like booking a visit' },
  ],
  img: `${IMG}/dashboard.webp`,
  alt: 'Nivasa dashboard with enquiries, qualified and hot leads, calls answered, site visits and the lead funnel',
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  lead: 'Property buyers call when it suits them, and an agency loses the lead the moment nobody picks up.',
  cards: [
    { title: 'Missed calls are missed buyers', desc: 'Consultants are out on site visits, the office closes at seven, and enquiries come in at night and on Sundays.' },
    { title: 'Buyers think in Telugu', desc: 'Callers switch between Telugu and English in one sentence. A script in English alone loses them.' },
    { title: 'Leads scattered everywhere', desc: 'Calls, WhatsApp, portal enquiries and walk-ins live in different phones and notebooks, so follow-ups slip.' },
    { title: 'Wrong answers cost trust', desc: 'Quoting a sold-out flat or a wrong price hurts more than not answering. The receptionist has to stick to the records.' },
  ],
}

const TABS = {
  title: <>One receptionist, <em>one CRM</em></>,
  items: [
    { label: 'AI receptionist', title: 'Answers like your best front-desk person', desc: 'The AI talks to buyers in their language, works out what they want, suggests matching properties and books the visit, then writes a summary for your team.', points: ['Telugu, Tanglish, English and Hindi in one conversation', 'Recommends only real listings from your records', 'Your team can take over any conversation'], img: `${IMG}/conversation.webp`, alt: 'A Telugu phone conversation where the AI books a site visit, with a summary of the call' },
    { label: 'Leads', title: 'Every enquiry becomes a scored lead', desc: 'Requirements, budget, source, stage and next follow-up for every buyer, from every channel, in one list or a pipeline board.', points: ['Lead score from what the buyer said', 'Auto-assigned by area and workload', 'Duplicate leads merged'], img: `${IMG}/leads.webp`, alt: 'Leads list with score, requirement, budget, stage, source and assigned consultant' },
    { label: 'Properties', title: 'The listings the AI is allowed to sell', desc: 'Projects, plots and rentals with prices, units available and RERA status. The AI recommends only from these records, so keeping them current keeps answers right.', points: ['Availability and status updates in one tap', 'Photos, brochures and CSV import', 'RERA status on every listing'], img: `${IMG}/properties.webp`, alt: 'Property list with type, location, price, availability and RERA status' },
    { label: 'Setup', title: 'Your receptionist, your way', desc: 'Name it, set its personality and greetings in each language, choose who calls transfer to, and test it from the same screen.', points: ['Greetings in Telugu, English and Hindi', 'Transfer number for live hand-over', 'Test chat before going live'], img: `${IMG}/receptionist.webp`, alt: 'AI receptionist settings with name, personality, languages, greetings and a test chat' },
    { label: 'Analytics', title: 'See what buyers are asking for', desc: 'Conversations, leads, visits booked by the AI, property popularity, languages used and agent performance, all from live data.', points: ['What customers asked and in which language', 'Most recommended properties', 'Agent performance and conversion'], img: `${IMG}/analytics.webp`, alt: 'Analytics with call volume, property popularity, languages, site visits and agent performance' },
  ],
}

const FEATURES = {
  title: <>Built for how property is <em>sold here</em></>,
  items: [
    { title: 'Telugu first', desc: 'Understands Telugu, Tanglish, English and Hindi, and replies in the language the buyer uses.' },
    { title: 'No made-up listings', desc: 'Recommendations come only from your property records, with real prices and availability.' },
    { title: 'Site visits booked', desc: 'Finds a free slot with the consultant for that area and sends a WhatsApp confirmation.' },
    { title: 'Human takeover', desc: 'Your team can watch live conversations and step in at any point.' },
    { title: 'Follow-ups that respect people', desc: 'Automatic follow-ups honour consent and opt-outs, stay quiet from 9 PM to 9 AM and cap how many go out each week.' },
    { title: 'Answers from your documents', desc: 'Questions on approvals, RERA and amenities are answered from your knowledge base, "as per records".' },
    { title: 'Missed-call callback', desc: 'If a call drops or can’t be transferred, it becomes a callback task for the team.' },
    { title: 'Each agency’s data kept apart', desc: 'Roles for owners, managers, consultants and reception, with every agency’s data isolated in the database.' },
  ],
}

const FLOW = {
  title: <>From a phone call to a <em>site visit</em></>,
  items: [
    'A buyer calls, messages on WhatsApp or chats on your website, in Telugu or English.',
    'The AI picks out the requirement: flat or plot, BHK, area and budget.',
    'It recommends matching properties from your records and answers questions from your documents.',
    'It books a site visit with the consultant for that area in a free slot, and sends a WhatsApp confirmation.',
    'The lead lands in the CRM with a summary, a score and the next follow-up already set.',
  ],
}

const GALLERY = {
  title: <>Inside <em>Nivasa</em></>,
  lead: 'Screens from the demo agency, with fictional listings and leads.',
  items: [
    ['dashboard', 'Dashboard', 'Dashboard with enquiries, leads, calls answered, site visits and the lead funnel'],
    ['conversations', 'Conversations', 'Every call, WhatsApp chat and website chat with its summary'],
    ['conversation', 'A Telugu call', 'A Telugu phone conversation where the AI books a site visit'],
    ['leads', 'Leads', 'Leads list with score, requirement, budget, stage and consultant'],
    ['properties', 'Properties', 'Property list with price, availability and RERA status'],
    ['receptionist', 'Receptionist setup', 'AI receptionist settings and test chat'],
    ['analytics', 'Analytics', 'Analytics with call volume, property popularity, languages and agent performance'],
  ].map(([file, label, alt]) => ({ src: `${IMG}/${file}.webp`, label, alt })),
}

const STORY = [
  {
    id: 'engine',
    title: <>The same engine as our <em>hospital receptionist</em></>,
    lead: 'Nivasa reuses the AI engine behind the Vikku AI Receptionist for hospitals, retrained for property: requirements instead of symptoms, listings instead of doctors, and site visits instead of appointments.',
    after: <p className="lead pp-para"><Link to="/products/hospital-receptionist">See the AI receptionist for hospitals</Link></p>,
  },
  {
    id: 'status',
    title: <>Where it <em>stands</em></>,
    lead: 'The web app, AI and CRM are live, running a demo agency with fictional listings. No real agency uses it yet.',
    paras: ['The phone line runs on a trial telephony account, and WhatsApp needs approved message templates from Meta before it can message real buyers. Subscription payments and Google Calendar sync are not built yet.'],
  },
]

const RELATED = [
  { to: '/blog/why-chatbots-annoy-customers', title: 'Why chatbots annoy customers', desc: 'What makes an AI assistant helpful instead of a wall between you and your customers.' },
  { to: '/blog/what-ai-cannot-do', title: 'What AI can’t do for your business', desc: 'Where AI falls short, and where a person still needs to step in.' },
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
]

const FAQS = [
  { q: 'What is Nivasa?', a: 'An AI receptionist and CRM for real estate agencies and builders. It answers buyers on the phone, WhatsApp and your website, recommends your listings, books site visits and keeps every lead in one place.' },
  { q: 'Does it really understand Telugu?', a: 'Yes. It understands and replies in Telugu, Tanglish (Telugu mixed with English), English and Hindi, and follows the buyer when they switch.' },
  { q: 'Can it make up a price or a listing?', a: 'No. It recommends only properties in your records, with the prices and availability you set, and answers approval questions from your own documents.' },
  { q: 'What happens when a buyer wants a person?', a: 'The call is transferred to the assigned consultant or your office number. If nobody can take it, it becomes a callback task.' },
  { q: 'Is it live with agencies today?', a: 'Not yet. It runs a demo agency with fictional listings. Connecting your phone number and WhatsApp is part of setting it up for your agency.' },
  { q: 'Can I see a demo?', a: 'Yes. Request a live demo and we will send you a link to the demo agency.' },
]

const CLOSING = {
  title: <>Stop losing buyers to <em>missed calls</em></>,
  text: 'See Nivasa answer a Telugu enquiry and book a site visit, then we set it up for your agency.',
}

export default function ProductNivasa() {
  return (
    <ProductLayout seo={SEO} crumb="Nivasa AI" demo="realestate" cta="product-nivasa"
      hero={HERO} intro={[PROBLEM]} tabs={TABS} features={FEATURES} flow={FLOW} gallery={GALLERY} story={STORY}
      related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
