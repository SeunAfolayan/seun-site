// Builds index.html from src/page.html and src/content.mjs.
// Run after any content or layout change: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import * as C from './src/content.mjs';

const me = C.SAME_AS.map(u => `<link rel="me" href="${u}">`).join('\n');
const parts = {
  SITE: C.SITE,
  THESIS: C.THESIS,
  SUB: C.SUB,
  EMAIL: C.EMAIL,
  ME: me,
  JSONLD: C.jsonld(),
  HERO_ICONS: C.heroIcons(),
  FOOT_ICONS: C.footIcons(),
  WORLD: C.world(),
  WORK: C.work(),
  PARTNER_CLIPS: C.partnerClips(),
  PARTNER_COUNT: String(C.partnerCount),
  CATS: C.cats(),
  CREDENTIALS: C.credentials()
};

let html = readFileSync(new URL('./src/page.html', import.meta.url), 'utf8');
html = html.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => {
  if (!(k in parts)) throw new Error('Unknown placeholder ' + m);
  return parts[k];
});
writeFileSync(new URL('./index.html', import.meta.url), '<!-- Built from src/ by build.mjs. Edit src/page.html and src/content.mjs, not this file. -->\n' + html);

// Plain-text summary for AI tools (llmstxt.org)
const strip = s => s.replace(/<[^>]+>/g, '');
const lines = [
  `# ${C.NAME}`, '',
  `> ${C.THESIS} ${C.SUB} London / Lagos.`, '',
  'Speaking, hosting and brand partnerships. Enquiries: ' + C.SITE + '/#enquire or ' + C.EMAIL, '',
  '## Links', ...C.SAME_AS.map(u => `- ${u}`), '',
  '## Work, newest first',
  ...C.W.map(x => `- ${x.d} · ${x.tag} · ${strip(x.t)} · ${strip(x.o)}${x.h ? ' · ' + x.h : ''}`)
];
writeFileSync(new URL('./llms.txt', import.meta.url), lines.join('\n') + '\n');
console.log('Built index.html and llms.txt');
