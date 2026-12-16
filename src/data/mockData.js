export const NAV_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'notes', label: 'Notes' },
  { id: 'pyqs', label: 'PYQs' },
  { id: 'updates', label: 'Updates' },
  { id: 'lectures', label: 'Lectures' },
]

export const QUICK_ACTIONS = [
  {
    id: 'counseling',
    title: 'UP Counseling',
    description: 'UP CNET / Nursing counseling rounds & links',
    badge: 'CNET Rounds',
    accent: 'teal',
  },
  {
    id: 'scholarship',
    title: 'UP Scholarship',
    description: 'State & central scholarship guides & apply links',
    badge: 'Post-Matric',
    accent: 'emerald',
  },
  {
    id: 'results',
    title: 'Results',
    description: 'University exam, counseling & nursing recruitment results',
    badge: 'Exam & Merit',
    accent: 'sky',
  },
  {
    id: 'admissions',
    title: 'Admissions',
    description: 'UP B.Sc. Nursing, GNM, ANM & Post Basic admission notices',
    badge: '2026 Notices',
    accent: 'amber',
  },
]

export const UPDATES_DATA = [
  {
    id: 'upd-1',
    category: 'counseling',
    categoryLabel: 'UP Counseling',
    title: 'ABVMU UP CNET Counseling Round-Wise Schedule & Choice Filling Guide',
    source: 'ABVMU Lucknow',
    date: 'Placeholder Notice',
    status: 'Guide Ready',
    summary:
      'Step-by-step registration, seat matrix checklist, security fee rules, and document verification format for UP Nursing seats.',
    tags: ['CNET', 'ABVMU', 'Choice Filling'],
  },
  {
    id: 'upd-2',
    category: 'scholarship',
    categoryLabel: 'UP Scholarship',
    title: 'UP Post-Matric Scholarship Portal Checklist for B.Sc. Nursing & GNM',
    source: 'scholarship.up.gov.in',
    date: 'Placeholder Notice',
    status: 'Checklist',
    summary:
      'Aadhaar seeding, NPCI status check, income/caste validity, and fee receipt upload guidelines for fresh and renewal students.',
    tags: ['UP Scholarship', 'Renewal', 'NPCI'],
  },
  {
    id: 'upd-3',
    category: 'results',
    categoryLabel: 'Results',
    title: 'B.Sc. Nursing Semester Exam & UPUMS / SGPGI Recruitment Merit Links',
    source: 'University Portals',
    date: 'Placeholder Notice',
    status: 'Portal Links',
    summary:
      'Direct official result portal directory for ABVMU, KGMU, UPUMS Saifai, and UP Staff Nurse recruitment announcements.',
    tags: ['ABVMU', 'KGMU', 'Result'],
  },
  {
    id: 'upd-4',
    category: 'admissions',
    categoryLabel: 'Admissions',
    title: 'UP B.Sc. Nursing, GNM, ANM & Post Basic Eligibility & Seat Overview',
    source: 'UP DGME / UPSMF',
    date: 'Placeholder Notice',
    status: '2026 Cycle',
    summary:
      'Age limits, subject requirements, government vs. private college intake summary, and official brochure tracking.',
    tags: ['B.Sc. Nursing', 'GNM', 'ANM'],
  },
]

export const NOTES_PREVIEW = [
  {
    id: 'note-1',
    program: 'B.Sc. Nursing',
    semester: 'Sem 1',
    subject: 'Anatomy & Physiology',
    title: 'Cardiovascular & Respiratory System High-Yield Notes',
    pages: '24 pages',
    format: 'PDF • Free',
  },
  {
    id: 'note-2',
    program: 'B.Sc. Nursing',
    semester: 'Sem 2',
    subject: 'Nursing Foundations',
    title: 'Vital Signs, Infection Control & Bed Making Procedures',
    pages: '18 pages',
    format: 'PDF • Free',
  },
  {
    id: 'note-3',
    program: 'GNM',
    semester: 'Year 1',
    subject: 'Community Health Nursing',
    title: 'Immunization Schedule & Primary Health Care Summary',
    pages: '16 pages',
    format: 'PDF • Free',
  },
]

export const PYQS_PREVIEW = [
  {
    id: 'pyq-1',
    university: 'ABVMU',
    course: 'B.Sc. Nursing Sem 1',
    title: 'Applied Anatomy & Applied Physiology Question Papers',
    years: '2022 – 2025',
  },
  {
    id: 'pyq-2',
    university: 'KGMU / ABVMU',
    course: 'UP CNET Entrance',
    title: 'CNET Nursing Aptitude, Biology & Chemistry Practice Set',
    years: 'Solved PYQs',
  },
  {
    id: 'pyq-3',
    university: 'UPSMF',
    course: 'GNM Year 1 & 2',
    title: 'Medical Surgical Nursing & Pharmacology Past Papers',
    years: '2021 – 2025',
  },
]

export const LECTURES_PREVIEW = [
  {
    id: 'lec-1',
    subject: 'Medical-Surgical Nursing',
    title: 'Fluid, Electrolyte & Acid-Base Balance (Exam Focused)',
    duration: '32 min',
    level: 'B.Sc. / GNM',
  },
  {
    id: 'lec-2',
    subject: 'OBG & Midwifery',
    title: 'Normal Labour Stages & Partograph Interpretation',
    duration: '28 min',
    level: 'Final Year',
  },
  {
    id: 'lec-3',
    subject: 'UP CNET Prep',
    title: 'Nursing Aptitude Top 50 Expected Concepts',
    duration: '25 min',
    level: 'Entrance',
  },
]
