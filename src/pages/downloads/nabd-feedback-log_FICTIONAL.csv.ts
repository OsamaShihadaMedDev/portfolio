// The feedback log from the Work samples page as a CSV file, built from the same rows the page shows.
import type { APIRoute } from 'astro';
import { data } from '../../data/samples.ts';

export const GET: APIRoute = () =>
  new Response(data.triage?.csv ?? '', {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
