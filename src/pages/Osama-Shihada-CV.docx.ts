// The CV as a Word file, built at build time from src/data/profile.ts.
import type { APIRoute } from 'astro';
import { cvDocx } from '../lib/cv.ts';
import { profile } from '../data/profile.ts';
import { url } from '../lib';

export const GET: APIRoute = ({ site }) => {
  const home = (site?.toString() ?? '').replace(/\/$/, '') + url('');
  return new Response(new Uint8Array(cvDocx(home, profile.updated)), {
    headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  });
};
