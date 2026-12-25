// Short pages for one kind of job each, linked from a cover letter or an application form: /for/<slug>/.
// They are not in the menu and not in search results. Each need points at work on this site; a sample that is
// not on this build of the site (see src/data/pending.ts) drops out of the list by itself.
// Facts only, from profile.ts and the samples. No "I", no claims without a link or a line on the CV.

/** A sample on the Work samples page (by its id), another page of the site (site-relative), or a section of this page (#id). */
export type Proof = { sample: string } | { href: string; label: string };
export type Need = { need: string; line: string; proof: Proof[] };
export type Role = {
  slug: string;
  /** The page title: what kind of job this page is for. */
  title: string;
  /** Job titles of this kind, as postings in Gaza name them. */
  postings: string[];
  lead: string;
  needs: Need[];
  /** Organisations from the experience list in profile.ts to show, in this order. */
  experience: string[];
};

const cv = (label: string): Proof => ({ href: 'cv/', label });
const study = (id: string, label: string): Proof => ({ href: `work/studybuddy/#${id}`, label });

export const roles: Role[] = [
  {
    slug: 'meal',
    title: 'For MEAL, information management and data roles',
    postings: ['MEAL Assistant', 'M&E Officer', 'Information Management Assistant', 'Data Entry Officer', 'Registration and targeting'],
    lead: 'Clinical training and data skills in one person. Each line below links to work that can be opened and checked.',
    needs: [
      { need: 'Data collection on phones', line: 'KoboToolbox forms with skip logic, limits and two languages.', proof: [{ sample: 'survey' }, { sample: 'screening' }] },
      { need: 'Clean data in Excel', line: 'Power Query, pivot tables, lookups, and totals that agree.', proof: [{ sample: 'weekly' }, { sample: 'monthly' }] },
      { need: 'Registers that catch mistakes', line: 'Entry rules, duplicate checks and dropdown lists.', proof: [{ sample: 'register' }] },
      {
        need: 'Indicators and monitoring',
        line: 'Each indicator with a definition, a source and a time for checking, reported plainly.',
        proof: [study('indicators', 'StudyBuddy indicators'), study('results', 'StudyBuddy results')],
      },
      { need: 'Feedback and complaints', line: 'Messages sorted by category and sensitivity; reports of abuse sent the same day.', proof: [{ sample: 'triage' }] },
      {
        need: 'Data protection and consent',
        line: 'Separate research consent, coded IDs, and personal data kept out of donor emails.',
        proof: [study('protection', 'StudyBuddy consent'), { sample: 'email' }],
      },
      { need: 'Reporting in English and Arabic', line: 'Donor updates and formal letters in both languages.', proof: [{ sample: 'email' }, { sample: 'letter' }] },
    ],
    experience: ['StudyBuddy AI', 'Guillain-Barré syndrome among war-displaced populations in Gaza', 'Nasser Medical Complex'],
  },
  {
    slug: 'health',
    title: 'For health field, health promotion and community roles',
    postings: ['Health Field Officer', 'Health Promotion Officer', 'Community Mobilisation Officer', 'Nutrition and screening teams'],
    lead: 'A medical graduate with war-time clinical experience in Khan Younis, health-education writing in Arabic and English, and the data skills to record what a team does.',
    needs: [
      {
        need: 'Clinical experience',
        line: 'Triage in a trauma bay during mass-casualty incidents, and almost four years in an OB/GYN outpatient clinic.',
        proof: [{ href: '#exp', label: 'Experience, below' }],
      },
      {
        need: 'Health education and risk communication',
        line: 'Public-health guidance to displaced families, and health-education content for public campaigns, checked for clinical accuracy and cultural fit.',
        proof: [{ href: '#exp', label: 'Experience, below' }],
      },
      { need: 'Working with communities', line: 'Feedback and complaints handled by sensitivity; notices about service changes in both languages.', proof: [{ sample: 'triage' }, { sample: 'letter' }] },
      { need: 'Screening and field data', line: 'Forms for nutrition screening and patient interviews; research data collected across several Gaza hospitals.', proof: [{ sample: 'screening' }, { sample: 'survey' }] },
      { need: 'Safeguarding', line: 'PSEA certificate, and reports of abuse sent to the focal point the same day.', proof: [{ sample: 'triage' }, cv('PSEA certificate, on the CV')] },
    ],
    experience: ['Nasser Medical Complex', 'Private clinic', 'PMSA public relations team', 'Guillain-Barré syndrome among war-displaced populations in Gaza'],
  },
  {
    slug: 'office',
    title: 'For office, administration and data entry roles',
    postings: ['Programme Assistant', 'Admin Assistant', 'HR Assistant', 'Data Entry Operator', 'Registration Clerk'],
    lead: 'Careful work with records, money and confidential information, in Arabic and English.',
    needs: [
      { need: 'Accurate data entry', line: 'Registers that refuse impossible entries; weekly lists cleaned and merged.', proof: [{ sample: 'register' }, { sample: 'weekly' }] },
      { need: 'Procurement', line: 'Three quotes, a bid analysis, a purchase order and a goods received note.', proof: [{ sample: 'procurement' }] },
      { need: 'Budgets', line: 'One month of vouchers in two currencies, checked against six budget lines.', proof: [{ sample: 'budget' }] },
      { need: 'Filing and records', line: 'A shared folder renamed and filed so anyone can find a document.', proof: [{ sample: 'filing' }] },
      { need: 'Letters and emails', line: 'Formal letters in Arabic and English; a donor email reviewed with track changes.', proof: [{ sample: 'letter' }, { sample: 'email' }] },
      {
        need: 'Confidentiality',
        line: 'Patient names and ID numbers taken out of file names and donor emails; PSEA certificate.',
        proof: [{ sample: 'filing' }, { sample: 'email' }, cv('PSEA certificate, on the CV')],
      },
    ],
    experience: ['Private clinic', 'Upwork', 'PMSA public relations team', 'Taqat Academy'],
  },
];
