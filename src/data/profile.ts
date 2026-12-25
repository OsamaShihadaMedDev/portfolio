// Single source of truth for facts about Osama. Edit here; every page reads from it.
import { shown } from './pending.ts';
// Anything marked `todo` shows a yellow note in `npm run dev` only, never on the live site.

export const profile = {
  name: 'Osama Shihada',
  title: 'MBBS graduate',
  focus: 'Health information, MEAL and data',
  location: 'Gaza, Palestine',
  email: 'osama200az@gmail.com',
  linkedin: 'https://www.linkedin.com/in/osamashihada',
  linkedinLabel: 'linkedin.com/in/osamashihada',
  updated: '2026-12-23',
  availability: 'Available immediately',
  pitch:
    `MBBS graduate with clinical experience from a war-time trauma bay, research on displaced patients across several Gaza hospitals, and practical skills in Excel${shown('survey') ? ', KoboToolbox' : ''}, reporting and data protection. Creator of StudyBuddy AI, a study platform supporting medical students in Gaza. Looking for health information, MEAL and data roles with humanitarian organisations in Gaza.`,
  openTo: 'Health information, MEAL, information management and data roles',
  /** One line on the home page: current work. Keep it up to date. */
  now: 'Analysing data for the Guillain-Barré study, and running StudyBuddy AI in the Nawah pre-accelerator.',
  /** What a hiring team gets. Facts only, written for the reader. */
  forYourTeam: [
    'Clinical training and data skills in one person, for teams that depend on accurate health records.',
    `Osama has worked in a trauma bay and an outpatient clinic, and has collected patient records from several Gaza hospitals for research, so registers, patient files and medical terms are familiar. The work samples below cover the office side: ${shown('survey') ? 'a patient survey form in English and Arabic, ' : ''}cleaning weekly clinic reports, counting visits, routing community feedback, checking a purchase and a budget, and reviewing a donor email.`,
  ],
};

export type Entry = {
  role: string;
  org: string;
  place?: string;
  period: string;
  points: string[];
  link?: { href: string; label: string };
};

export type Group = { title: string; entries: Entry[] };

export const experience: Group[] = [
  {
    title: 'Clinical and humanitarian',
    entries: [
      {
        role: 'Volunteer, emergency medical support (trauma bay)',
        org: 'Nasser Medical Complex',
        place: 'Khan Younis',
        period: 'May 2024 – Oct 2025',
        points: [
          'Supported triage and patient prioritisation during mass-casualty incidents.',
          'Monitored vital signs, spotted deterioration and escalated to the clinical team.',
          'Gave public-health guidance to displaced families, following infection-prevention and confidentiality protocols.',
        ],
      },
      {
        role: 'Medical student trainee, OB/GYN outpatient clinic',
        org: 'Private clinic',
        place: 'Khan Younis',
        period: 'Jul 2021 – May 2025',
        points: [
          'Patient intake, vital signs and initial assessments under physician supervision.',
          'Clinical documentation, appointment coordination and prenatal and postnatal education.',
        ],
      },
    ],
  },
  {
    title: 'Research',
    entries: [
      {
        role: 'Lead investigator, graduation research',
        org: 'Guillain-Barré syndrome among war-displaced populations in Gaza',
        place: 'Al-Azhar University',
        period: '2025 – present',
        points: [
          'A multicentre retrospective case series across several Gaza hospitals, covering 2023–2025.',
          'Coordinated data collection with internal medicine and neurology departments and with medical registries.',
          'Applied structured data-collection and data-quality protocols; analysing presentations, treatment and outcomes.',
        ],
      },
    ],
  },
  {
    title: 'Health technology',
    entries: [
      {
        role: 'Founder',
        org: 'StudyBuddy AI',
        place: 'Gaza / remote',
        period: 'Apr 2026 – present',
        points: [
          'Built and run a study platform for medical students in Gaza and across the MENA region: study sheets, flashcards and a question bank.',
          'Ran and monitored an early-access programme for 156 medical students in Gaza.',
          'Opened it to all students in November 2026, to help those in Gaza keep studying and keep up with new AI tools.',
          'Selected for the Nawah pre-accelerator (Flat6Labs, supported by Google for Startups) and Corti’s startup programme.',
        ],
        link: { href: 'work/studybuddy/', label: 'Read the case study' },
      },
      {
        role: 'Founder',
        org: 'Luminary',
        place: 'Gaza / remote',
        period: '2026 – present',
        points: [
          'A clinical-evidence assistant that answers clinical questions in plain language, with cited studies, a confidence grade and the limits of the evidence.',
        ],
        link: { href: 'work/tools/#luminary', label: 'Luminary: how it works' },
      },
      {
        role: 'Designer and developer',
        org: 'Clinical Reasoning Assistant',
        place: 'Gaza / remote',
        period: 'Jun – Jul 2026',
        points: ['A prototype that suggests what to ask a patient next and re-ranks possible causes after each answer.'],
        link: { href: 'work/tools/#clinical-reasoning', label: 'Clinical Reasoning Assistant: how it works' },
      },
      {
        role: 'Software development intern, CodeMap programme',
        org: 'Taqat Academy',
        place: 'Gaza',
        period: 'Jul – Oct 2026',
        points: ['Led a small team through the capstone under senior mentorship, setting priorities and assigning work.'],
      },
    ],
  },
  {
    title: 'Writing and translation',
    entries: [
      {
        role: 'Freelance medical writer and translator',
        org: 'Upwork',
        period: 'Jul 2022 – present',
        points: ['Medical writing and Arabic–English translation for international healthcare clients.'],
      },
      {
        role: 'Chief medical writer and editor',
        org: 'PMSA public relations team',
        place: 'Gaza',
        period: 'Nov 2022 – Oct 2023',
        points: ['Led evidence-based health-education content for public campaigns, checked for clinical accuracy and cultural fit.'],
      },
    ],
  },
];

/** Where a skill can be checked: a page on this site (site-relative) and a short name for it. */
export type Proof = { href: string; label: string };
export type Skill = { name: string; proof?: Proof };

const sample = (id: string, label: string): Proof => ({ href: `work/samples/#${id}`, label });
const study = (id: string, label: string): Proof => ({ href: `work/studybuddy/#${id}`, label });

// Every proof link points at real work on this site. A skill with no public evidence has no link.
const allSkills: { area: string; items: Skill[] }[] = [
  {
    area: 'Data and information management',
    items: [
      { name: 'Excel: Power Query, pivot tables, XLOOKUP, SUMIFS', proof: sample('weekly', 'Weekly reports, cleaned and merged') },
      { name: 'Data cleaning and quality checks', proof: sample('weekly', 'Weekly reports, cleaned and merged') },
      { name: 'Cross-checking totals and reconciling counts', proof: sample('monthly', 'Monthly visits, counted two ways') },
      { name: 'Data entry rules and validation', proof: sample('register', 'Patient register with entry rules') },
      { name: 'KoboToolbox forms (XLSForm): skip logic, limits, English and Arabic', proof: sample('survey', 'Patient exit survey') },
      { name: 'Testing and fixing data-collection forms', proof: sample('screening', 'Nutrition screening form, fixed') },
      { name: 'Survey and enrolment form design', proof: study('design', 'StudyBuddy enrolment') },
      { name: 'SQL (PostgreSQL)', proof: study('indicators', 'StudyBuddy usage indicators') },
      { name: 'Python' },
    ],
  },
  {
    area: 'Monitoring and reporting (MEAL)',
    items: [
      { name: 'Indicator design: definition, source and frequency', proof: study('indicators', 'StudyBuddy indicators') },
      { name: 'Programme monitoring and plain reporting of results', proof: study('results', 'StudyBuddy results') },
      { name: 'Acting on participant feedback', proof: study('learning', 'What changed because of the data') },
      { name: 'Feedback and complaints handling, including PSEA referrals', proof: sample('triage', 'Community feedback, routed') },
      { name: 'Data protection and informed consent', proof: study('protection', 'StudyBuddy consent') },
    ],
  },
  {
    area: 'Office and operations',
    items: [
      { name: 'Procurement: quotes, bid analysis, purchase order, goods received', proof: sample('procurement', 'Purchase file') },
      { name: 'Budget against spending', proof: sample('budget', 'Budget for one month') },
      { name: 'Records and file management', proof: sample('filing', 'Shared folder, renamed and filed') },
      { name: 'Reviewing documents with track changes', proof: sample('email', 'Donor email review') },
    ],
  },
  {
    area: 'Research',
    items: [{ name: 'Case-series design' }, { name: 'Multicentre data collection' }, { name: 'Epidemiological analysis' }],
  },
  {
    area: 'Clinical and public health',
    items: [
      { name: 'Trauma triage' },
      { name: 'OB/GYN outpatient care' },
      { name: 'Infection prevention and control' },
      { name: 'Risk communication and community engagement' },
    ],
  },
  {
    area: 'Writing and languages',
    items: [
      { name: 'Formal letters in Arabic and English', proof: sample('letter', 'Letter in English and Arabic') },
      { name: 'Arabic–English medical translation' },
      { name: 'Health-education writing and editing' },
    ],
  },
];

/** Skills whose proof is a sample still waiting for Osama's word (src/data/pending.ts) stay off this build. */
export const skills = allSkills.map((g) => ({
  ...g,
  items: g.items.filter((i) => !i.proof || !i.proof.href.startsWith('work/samples/#') || shown(i.proof.href.split('#')[1])),
}));

export const education = [
  {
    degree: 'Bachelor of Medicine and Surgery (MBBS)',
    org: 'Al-Azhar University – Gaza, Faculty of Medicine',
    period: '2020 – 2026',
    note: 'Weighted average 80%+ (Very Good)',
  },
  {
    degree: 'Access Microscholarship Programme, English language',
    org: 'AMIDEAST Gaza, funded by the U.S. Department of State',
    period: '2016 – 2018',
  },
];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  {
    name: 'English',
    level: 'Advanced (C1): TOEFL iBT 97, Duolingo English Test 135',
    verify: { href: 'https://certs.duolingo.com/kxz0liui411qwi4f', label: 'Verify Duolingo score' },
  },
];

export type Credential = { name: string; issuer: string; date?: string; url?: string; todo?: string };

export const credentials: Credential[] = [
  { name: 'Prevention of Sexual Exploitation and Abuse (PSEA)', issuer: 'DisasterReady', date: 'December 2026', todo: 'Add certificate link.' },
  { name: 'Microsoft Excel', issuer: '', todo: 'Which Excel course or test? Add issuer, date and link.' },
  { name: 'Infection Prevention and Control, Risk Communication and Emergency Preparedness', issuer: '', todo: 'Add issuer and date.' },
  {
    name: 'CodeMap software development programme, 144 hours',
    issuer: 'TAQAT Academy',
    date: 'November 2026',
    url: 'https://taqat.academy/verify/TQ-2026-00415',
  },
  { name: 'AI Fluency for Students', issuer: 'Anthropic', date: '2025' },
];

export type Award = { name: string; issuer: string; detail: string; date?: string; todo?: string };

export const awards: Award[] = [
  {
    name: 'Winner, Palestine-wide medical knowledge competition',
    issuer: 'PalMed with PMSA Palestine',
    detail: 'One of a university team of three, against teams from universities across Palestine. USMLE-style Step 1 and Step 2 questions.',
    todo: 'Add the year of the competition.',
  },
];

/** Short extracts from signed reference letters. Contact details are given on request, never on the site. */
export type Reference = { name: string; role: string; relation: string; quotes: string[] };

export const references: Reference[] = [
  {
    name: 'Dr Ihab Saleh',
    role: 'Junior Clinical Fellow, Emergency Medicine, Imperial College Healthcare NHS Trust',
    relation: 'Informal mentor since late 2025',
    quotes: [
      'He came with specific problems, not general requests for help, and returned having tried something, often with a view on whether it had worked.',
      'His emails and written work have been clear and well organised throughout.',
    ],
  },
  {
    name: 'Dr Mohamed Riyad Zughbur',
    role: 'Dean, Faculty of Medicine, Al-Azhar University – Gaza',
    relation: 'Taught endocrinology and oversaw the winning competition team',
    quotes: [
      'His team won the competition. The result reflects his readiness to work beyond the curriculum and to perform well under pressure against strong peers.',
      'Pursuing this work [StudyBuddy AI and Luminary] alongside a full medical programme shows real initiative and a practical interest in how technology can widen access to medical knowledge.',
    ],
  },
];
