// The StudyBuddy dashboard figures as a CSV file, built from the same data as the page.
// Aggregate counts only: nothing in it identifies a person.
import type { APIRoute } from 'astro';
import { funnel, activity, dailyUsers, openAccess, withoutTopTwo, subjects, cardiologyShare } from '../../../data/studybuddy';

const FIRST = 'First 8 days from 29 Oct 2026, snapshot 6 Nov 2026';
const OPEN = 'First 6 days open to all students, from 13 Nov 2026';

type Row = [section: string, measure: string, period: string, value: string | number, note: string];

const rows: Row[] = [
  ...funnel.map((f): Row => ['Sign-up to regular use', f.label, FIRST, f.n, [f.approx ? 'approximate' : '', f.note].filter(Boolean).join('; ')]),
  ...activity.flatMap((a): Row[] => [
    ['Activity', a.measure, '8 days before the programme', a.before, 'all accounts'],
    ['Activity', a.measure, '8 days during the programme', a.during, 'all accounts'],
  ]),
  ['Activity', 'Daily active users', '8 days before the programme', dailyUsers.before, 'all accounts'],
  ['Activity', 'Daily active users', '8 days during the programme', dailyUsers.during, 'all accounts'],
  ...openAccess.map((f): Row => ['After opening to all students', f.label, OPEN, f.n, f.note]),
  ['After opening to all students', 'Question-bank answers without the two heaviest accounts', 'Week before opening to all students', withoutTopTwo.before, ''],
  ['After opening to all students', 'Question-bank answers without the two heaviest accounts', OPEN, withoutTopTwo.during, ''],
  ['Most practised subjects', 'Cardiology share of question-bank answers (%)', FIRST, cardiologyShare, 'approximate'],
  ...subjects.map((s, i): Row => ['Most practised subjects', `Rank ${i + 1}`, FIRST, s, '']),
];

const cell = (v: string | number) => {
  const t = String(v);
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

export const GET: APIRoute = () => {
  const head = ['section', 'measure', 'period', 'value', 'note'];
  // A byte-order mark so Excel opens the en dashes and apostrophes correctly.
  const body = '﻿' + [head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
  return new Response(body, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
