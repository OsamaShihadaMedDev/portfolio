// Work waiting for Osama's word. A sample listed here is left out of the live site, and so are the skills that
// point to it, until its entry is removed (and its `made` line set in samples.ts). The same goes for the Arabic page.
// To preview them on this computer: SHOW_DRAFTS=1 npm run build (or npm run dev, which always shows them).
export const pending: Record<string, string> = {
  survey: 'Who built the exit survey form: Osama alone, or with an AI assistant? The file was written by a script in the chat and never saved in Excel.',
  screening: 'Who found and fixed the ten problems in the screening form, and who wrote the fix log?',
  ar: 'Is the name spelt أسامة شحادة in Arabic? Read the Arabic page (ar/) and correct anything that does not sound right.',
};

const drafts = process.env.SHOW_DRAFTS === '1' || import.meta.env.DEV;

/** True when a sample may appear on this build of the site. */
export const shown = (id: string) => drafts || !(id in pending);
