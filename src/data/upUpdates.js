export const UPDATE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'counseling', label: 'UP Counseling' },
  { id: 'scholarship', label: 'UP Scholarship' },
  { id: 'results', label: 'Results' },
  { id: 'admissions', label: 'Admissions' },
]

export const UP_UPDATES = [
  {
    id: 'cnet-counseling-rounds',
    category: 'counseling',
    categoryLabel: 'UP Counseling',
    title: 'ABVMU UP CNET Counseling: Round 1, Round 2 & Mop-Up Schedule',
    course: 'B.Sc. Nursing',
    status: 'Active',
    authority: 'ABVMU Lucknow',
    lastUpdated: '15 Dec 2026',
    startDate: 'TBA (Round 1)',
    lastDate: 'Per Round Notice',
    summary:
      'Complete choice-filling workflow, ₹5,000 security deposit rules, seat matrix verification, and college reporting checklist for UP CNET qualified candidates.',
    overview:
      'Atal Bihari Vajpayee Medical University (ABVMU) conducts centralized online counseling for Government and Private B.Sc. Nursing colleges across Uttar Pradesh based on UP CNET rank. Keep all original certificates and fee drafts ready before locking choices.',
    steps: [
      'Log in on the ABVMU CNET counseling portal using your Registration ID and Date of Birth.',
      'Pay the non-refundable counseling registration fee and refundable security deposit.',
      'Select and lock college preferences in priority order (Government colleges first, then preferred private colleges).',
      'Download the provisional seat allotment letter and report to the allotted college within the reporting window.',
    ],
    documents: [
      'UP CNET Admit Card & Rank Card / Result Sheet',
      'Class 10th & 12th Marksheet and Passing Certificate',
      'UP Domicile Certificate & Category/EWS Certificate (if applicable)',
      'Transfer Certificate (TC) / Migration & Character Certificate',
      'Medical Fitness Certificate & Recent Passport-Size Photographs',
    ],
    actions: [
      {
        label: 'Open Official Portal',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
      {
        label: 'View Seat Matrix Notice',
        url: '#', // TODO: Replace with official portal URL
        variant: 'secondary',
      },
    ],
    tags: ['UP CNET', 'ABVMU', 'Choice Filling', 'Seat Allotment'],
  },
  {
    id: 'post-basic-gnm-counseling',
    category: 'counseling',
    categoryLabel: 'UP Counseling',
    title: 'UP Post Basic B.Sc. Nursing & M.Sc. Nursing Seat Allotment Guide',
    course: 'Post Basic',
    status: 'New',
    authority: 'ABVMU / DGME UP',
    lastUpdated: '14 Dec 2026',
    startDate: 'TBA (Counseling)',
    lastDate: 'TBA',
    summary:
      'Counseling registration steps, RNRM registration verification requirements, and upgradation rules for Round 2 seat allotment.',
    overview:
      'Candidates seeking admission into Post Basic B.Sc. Nursing programs in Uttar Pradesh must verify their GNM diploma and active State Nursing Council (UPSMF/INC) registration during document verification.',
    steps: [
      'Verify eligibility and CNET/Post Basic merit rank on the official counseling dashboard.',
      'Upload scanned GNM mark sheets and RNRM registration certificate if prompted.',
      'Participate in choice filling and confirm seat acceptance or opt for Round 2 upgradation.',
    ],
    documents: [
      'GNM All-Year Marksheets & Diploma Certificate',
      'Valid RNRM Registration Certificate (UPSMF / State Council)',
      'Class 10th & 12th Certificates + Photo ID (Aadhaar)',
      'Domicile & Caste/Category Certificate (UP Govt format)',
    ],
    actions: [
      {
        label: 'Open Official Portal',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
    ],
    tags: ['Post Basic', 'Seat Allotment', 'UPSMF'],
  },
  {
    id: 'up-post-matric-scholarship',
    category: 'scholarship',
    categoryLabel: 'UP Scholarship',
    title: 'UP Samaj Kalyan Post-Matric Scholarship (Fresh & Renewal) Guide',
    course: 'B.Sc. Nursing',
    status: 'Closing Soon',
    authority: 'Social Welfare Dept, UP',
    lastUpdated: '16 Dec 2026',
    startDate: 'Jul 2026',
    lastDate: '31 Dec 2026',
    summary:
      'Step-by-step application checklist for UP B.Sc. Nursing, GNM, and ANM students including NPCI Aadhaar seeding and college hard-copy submission.',
    overview:
      'The UP Post-Matric (Other Than Intermediate) Scholarship supports eligible SC, ST, OBC, General (EWS/Income-based), and Minority students enrolled in recognized UP Nursing colleges. Timely NPCI bank mapping and college verification are mandatory.',
    steps: [
      'Complete OTR / Registration on scholarship.up.gov.in under Post-Matric (Other Than Inter).',
      'Verify Aadhaar demographic details and ensure bank account is NPCI Aadhaar-seeded.',
      'Enter admission details, non-refundable annual fee, and DigiLocker / income-caste certificate numbers.',
      'Submit the final print-out along with attested documents to your nursing college scholarship desk before deadline.',
    ],
    documents: [
      'UP Income Certificate (valid within 3 years, issued by Tehsildar)',
      'UP Caste Certificate & Domicile Certificate (with online verification ID)',
      'Aadhaar Card linked to mobile number & NPCI-seeded Bank Passbook',
      'College Fee Receipt, Bonafide/Admission Letter & Previous Year Marksheet',
      'High School & Intermediate Marksheets',
    ],
    actions: [
      {
        label: 'Apply Now',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
      {
        label: 'Check NPCI Status',
        url: '#', // TODO: Replace with official portal URL
        variant: 'secondary',
      },
    ],
    tags: ['UP Scholarship', 'Post-Matric', 'NPCI', 'Samaj Kalyan'],
  },
  {
    id: 'nsp-central-scholarship',
    category: 'scholarship',
    categoryLabel: 'UP Scholarship',
    title: 'National Scholarship Portal (NSP) Central Schemes for Nursing Students',
    course: 'GNM',
    status: 'Active',
    authority: 'NSP (Gov. of India)',
    lastUpdated: '12 Dec 2026',
    startDate: 'Aug 2026',
    lastDate: '15 Jan 2027',
    summary:
      'OTR ID generation, biometric authentication rules, and central sector / minority / disability scholarship options for GNM & B.Sc. students.',
    overview:
      'Students enrolled in INC/UPSMF recognized nursing institutions can check eligibility for Central Sector Scheme (CSSS), Pragati/Saksham, or Ministry of Minority Affairs schemes via the National Scholarship Portal (NSP) using their One Time Registration (OTR).',
    steps: [
      'Generate your 14-digit OTR number using the NSP OTR mobile app and face authentication.',
      'Log in on scholarships.gov.in and select the applicable Central or State scheme.',
      'Upload institute bonafide certificate and previous academic marksheet if required.',
      'Track Institute Nodal Officer (INO) verification status regularly.',
    ],
    documents: [
      'NSP OTR ID & Aadhaar Card',
      'Institute Bonafide Certificate (signed by Principal)',
      'Previous Academic Exam Marksheet & Fee Receipt',
      'Family Income Certificate & Bank Account Details',
    ],
    actions: [
      {
        label: 'Apply Now',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
    ],
    tags: ['NSP', 'OTR', 'Central Scholarship'],
  },
  {
    id: 'abvmu-kgmu-semester-results',
    category: 'results',
    categoryLabel: 'Results',
    title: 'ABVMU & KGMU B.Sc. Nursing Semester Exam Results & Scrutiny Portal',
    course: 'B.Sc. Nursing',
    status: 'Declared',
    authority: 'ABVMU / KGMU',
    lastUpdated: '15 Dec 2026',
    startDate: 'Declared',
    lastDate: 'Re-totalling Window',
    summary:
      'Check Odd/Even Semester B.Sc. Nursing & Post Basic university theory/practical results and supplementary exam form updates.',
    overview:
      'ABVMU and KGMU publish semester-wise B.Sc. Nursing and Post Basic Nursing results on their student examination portals. Students with discrepancies or backlogs can apply for scrutiny/re-evaluation within the university-notified window.',
    steps: [
      'Visit your university examination result portal and choose your Nursing course & semester.',
      'Enter your Roll Number / Enrolment Number and Date of Birth.',
      'Download and save a PDF copy of the provisional marksheet for college records.',
      'If applying for scrutiny/supplementary exam, contact your college exam cell before the deadline.',
    ],
    documents: [
      'University Roll Number & Enrolment Number',
      'Semester Admit Card (for verification)',
    ],
    actions: [
      {
        label: 'Check Result',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
    ],
    tags: ['ABVMU', 'KGMU', 'Semester Result'],
  },
  {
    id: 'up-nursing-recruitment-results',
    category: 'results',
    categoryLabel: 'Results',
    title: 'UP Staff Nurse / Nursing Officer Recruitment Merit & DV Notices',
    course: 'GNM',
    status: 'New',
    authority: 'UPUMS / SGPGI / UPPSC',
    lastUpdated: '13 Dec 2026',
    startDate: 'Merit Out',
    lastDate: 'DV Schedule TBA',
    summary:
      'Consolidated tracker for SGPGI Lucknow, UPUMS Saifai, KGMU, and UPPSC Staff Nurse CBT scorecards and document verification lists.',
    overview:
      'Candidates who appeared for Uttar Pradesh Nursing Officer / Staff Nurse recruitment exams can check final merit lists, normalized scorecards, and Document Verification (DV) schedules through the respective recruitment portals.',
    steps: [
      'Select the recruiting authority (SGPGI, UPUMS, KGMU, or UPPSC) notice.',
      'Log in with your Application Number or check the roll-number-wise PDF merit list.',
      'Prepare original RNRM registration and experience certificates (if GNM) ahead of DV dates.',
    ],
    documents: [
      'Recruitment Admit Card & Application Printout',
      'B.Sc. Nursing / GNM Marksheets & Degree/Diploma',
      'Valid UPSMF / State Nursing Council Registration',
      'Category / EWS & Experience Certificate (if applicable for GNM)',
    ],
    actions: [
      {
        label: 'Check Result',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
      {
        label: 'Open Official Portal',
        url: '#', // TODO: Replace with official portal URL
        variant: 'secondary',
      },
    ],
    tags: ['Nursing Officer', 'SGPGI', 'UPUMS', 'Recruitment'],
  },
  {
    id: 'up-cnet-bsc-admission-notice',
    category: 'admissions',
    categoryLabel: 'Admissions',
    title: 'UP B.Sc. Nursing (CNET) & Post Basic Admission Notification Overview',
    course: 'B.Sc. Nursing',
    status: 'Active',
    authority: 'ABVMU Lucknow',
    lastUpdated: '14 Dec 2026',
    startDate: 'Apr 2026',
    lastDate: 'Entrance Cycle',
    summary:
      'Eligibility criteria (10+2 PCB with 45% aggregate), exam pattern (200 MCQs, no negative marking), and government nursing college intake details.',
    overview:
      'Admission to all Government and Private B.Sc. Nursing, Post Basic B.Sc. Nursing, and M.Sc. Nursing colleges in Uttar Pradesh is conducted strictly through the Common Nursing Entrance Test (CNET) organized by ABVMU.',
    steps: [
      'Check minimum age (17 years by Dec 31 of admission year) and 10+2 PCB + English marks.',
      'Fill out the ABVMU CNET application form and upload photo/signature in prescribed format.',
      'Download admit card, appear for the OMR/CBT exam, and qualify minimum percentile cutoffs.',
    ],
    documents: [
      'Class 10th Certificate (DOB proof) & 12th PCB Marksheet',
      'Aadhaar Card / Valid Govt Photo ID',
      'Passport Photo & White-Paper Signature Scan',
      'Category / EWS / PwD Certificate (if claiming reservation)',
    ],
    actions: [
      {
        label: 'Open Official Portal',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
    ],
    tags: ['B.Sc. Nursing', 'CNET', 'Admission'],
  },
  {
    id: 'up-gnm-anm-admission-notice',
    category: 'admissions',
    categoryLabel: 'Admissions',
    title: 'UP Govt & Private GNM / ANM Training Admission & Merit List Notice',
    course: 'ANM',
    status: 'New',
    authority: 'DMHS / UPSMF UP',
    lastUpdated: '11 Dec 2026',
    startDate: 'TBA 2026',
    lastDate: 'TBA 2026',
    summary:
      'State merit-based admission rules for Government GNM (453+ seats) and ANM (1800+ seats) training centers under Directorate of Medical & Health Services.',
    overview:
      'Government GNM and ANM seats in Uttar Pradesh are typically filled via state-level merit (Class 10th & 12th marks) or notified entrance criteria by DMHS/UPGET. Always verify INC & UPSMF college recognition before taking private admission.',
    steps: [
      'Review the official DMHS UP GNM / ANM information brochure once released.',
      'Register online and enter accurate Class 10th and 12th percentage details.',
      'Verify district training center preferences and check provisional merit cutoffs.',
    ],
    documents: [
      'Class 10th & 12th Original Marksheets and Certificates',
      'UP Domicile Certificate (Mandatory for Govt seats)',
      'Caste / EWS / Freedom Fighter / PwD Certificate (if applicable)',
      'Recent Photographs & Medical Fitness Certificate',
    ],
    actions: [
      {
        label: 'Open Official Portal',
        url: '#', // TODO: Replace with official portal URL
        variant: 'primary',
      },
    ],
    tags: ['GNM', 'ANM', 'UPSMF', 'Merit Admission'],
  },
]
