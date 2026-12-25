// Work waiting for Osama's word. A sample listed here is left out of the live site, and so are the skills that
// point to it, until its entry is removed (and its `made` line set in samples.ts). A page can be held back the same way.
// To preview them on this computer: SHOW_DRAFTS=1 npm run build (or npm run dev, which always shows them).
export const pending: Record<string, string> = {
  screening: 'Who found and fixed the ten problems in the screening form, and who wrote the fix log?',
};

const drafts = process.env.SHOW_DRAFTS === '1' || import.meta.env.DEV;

/** True when a sample may appear on this build of the site. */
export const shown = (id: string) => drafts || !(id in pending);
