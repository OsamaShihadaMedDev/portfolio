// The two health tools besides StudyBuddy AI. The home-page cards and work/tools/ both read from here.
// Facts come from each project's own code and notes, and from a run on the live site on 13 December 2026.
import type { ImageMetadata } from 'astro';
import luminaryCover from '../assets/tools/luminary-cover.png';
import clinicalCover from '../assets/tools/clinical-reasoning-cover.png';

export type Step = { title: string; text: string };
export type Tool = {
  id: 'luminary' | 'clinical-reasoning';
  name: string;
  /** One line for the home-page card. */
  line: string;
  task: string;
  why: string;
  built: string;
  made: string;
  cover: ImageMetadata;
  coverAlt: string;
  steps: Step[];
  limits: string[];
  demo: string;
  /** Set to false to hide the demo button, for example while the live site is returning errors. */
  demoReady: boolean;
};

const MADE = 'Osama designed the clinical logic and directed the build, using an AI coding assistant.';

export const tools: Tool[] = [
  {
    id: 'luminary',
    name: 'Luminary',
    line: 'Answers clinical questions from published studies, with sources and a confidence grade.',
    task: 'Type a clinical question, and Luminary finds published studies, sums them up in plain language and links each statement to its source.',
    why: 'Clinical or programme questions that need an answer with sources a colleague can check.',
    built: 'August – September 2026',
    made: MADE,
    cover: luminaryCover,
    coverAlt: 'Luminary’s start page: “Ask a question. Get the evidence.” above a search box with three example questions.',
    steps: [
      { title: 'Ask in plain language', text: 'For example: does zinc shorten acute diarrhoea in children under five?' },
      { title: 'It searches medical databases', text: 'PubMed, Europe PMC and OpenAlex. Questions about treatment, diagnosis or prognosis go to at least two of them.' },
      { title: 'It puts stronger studies first', text: 'Guidelines and trials rank above smaller studies, and at most ten papers go into the answer.' },
      { title: 'It writes a cited answer', text: 'Each citation leads to the paper it came from. The answer is marked high, moderate, low or insufficient evidence, and lists its own limits.' },
    ],
    limits: [
      'It checks that each citation points to a paper it really found. It does not check that the paper supports the sentence, so open the paper before relying on it.',
      'A database can fail to respond. In the example above only PubMed answered, so the ten papers all come from there.',
      'The confidence grade is given by AI and has not been tested against expert reviewers.',
      'It is a reading aid. Clinical decisions need a clinician.',
    ],
    demo: 'https://luminary-10bh.onrender.com',
    demoReady: true,
  },
  {
    id: 'clinical-reasoning',
    name: 'Clinical Reasoning Assistant',
    line: 'Suggests what to ask a patient next, and updates the list of possible causes after each answer.',
    task: 'Enter a patient’s main complaint, age and risks, and the tool suggests which questions to ask next and what each one helps to rule out.',
    why: 'Practising history-taking and triage on invented cases.',
    built: 'June – July 2026',
    made: MADE,
    cover: clinicalCover,
    coverAlt: 'The assistant’s start page: boxes for the main complaint and patient details, beside a sample of the scored causes and suggested tests it produces.',
    steps: [
      { title: 'Enter the complaint', text: 'For example chest pain, with the patient’s age, sex and risk factors.' },
      { title: 'See the possible causes', text: 'Each has a score for how well it fits this patient, and the reason for that score.' },
      { title: 'Ask the suggested questions', text: 'Every question says what it helps to confirm or rule out.' },
      { title: 'The list updates', text: 'Each answer re-scores all the causes. Dangerous ones stay marked, even when they become less likely.' },
    ],
    limits: [
      'It is a demonstration on invented cases, not for use with real patients.',
      'It suggests questions. It does not diagnose, and the clinician decides at every step.',
      'The scores are AI estimates. They have not been tested with clinicians and do not yet cite guidelines.',
    ],
    demo: 'https://clinical-reasoning-assistant.onrender.com/',
    // Off since 13 December 2026: the start page opens, but every case ends in an error (the AI service refuses the request).
    demoReady: false,
  },
];

export const tool = (id: Tool['id']) => tools.find((t) => t.id === id)!;

/** One answer re-scoring two causes: invented patient, a man of 60 who smokes, with chest pain. From the project's test log, 22 June 2026. */
export const rescore = [
  { cause: 'Heart (blocked artery)', before: 75, after: 35 },
  { cause: 'Blood clot in the lung', before: 15, after: 85 },
];
