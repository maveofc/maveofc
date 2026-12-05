// Run with: node scripts/build-profile-typography.mjs
// Uses the exact Geist fonts supplied in the Victor Studios reference.
import { readFile, mkdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('assets/typography/', root);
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

const categories = [
  ['languages', 'Languages'],
  ['databases', 'Databases'],
  ['data-science', 'Data Science and Machine Learning'],
  ['backend', 'Backend'],
  ['developer-tools', 'Developer Tools'],
];

for (const [theme, text, muted, background] of [
  ['dark', '#f0f6fc', '#9aa8bc', '#0d1117'],
  ['light', '#0f172a', '#576579', '#f8fafc'],
]) {
  const directory = new URL(`${theme}/`, output);
  await mkdir(directory, { recursive: true });
  const save = (name, source) => writeFile(new URL(`${name}.svg`, directory), source);
  await save('hero', svg('Ravi Kumar Sharma', 250, `
<rect width="1280" height="250" rx="16" fill="${background}"/>
<circle cx="1180" cy="36" r="170" fill="#3b82f6" opacity="0.07"/>
<circle cx="1180" cy="36" r="116" fill="none" stroke="#3b82f6" stroke-opacity="0.15"/>
<text x="48" y="58" fill="#3b82f6" font-family="GeistMono,monospace" style="font-family:GeistMono,monospace" font-size="15" font-weight="500" letter-spacing="3">MAVEOFC / PROFILE</text>
<text x="44" y="143" fill="${text}" font-size="76" font-weight="800" letter-spacing="-2.5">Ravi Kumar Sharma</text>
<rect x="48" y="174" width="90" height="4" rx="2" fill="url(#blue)"/>
<path d="M0 222 Q320 190 640 225 T1280 218 V250 H0Z" fill="#3b82f6" opacity="0.12"/>`, true));

  for (const [name, label, title, note] of [
    ['tech-stack', '01 / TECH STACK', 'Tech Stack', ''],
    ['activity', '02 / ACTIVITY', 'Building in Public', 'Updated daily by GitHub Actions'],
  ]) {
    await save(name, svg(title, 120, `
<text x="4" y="30" fill="#3b82f6" style="font-family:GeistMono,monospace" font-size="15" font-weight="500" letter-spacing="3">${label}</text>
<text x="0" y="82" fill="${text}" font-size="44" font-weight="800" letter-spacing="-1">${title}</text>
${note ? `<text x="1276" y="82" text-anchor="end" fill="${muted}" font-size="18" font-weight="400">${note}</text>` : ''}
<rect y="106" width="1280" height="2" fill="url(#rule)"/>`, true));
  }

  for (const [name, title] of categories) {
    await save(name, svg(title, 54, `<text x="0" y="36" fill="${text}" font-size="28" font-weight="600" letter-spacing="-0.4">${title}</text>`));
  }
}

console.log('Generated 16 SVGs with embedded Geist fonts in assets/typography.');
