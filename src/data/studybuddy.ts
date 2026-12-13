// StudyBuddy early-access programme: the aggregate figures Osama approved for publication (see PRODUCT.md).
// The home-page preview and the case-study dashboard both read from here.

export type Step = { label: string; n: number; approx?: boolean; note: string };

/** First eight days of the programme. Snapshot 6 Nov 2026. */
export const funnel: Step[] = [
  { label: 'Enrolled', n: 156, note: 'signed up through the form' },
  { label: 'Activated', n: 31, note: 'redeemed their access code' },
  { label: 'Active', n: 25, note: 'used at least one feature' },
  { label: 'Regular', n: 5, approx: true, note: 'used it on most days' },
];

/** The same eight-day window, before the programme and during it. */
export const activity = [
  { measure: 'Question-bank answers', before: 56, during: 535 },
  { measure: 'Study sheets generated', before: 39, during: 113 },
];
export const dailyUsers = { before: 'about 5', during: '11–20' };

/** Free access from 13 Nov 2026, first six days. */
export const openAccess: Step[] = [
  { label: 'New accounts', n: 37, note: 'signed up' },
  { label: 'Tried a feature', n: 23, note: 'used anything once' },
  { label: 'Came back', n: 3, note: 'active on a second day' },
];

/** Question-bank answers in the open-access week, with and without the two heaviest accounts. */
export const withoutTopTwo = { before: 159, during: 163 };

export const subjects = ['Cardiology', 'Obstetrics and gynaecology', 'Haematology'];
export const cardiologyShare = 39;
