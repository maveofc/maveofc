// Run with: node scripts/build-profile-typography.mjs
// Uses the exact Geist fonts supplied in the Victor Studios reference.
import { readFile, mkdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('assets/', root);
const geist = (await readFile(new URL('fonts/Geist.ttf', output))).toString('base64');
const mono = (await readFile(new URL('fonts/GeistMono.ttf', output))).toString('base64');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function svg(title, height, content, withMono = false) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="${height}" viewBox="0 0 1280 ${height}" role="img" aria-labelledby="title">
<title id="title">${escape(title)}</title>
<defs><style>
@font-face{font-family:Geist;src:url(data:font/ttf;base64,${geist}) format('truetype');font-weight:100 900;}
${withMono ? `@font-face{font-family:GeistMono;src:url(data:font/ttf;base64,${mono}) format('truetype');font-weight:100 900;}` : ''}
text{font-family:Geist,sans-serif;}
</style><linearGradient id="blue"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#60a5fa"/></linearGradient>
<linearGradient id="rule"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/></linearGradient></defs>
${content}
</svg>\n`;
}

for (const [theme, text, muted] of [
  ['dark', '#f0f6fc', '#9aa8bc'],
  ['light', '#0f172a', '#576579'],
]) {
  const directory = new URL(`${theme}/`, output);
  await mkdir(directory, { recursive: true });
  const save = (name, source) => writeFile(new URL(`${name}.svg`, directory), source);

  for (const [name, label, title, note] of [
    ['tech-stack', '01 / TECH STACK', 'Tech Stack', ''],
    ['activity', '02 / ACTIVITY', 'Building in Public', 'Updated daily by GitHub Actions'],
    ['connect', '03 / CONNECT', 'Let’s Connect', ''],
  ]) {
    await save(name, svg(title, 120, `
<text x="4" y="30" fill="#3b82f6" style="font-family:GeistMono,monospace" font-size="15" font-weight="500" letter-spacing="3">${label}</text>
<text x="0" y="82" fill="${text}" font-size="44" font-weight="800" letter-spacing="-1">${title}</text>
${note ? `<text x="1276" y="82" text-anchor="end" fill="${muted}" font-size="18" font-weight="400">${note}</text>` : ''}
<rect y="106" width="1280" height="2" fill="url(#rule)"/>`, true));
  }

}

console.log('Generated 6 SVGs with embedded Geist fonts in assets.');
