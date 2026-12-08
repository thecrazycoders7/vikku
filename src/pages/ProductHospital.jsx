import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/hospital-management-system'
const IMG = '/products/hospital-management-system'
const DESCRIPTION = 'Vikku HMS is a hospital management app for Android and iOS: patients, appointments, OPD queue, admissions and beds, medical records, prescriptions, pharmacy, lab, billing, staff and emergency, with a separate view for every role. Designed and built by Vikku Labs, Hyderabad.'

const SEO = {
  title: 'Hospital Management System App · Vikku HMS · Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/og.jpg`,
  jsonLd: {
    '@type': 'Article',
    headline: 'Vikku HMS: run the whole hospital from one app',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    image: `${SITE}${IMG}/og.jpg`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const ALT = {
  dashboard: 'Hospital admin dashboard with patients, appointments, admitted patients, free beds, revenue and emergency cases',
  doctor: 'Doctor dashboard with the patient now in consultation, a Call next button and today’s schedule',
  opd: 'OPD queue with token numbers, assigned doctor and waiting time for each patient',
  beds: 'Bed map of a ward, each bed coloured by status: available, occupied, reserved, cleaning or maintenance',
  vitals: 'Medical history tab with latest vitals and a blood pressure trend chart',
  pharmacy: 'Pharmacy alerts for low-stock medicines and batches that are expired or expiring soon',
  lab: 'Lab report waiting for a second person to approve it before release to the patient',
  invoice: 'Tax invoice with services, GST, part payment and the balance due',
  'patient-home': 'Patient app home with the next appointment, payment due and latest lab reports',
}
const shot = (file) => ({ src: `${IMG}/${file}.webp`, alt: ALT[file] })

const HERO = {
  eyebrow: 'Hospital management system',
  title: <>Run the whole hospital from <em>one app</em></>,
  lead: 'Front desk, doctors, nurses, pharmacy, lab and accounts on one system, each with their own screens. Patients book, see their reports and pay bills from the same app.',
  secondary: { href: '#features', label: 'See the features' },
  facts: [
    { value: '9', label: 'Roles, each with its own dashboard and permissions' },
    { value: '✓', label: 'No double booking, token queue built in' },
    { value: '✓', label: 'Lab results released only after a second check' },
  ],
  phones: [shot('dashboard'), shot('doctor')],
}

const PROBLEM = {
  id: 'problem',
  title: <>The <em>problem</em></>,
  paras: [
    'In many small and mid-size hospitals, the patient’s story is spread across a front-desk register, a paper OPD slip, a pharmacy billing tool, lab printouts and an Excel sheet in accounts. The doctor can’t see last month’s reports during a consultation. Nobody knows how many beds are really free until someone walks the ward. Bills are rebuilt by hand at discharge, and lab reports reach patients before anyone has double-checked them.',
    'Vikku HMS puts it all on one record. Every department works on the same patient, every action is logged with who did it and when, and each person only sees what their role allows.',
  ],
}

const TABS = {
  title: <>One system, a screen <em>for every role</em></>,
  items: [
    { label: 'Admin', title: 'The hospital at a glance', desc: 'The administrator sees the whole hospital today, yesterday, this week, this month or any date range.', points: ['Total patients, appointments, admitted patients, free and occupied beds', 'Revenue, pending payments, pending lab tests and emergency cases', 'Charts for registrations, monthly revenue, departments, appointments, bed occupancy and payment methods', 'Quick actions: register a patient, book, admit, add a doctor, raise an invoice or a lab test'], ...shot('dashboard') },
    { label: 'Front desk', title: 'Check-in and the OPD queue', desc: 'Receptionists register patients, book appointments and run the waiting room.', points: ['Patient ID generated on registration, with a warning for possible duplicates', 'Booking by department, doctor, date and free slot; double booking is blocked', 'Check-in issues the next token and raises the consultation bill', 'Walk-ins, move to end of queue, no-shows and a waiting-room display that hides full names'], ...shot('opd') },
    { label: 'Doctor', title: 'Consult, prescribe and order tests', desc: 'Doctors see today’s schedule and call the next patient with one tap.', points: ['Full medical history: diagnoses, allergies, notes, vitals charts, past prescriptions and reports', 'Prescriptions with dosage, morning/afternoon/night, before or after food, and saved templates', 'Allergy check before a prescription is issued', 'Lab requests, admissions, follow-ups and personal schedule'], ...shot('vitals') },
    { label: 'Wards', title: 'Admissions and a live bed map', desc: 'Nurses and admin see every ward and bed on one screen.', points: ['Admit in steps: patient, doctor, ward, free bed, reason and diagnosis', 'Transfer between beds; the old bed goes to cleaning', 'Vitals due every 4 hours, nursing notes and medication records', 'Discharge summary and the final bill generated together'], ...shot('beds') },
    { label: 'Pharmacy & lab', title: 'Stock by batch, results with a second check', desc: 'Pharmacists and lab technicians work from the same prescriptions and requests the doctors raise.', points: ['Batch-level stock, earliest expiry dispensed first, expired stock never sold', 'Low-stock and expiry alerts, purchase orders and stock adjustments with reasons', 'Lab flow: requested, sample collected, processing, completed, approved, delivered', 'A result entered by one person must be approved by another before the patient sees it'], ...shot('pharmacy') },
    { label: 'Billing', title: 'Every service on the bill', desc: 'Accounts sees what was billed, what was collected and what is still outstanding.', points: ['Consultation, room, lab, pharmacy, surgery, nursing and other charges', 'GST per item, discounts, part payments and refunds with a reason', 'Cash, UPI, card, bank transfer and insurance; only the last 4 card digits are kept', 'Insurance claims from draft to settlement, with documents'], ...shot('invoice') },
  ].map(t => ({ ...t, img: t.src, phone: true })), // the tab panel reads `img`, not `src`
}

const MORE = {
  id: 'more',
  title: <>Also in the <em>app</em></>,
  cards: [
    { title: 'Emergency', desc: 'Quick registration even for an unknown patient, triage from critical to stable, and one tap to admit.' },
    { title: 'Staff and HR', desc: 'Attendance check-in and check-out, shifts, leave approvals and monthly payroll with absence deductions.' },
    { title: 'Insurance', desc: 'Policies on the patient record, claims with documents, approval and settlement tracking.' },
    { title: 'Notifications', desc: 'Reminders for appointments, medicines, lab reports and payments, with each person choosing what they get.' },
    { title: 'Reports', desc: 'Appointments, admissions, length of stay, bed occupancy, lab turnaround, revenue by department and a CSV export.' },
    { title: 'Multiple hospitals', desc: 'A super admin view for groups: hospitals, branches, subscriptions and system activity.' },
  ],
}

const FEATURES = {
  title: <>Built for how hospitals <em>really run</em></>,
  items: [
    { title: 'Right person, right screen', desc: 'Nine roles, from super admin to patient. A receptionist can’t prescribe, and a patient only ever sees their own record.' },
    { title: 'One patient record', desc: 'Appointments, notes, vitals, prescriptions, lab results, admissions, bills and documents on one timeline.' },
    { title: 'Nothing silently changed', desc: 'Every action is logged with the person, their role and the time, including record exports.' },
    { title: 'No double booking', desc: 'A slot can’t be given to two patients, and a patient can’t be booked with two doctors at once.' },
    { title: 'Safer lab reports', desc: 'Results go out only after a second person has approved them, and out-of-range values are flagged.' },
    { title: 'Private on the lock screen', desc: 'Notifications about prescriptions, reports and admissions say only “You have a new update” until the phone is unlocked.' },
    { title: 'Emergency works offline', desc: 'Emergency cases are saved on the device first, so the ER keeps working without internet.' },
    { title: 'Indian by default', desc: '₹ with lakh formatting, GST on medicines, UPI first, Aadhaar shown only as the last 4 digits.' },
  ],
}

const FLOW = {
  title: <>How it <em>works</em></>,
  items: [
    'Tell us about your hospital: departments, doctors, wards and beds, services and prices, and how you bill today.',
    'We set it up in your brand and connect it to a secure server, with your doctors, rooms, medicines and lab tests loaded.',
    'Go live department by department: front desk first, then doctors, wards, pharmacy, lab and accounts, with training for each team.',
  ],
}

const GALLERY = {
  title: <>Inside the <em>app</em></>,
  lead: 'Screens from the app, shown with sample data.',
  phones: true,
  items: [
    ['dashboard', 'Admin dashboard'],
    ['doctor', 'Doctor'],
    ['opd', 'OPD queue'],
    ['beds', 'Bed map'],
    ['lab', 'Lab report approval'],
    ['patient-home', 'Patient app'],
  ].map(([file, label]) => ({ ...shot(file), label })),
}

const STORY = [
  {
    id: 'who',
    title: <>Who it’s <em>for</em></>,
    cards: [
      { title: 'Multispeciality hospitals', desc: 'Small and mid-size hospitals with OPD, wards, pharmacy and lab under one roof.' },
      { title: 'Nursing homes', desc: 'Nursing homes and maternity homes with a few wards and a busy front desk.' },
      { title: 'Clinics with beds', desc: 'Specialty clinics that admit patients for day care or short stays.' },
      { title: 'Hospital groups', desc: 'Groups running several hospitals or branches that want one system.' },
    ],
  },
  {
    id: 'status',
    title: <>Where it <em>stands</em></>,
    lead: 'The app runs end to end on Android with sample data: every role, module and workflow above is built and tested. It is not yet live in a hospital. For a hospital, we add the secure server, your data and the SMS, WhatsApp and payment connections during setup.',
  },
  {
    id: 'built-with',
    title: <>Built <em>with</em></>,
    lead: 'Flutter (one codebase for Android and iOS) · Material 3 design · Light and dark themes · Role-based access · Tested on small and large phones',
  },
]

const RELATED = [
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
  { to: '/blog/does-my-business-need-an-app', title: "Your business probably doesn't need an app", desc: 'When an app makes sense for an Indian small business, and what to build instead.' },
  { to: '/blog/how-long-software-takes', title: 'How long software actually takes', desc: 'Where software timelines really go, and a simple rule for estimates.' },
]

const FAQS = [
  { q: 'Is Vikku HMS live in a hospital today?', a: 'Not yet. The complete app runs on sample data so you can try every role. We set it up for your hospital with a secure server and your own data.' },
  { q: 'Does it work on Android and iPhone?', a: 'Yes. It’s one app for both, built with Flutter.' },
  { q: 'Who can see a patient’s records?', a: 'Only roles that need them. Doctors, nurses and the front desk see what their work requires, patients see only their own records, and every view, change and export is logged.' },
  { q: 'Can it handle our pharmacy and lab?', a: 'Yes. The pharmacy tracks stock by batch and expiry and bills with GST. The lab follows each test from request to delivery, and results need a second person’s approval before the patient sees them.' },
  { q: 'Does it do insurance claims?', a: 'Yes. Policies sit on the patient record, and claims move from draft to submitted, under review, approved or rejected, and settled, with documents attached.' },
  { q: 'Will it work if the internet goes down?', a: 'Emergency registration and triage are saved on the device first. The rest of the app needs a connection to the hospital server, which we set up with you.' },
  { q: 'Can it fit how our hospital works?', a: 'Yes. Departments, wards, room rates, services, lab tests, medicines and roles are all set up to match your hospital.' },
  { q: 'Can I see a demo first?', a: 'Yes. Fill in the demo request form and we’ll send you the app to try with sample data.' },
]

const CLOSING = {
  title: <>Want a system like this <em>for your hospital?</em></>,
  text: 'Try every role with sample data, then we set it up for your hospital.',
}

export default function ProductHospital() {
  return (
    <ProductLayout seo={SEO} crumb="Vikku HMS" demo="hospital" cta="product-hospital"
      hero={HERO} intro={[PROBLEM]} tabs={TABS} features={FEATURES} flow={FLOW} gallery={GALLERY} story={[MORE, ...STORY]}
      related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
