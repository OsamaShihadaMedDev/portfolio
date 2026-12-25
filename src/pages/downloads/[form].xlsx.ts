// The form files of the Work samples page (samples/forms/), each written to downloads/ only when its sample is
// on this build of the site. A sample waiting in src/data/pending.ts has no file at a public address.
import fs from 'node:fs';
import type { APIRoute, GetStaticPaths } from 'astro';
import { servedForms } from '../../data/samples.ts';

export const getStaticPaths = (() =>
  servedForms.map((f) => ({ params: { form: f.name.replace(/\.xlsx$/, '') }, props: { file: f.file } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(fs.readFileSync(props.file as string), {
    headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
  });
