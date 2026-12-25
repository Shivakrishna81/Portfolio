// Downloads the current design from Stitch into design/stitch.html.
// Only read calls are used, so the Stitch project is never modified.
import { readFile, writeFile } from 'node:fs/promises';

const key = process.env.STITCH_API_KEY;
if (!key) {
  console.error('Set the STITCH_API_KEY environment variable first.');
  process.exit(1);
}

const path = (p) => new URL(`../${p}`, import.meta.url);
const { projectId, screenTitle } = JSON.parse(await readFile(path('design/stitch.json'), 'utf8'));

async function call(name, args) {
  const res = await fetch('https://stitch.googleapis.com/mcp', {
    method: 'POST',
    headers: {
      'X-Goog-Api-Key': key,
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
  });
  if (!res.ok) throw new Error(`Stitch ${name} failed: HTTP ${res.status}`);
  const { result, error } = await res.json();
  if (error || result?.isError) throw new Error(`Stitch ${name} failed: ${error?.message ?? result.content?.[0]?.text}`);
  return JSON.parse(result.content[0].text);
}

const { screens = [] } = await call('list_screens', { projectId });
const screen = screens.find((s) => s.title === screenTitle) ?? (screens.length === 1 ? screens[0] : null);
if (!screen) {
  throw new Error(`No screen titled "${screenTitle}". Found: ${screens.map((s) => s.title).join(', ') || 'none'}. Update design/stitch.json.`);
}

const { html } = await call('download_file', { name: screen.htmlCode.name });
if (!html?.includes('</html>')) throw new Error('Stitch returned an incomplete page. The saved design was not changed.');

const file = path('design/stitch.html');
const previous = await readFile(file, 'utf8').catch(() => '');
if (previous === html) {
  console.log('No design changes.');
} else {
  await writeFile(file, html);
  console.log('Design updated in design/stitch.html. Apply the layout and style difference to tailwind.config.ts and src/components/. Keep the text in src/content.ts.');
}
