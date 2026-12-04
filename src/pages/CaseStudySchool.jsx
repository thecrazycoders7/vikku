import ProductLayout from '../components/ProductLayout'

const SITE = 'https://www.vikku.in'
const PATH = '/products/school-management-system'
const IMG = '/products/school-management-system'
const DESCRIPTION = 'A school management system for Indian schools: admissions, students and parents, attendance, timetable, exams, fees, transport, library, hostel, HR and payroll, and reports in one place.'

// Facts below come from the School OS demo (modules, tabs, roles); no customer numbers are claimed.
const SEO = {
  title: 'School Management System | Vikku Labs',
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE}${IMG}/overview.webp`,
  jsonLd: {
    '@type': 'Article',
    headline: 'School management system: one place to run the whole school',
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    author: { '@type': 'Organization', name: 'Vikku Labs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Vikku Labs', url: SITE, logo: `${SITE}/logo.png` },
  },
}

const HERO = {
  eyebrow: 'Product · School management system',
  title: <>Run your whole <em>school</em> from one place</>,
  lead: 'Admissions, attendance, exams, fees, transport, staff and parents in one system, built for schools with one or more campuses, so the office, teachers and management work from the same numbers.',
  facts: [
    { value: '22', label: 'modules' },
    { value: '17', label: 'user roles, from principal to parent' },
    { value: 'All campuses', label: 'in one view' },
  ],
  img: `${IMG}/overview.webp`,
  alt: 'School overview dashboard with students, teachers, attendance, fees collected and pending, and pending approvals',
}

const TABS = {
  title: <>Everything the school office <em>runs on</em></>,
  items: [
    {
      label: 'Admissions',
      title: 'Every inquiry, from first call to enrolment',
      desc: 'A pipeline that follows each applicant through inquiry, application, documents, entrance test, approval and fee payment, so no family slips through.',
      points: ['Follow-up dates on every inquiry', 'Pending documents flagged', 'Tests and interviews scheduled'],
      img: `${IMG}/admissions.webp`,
      alt: 'Admissions pipeline board with inquiry, application submitted, documents pending and under review columns',
    },
    {
      label: 'Attendance',
      title: 'Attendance marked class by class',
      desc: 'Teachers mark their own class, late arrivals are recorded, and corrections go to an approver before they change the register.',
      points: ['Corrections that need approval', 'Student-wise and monthly reports', 'Staff attendance alongside students'],
      img: `${IMG}/attendance.webp`,
      alt: 'Attendance dashboard with class-wise attendance, late arrivals and the monthly trend',
    },
    {
      label: 'Fees',
      title: "Know what's collected, pending and overdue",
      desc: 'Fee structures by term, collection with receipts and a clear list of outstanding dues, with discounts, scholarships and refunds in the same place.',
      points: ['Collection by grade and fee head', 'Outstanding dues by student', 'Discounts, scholarships and refunds'],
      img: `${IMG}/fees.webp`,
      alt: 'Fees dashboard with total expected, collected, pending and overdue, monthly collections and fee heads',
    },
    {
      label: 'Exams',
      title: 'Exams from timetable to report card',
      desc: 'Plan the exam timetable, seating and hall tickets, enter marks, approve them, then publish results and report cards.',
      points: ['Marks entry with approval', 'Results, ranks and analytics', 'Revaluation requests tracked'],
      img: `${IMG}/exams.webp`,
      alt: 'Examinations list with unit tests, quarterly and half-yearly exams and their marks approval status',
    },
    {
      label: 'Transport',
      title: 'Every bus, route and student in one place',
      desc: 'Routes, vehicles, drivers and student allocation on a map of every route, with records for bus attendance, maintenance and fuel.',
      points: ['Student allocation by route', 'Bus attendance', 'Maintenance and fuel records'],
      img: `${IMG}/transport.webp`,
      alt: 'Transport map with bus routes and each bus with its next stop and arrival time',
    },
  ],
}

const FEATURES = {
  title: <>22 modules, <em>one system</em></>,
  items: [
    { title: 'Admissions', desc: 'Pipeline, applications, inquiries, tests and interviews.' },
    { title: 'Students', desc: 'Student records and class-wise strength.' },
    { title: 'Parents', desc: 'Directory, parent-teacher meetings, complaints and feedback.' },
    { title: 'Teachers and staff', desc: 'Staff records for teaching and non-teaching staff.' },
    { title: 'Academics', desc: 'Academic years, subjects, teacher allocation, syllabus, calendar, promotion and grading.' },
    { title: 'Attendance', desc: 'Marking, corrections, leave and monthly reports.' },
    { title: 'Timetable', desc: 'Class, teacher, room and day views, substitutes, periods and breaks.' },
    { title: 'Examinations', desc: 'Exam timetable, seating, hall tickets, marks, results, report cards and revaluation.' },
    { title: 'Homework', desc: 'Assigned, submitted, pending review and reviewed work.' },
    { title: 'Fees and finance', desc: 'Collection, payments, dues, fee structure, discounts, scholarships and refunds.' },
    { title: 'Transport', desc: 'Routes, fleet, drivers, student allocation, bus attendance, maintenance and fuel.' },
    { title: 'Library', desc: 'Catalog, issues, reservations, borrowing history and fines.' },
    { title: 'Hostel', desc: 'Rooms and beds, boarders, roll call, visitors, outpasses, mess and complaints.' },
    { title: 'Inventory and assets', desc: 'Assets, stock, purchase requests, vendors and maintenance.' },
    { title: 'Communication', desc: 'Inbox, announcements, scheduled messages and templates.' },
    { title: 'Events and activities', desc: 'Calendar, events, gallery, house points and certificates.' },
    { title: 'Discipline', desc: 'Behaviour records, incidents and follow-ups.' },
    { title: 'Health and medical', desc: 'Medical profiles, nurse visits and injuries, and check-ups.' },
    { title: 'HR and payroll', desc: 'Departments, recruitment, leave, payroll, performance and exits.' },
    { title: 'Reports and analytics', desc: 'Filter and preview reports, then export to Excel or PDF, or print.' },
    { title: 'Documents', desc: 'Documents from templates, expiry tracking and digital signatures.' },
    { title: 'Settings', desc: 'The school, users and permissions.' },
  ],
}

const BAND = {
  title: <>Still running admissions on registers and fees on <em>spreadsheets?</em></>,
  text: 'See how one system brings the office, teachers and parents onto the same page. Request the demo and we\'ll send you a link.',
}

const RELATED = [
  { to: '/blog/excel-is-not-a-system', title: 'Excel is not a system', desc: 'Five signs you have outgrown spreadsheets, and what to move to.' },
  { to: '/blog/running-business-on-whatsapp', title: 'The hidden cost of running on WhatsApp', desc: 'Why WhatsApp fails as a filing cabinet, and how to keep records safe.' },
  { to: '/blog/scaling-to-multiple-locations', title: 'One outlet to five: what breaks first', desc: 'What breaks when you add a second location, and what to write down first.' },
]

const FAQS = [
  { q: 'What is the Vikku Labs school management system?', a: "Software that runs a school's admissions, attendance, timetable, exams, fees, transport, library, hostel, staff and parent communication in one place. It has 22 modules and an overview dashboard for management." },
  { q: 'Who is it for?', a: 'Schools with one or more campuses. It has 17 user roles, including principal, administrator, accountant, teachers, transport manager, hostel warden, students and parents, and each role sees only the screens it needs.' },
  { q: 'Does it work for more than one campus?', a: 'Yes. Management can see all campuses together or switch to a single campus.' },
  { q: 'Can students and parents use it?', a: 'Yes. Students and parents have their own roles, so they see their own information rather than the whole school\'s.' },
  { q: 'Can we export reports?', a: 'Yes. Reports can be filtered and previewed, then exported to Excel or PDF, or printed.' },
  { q: 'Can it be set up around how our school works?', a: 'Yes. Vikku Labs is a software studio, so we adapt the system to your school: the modules you use, your fee structure, your roles and your reports.' },
  { q: 'How do I see a demo?', a: "Click Request a live demo on this page and tell us about your school. We'll email you a link to the demo." },
]

const CLOSING = {
  title: <>See it with <em>your school in mind</em></>,
  text: 'Request the live demo and we\'ll send you a link, or book a free consultation to walk through how your school runs today.',
}

export default function CaseStudySchool() {
  return (
    <ProductLayout seo={SEO} crumb="School management system" demo="school" cta="case-school"
      hero={HERO} tabs={TABS} features={FEATURES} band={BAND} related={RELATED} faqs={FAQS} closing={CLOSING} />
  )
}
