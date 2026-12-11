// The CV as plain text, for application forms that ask you to paste it in.
import type { APIRoute } from 'astro';
import { cvText } from '../lib/cv.ts';
import { url } from '../lib';

export const GET: APIRoute = ({ site }) => {
  const home = (site?.toString() ?? '').replace(/\/$/, '') + url('');
  return new Response(cvText(home), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
