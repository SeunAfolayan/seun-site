// Content and markup for the site. Edit here, then run: node build.mjs
// Everything renders to static HTML so search engines and AI tools can read it without running JavaScript.

export const SITE = 'https://seunafolayan.com';
export const NAME = 'Seun Afolayan-Imthiyaz';
export const EMAIL = 'seunafolayan1999@gmail.com';
export const THESIS = 'I spend an inordinate amount of time thinking about money, culture, taste, work + beautiful things.';
export const SUB = 'Founder of Society Girl Capital. Head of Product at Bamboo.';
// A plain factual summary for search engines and AI tools (every fact here is also on the page)
export const BIO = 'Seun Afolayan-Imthiyaz is a London-based product leader and founder. She is Head of Product at Bamboo and founder of Society Girl Capital, was previously a Vice President at Goldman Sachs, and is studying for a Masters in Finance at London Business School. She speaks, hosts and works with brands on technology, financial markets and wealth creation, emerging markets and the economics of culture.';

const ap = 'https://podcasts.apple.com/us/podcast/';
const ext = h => h && h.startsWith('http') ? ' target="_blank" rel="noopener"' : '';

/* Social links: label: [url, icon] */
const ICONS = {
 'Instagram': ['https://www.instagram.com/shayaf__/', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'],
 'LinkedIn': ['https://www.linkedin.com/in/oluwaseunafolayan', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.5v6M8 7.5v.1M11.5 16.5v-6m0 2.8c0-1.8 1.1-2.8 2.4-2.8 1.4 0 2.1.9 2.1 2.8v3.2"/></svg>'],
 'Substack': ['https://shayaf.substack.com/', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 4h14v2.2H5zM5 8.2h14v2.2H5zM5 12.4h14V21l-7-3.9L5 21z"/></svg>'],
 'TikTok': ['https://www.tiktok.com/@shayaf__', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.1c-1.5 0-2.9-.4-4-1.2v6.4c0 3.4-2.6 5.8-5.8 5.8S5 18.6 5 15.4c0-3.4 2.9-5.9 6.3-5.6v3.2c-1.5-.3-3.1.7-3.1 2.4 0 1.4 1.1 2.6 2.6 2.6 1.6 0 2.6-1.2 2.6-2.8V3h3.2z"/></svg>'],
 'Threads': ['https://www.threads.net/@shayaf__', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M16.6 11.2c-.3-2.6-1.9-4-4.4-4-1.7 0-3 .7-3.7 2"/><path d="M8.2 12.6c0-1.6 1.4-2.5 3.6-2.5 3.2 0 5.3 1.6 5.3 4.6 0 3.3-2.6 5.6-5.6 5.6-4.3 0-6.9-3-6.9-8.3S7.2 3.7 12 3.7c3.6 0 6 1.8 6.9 4.9"/><path d="M14.6 12.3c.2 2.3-.9 3.8-2.8 3.8-1.4 0-2.3-.8-2.3-1.9 0-1.4 1.3-2.2 3.4-2.2"/></svg>'],
 'X': ['https://x.com/shayaf_', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3.5h3l-6.6 7.6 7.8 9.4h-6.1l-4.8-5.8-5.5 5.8h-3l7-7.5L2.1 3.5h6.2l4.3 5.3zm-1 15.3h1.7L7.3 5.1H5.5z"/></svg>'],
 'Email': ['mailto:' + EMAIL, '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.8 6.5 12 13l8.2-6.5"/></svg>']
};
const HERO_ICONS = ['Instagram', 'LinkedIn', 'Substack', 'Email'];
const FOOT_ICONS = ['Instagram', 'LinkedIn', 'Substack', 'TikTok', 'Threads', 'X', 'Email'];
export const SAME_AS = ['Instagram', 'LinkedIn', 'Substack', 'TikTok', 'Threads', 'X'].map(n => ICONS[n][0]);
const iconLinks = names => names.map(n => { const [h, s] = ICONS[n]; return `<a href="${h}"${ext(h)} aria-label="${n}">${s}</a>`; }).join('');
export const heroIcons = () => iconLinks(HERO_ICONS);
export const footIcons = () => iconLinks(FOOT_ICONS);

/* My world: four pillars, each with a looping clip */
const PILLARS = [
 {c: 'c1', vid: 'world-money', pos: '62% 50%', t: 'Money', l: 'Who creates value, how money is made and who ultimately owns what.'},
 {c: 'c2', vid: 'world-culture', pos: '50% 25%', t: 'Culture', l: 'Yoruba, Lagosian, Londoner. Sri Lankan Tamil by marriage.'},
 {c: 'c3', vid: 'world-taste', pos: '62% 50%', t: 'Taste', l: 'Particular about good design, quality and exceptional craftsmanship.'},
 {c: 'c4', vid: 'world-good-company', pos: '70% 50%', t: 'Good Company', l: 'Salons, dinners and rooms where women think out loud.'}
];

/* Partnerships: what she offers */
const CATS = [
 ['Brand partnerships', 'Strategic brand associations, creative campaigns and long-term ambassadorships.'],
 ['Speaking', 'Keynotes and panels on technology, financial markets and wealth creation, emerging markets and the economics of culture.'],
 ['Hosting', 'Panel moderation, fireside conversations, private dinners and curated brand experiences.']
];
export const KNOWS_ABOUT = ['Technology', 'Product management', 'Financial markets', 'Wealth creation', 'Emerging markets', 'The economics of culture', 'Alternative investing'];

/* Partnerships clips, in order */
const PARTNER_CLIPS = [
 ['partner-real-estate-moderating', 'Real Estate, Real Returns?', 'Moderating'],
 ['partner-culture-as-capital-room', 'Culture as Capital', 'The room'],
 ['partner-to-all-the-girls', 'TATG Podcast', 'In conversation'],
 ['partner-dinner', 'The atmosphere', 'Candlelit dinner']
];

/* Everything, newest first. d = date, tag = type, t = title, o = who/where/what, h = link, st = status label (shown until `until`) */
export const W = [

 {d:'Jan 2027',tag:'Hosting',t:'Stake Summit, Canada',o:'Strategy · Toronto · Ambition, wealth and ownership for Africans in the diaspora',st:'next',until:'2027-01-17T23:59:59',h:'https://stakesummit.co'},
 {d:'Dec 2026',tag:'Hosting',t:'Stake 50',o:'Strategy · An annual list of 50 Africans in the global diaspora',h:'https://stakesummit.co/stake-50'},
 {d:'Dec 2026',tag:'Podcast',t:'Africalypso: Stake Summit, Ep. 112',o:'With Fike and Somto, on ambition, ownership and what it takes to build from the diaspora',h:'https://shows.acast.com/the-africalypso-podcast/episodes/episode-112-stake-summit-ft-fike-seun-somto-many-disclaimers'},
 {d:'Nov 2026',tag:'Hosting',t:'Acquired Taste: A Conversation on Unconventional Investments',o:'Society Girl Capital with Aurelia Privé',h:'https://www.aureliaprive.com/acquiredtaste/rsvp'},
 {d:'Oct 2026',tag:'Speaking',t:'Future of Finance: What Happens When Everyone Has Access?',o:'Black Tech Fest, London · Panellist',h:'https://www.joinbtf.com/sessions/future-of-finance'},
 {d:'Oct 2026',tag:'Credential',t:'Leveraged Buyout (LBO) Modeling',o:'Wall Street Prep · Certification'},
 {d:'Sep 2026',tag:'Honour',t:'Lead Student Ambassador',o:'London Business School · Masters in Finance'},
 {d:'Aug 2026',tag:'Hosting',t:'Stake Summit, UK',o:'Strategy, co-host · London · A day on ambition, wealth and ownership for Africans in the UK',h:'https://luma.com/a5kscpbi'},
 {d:'Aug 2026',tag:'Podcast',t:'Moving Abroad, the African Immigrant Dream and the Danger of Getting Comfortable',o:"Let's Have Drinks · with Aisha Hussaini",h:'https://open.spotify.com/episode/4FijtPd9hEH7PtALek1MNs'},
 {d:'Jul 2026',tag:'Hosting',t:'Real Estate, Real Returns? Practical Routes into Property Investing',o:'Society Girl Capital · with Bayo and Seun Arowolo',h:'https://luma.com/gqsg6lbr'},
 {d:'Jul 2026',tag:'Press',t:'Meet the Team Behind Stake Summit',o:'Stake Summit',h:'https://x.com/thestakesummit/status/2074878255908172005'},
 {d:'Jun 2026',tag:'Honour',t:'Women in Finance Scholarship',o:'London Business School'},
 {d:'Jun 2026',tag:'Hosting',t:'Culture as Capital: Investing in Creative Tech and Media',o:'Society Girl Capital · fireside with Waithera Chege',h:'https://luma.com/kvmf2yo1'},
 {d:'Apr 2026',tag:'Credential',t:'CFA Investment Foundations',o:'CFA Institute · Certificate'},
 {d:'Oct 2025',tag:'Speaking',t:'Built Different: what it takes to build brilliant products and keep them secure',o:'POCIT x GitLab, London · Panellist',h:'https://luma.com/hfmi2yyu'},
 {d:'Sep 2025',tag:'Press',t:'6 Black British Women Product Leaders You Should Know',o:'People of Color in Tech',h:'https://peopleofcolorintech.com/articles/6-black-british-women-product-leaders-you-should-know/'},
 {d:'May 2025',tag:'Podcast',t:'What Happens When Someone Dies in the Diaspora, S2 Ep. 8',o:'To All the Girls Who Have Moved Before · Grief far from home, with Ada and Zikora',h:ap+'tatg-s2e8-what-happens-when-someone-dies-in-the/id1733562109?i=1000709417126'},
 {d:'May 2025',tag:'Podcast',t:'From Wife to Single Mum in Her 20s, S2 Ep. 5',o:'To All the Girls Who Have Moved Before · Ife on young love, divorce and rebuilding',h:ap+'tatg-s2e5-from-wife-to-single-mum-in-her-20s-ifes-journey/id1733562109?i=1000705673037'},
 {d:'Apr 2025',tag:'Podcast',t:'Wedding Planning, Part 2, S2 Ep. 3',o:'To All the Girls Who Have Moved Before · Planning my wedding, continued',h:ap+'tatg-s2e3-part-2-seuns-wedding-planning-gist-contd/id1733562109?i=1000703068005'},
 {d:'Apr 2025',tag:'Podcast',t:'A Proposal in Singapore, S2 Ep. 3',o:'To All the Girls Who Have Moved Before · My surprise proposal, and the planning that followed',h:ap+'tatg-s2e3-part-1-seuns-proposal-in-singapore-and/id1733562109?i=1000703012971'},
 {d:'Mar 2025',tag:'Speaking',t:'EmpowHER: The Challenges Facing Women in Engineering',o:'Women in Engineering Society, City, University of London · Panellist and speaker'},
 {d:'Feb 2025',tag:'Speaking',t:'How Women Are Leading the Way in Technology, Engineering and Consulting',o:'Bright Network Women in TEC, London · Panellist',h:'https://www.brightnetwork.co.uk/bright-network-events/bright-network-women-in-tec-february-2025'},
 {d:'Jun 2024',tag:'Speaking',t:'Career Journeys with Goldman Sachs',o:'Urban Synergy · Panellist',h:'https://urbansynergy.com/2024/07/career-journeys-explored-with-goldman-sachs/'},
 {d:'May 2024',tag:'Podcast',t:'Navigating Life After Your Kids Move Abroad, S1 Ep. 11',o:'To All the Girls Who Have Moved Before · An honest conversation with my mum',h:ap+'tatg-episode-11-a-conversation-with-seuns-mum/id1733562109?i=1000654635351'},
 {d:'Apr 2024',tag:'Podcast',t:'Moving Abroad for Love and Becoming a Mum, S1 Ep. 8',o:'To All the Girls Who Have Moved Before · Chidera on a new country and a first baby',h:ap+'tatg-episode-8-moving-abroad-for-love-and-becoming-a-mum/id1733562109?i=1000652451727'},
 {d:'2023–24',tag:'Hosting',t:'Dara London',o:'Co-founder · Meaningful connections for Black women through community, stories and enjoyment',h:'https://www.instagram.com/reel/CtXRzI9RDqn/'},
 {d:'Jan 2024',tag:'Speaking',t:'The Art of Networking',o:'ECX 4.0, University of Lagos · Speaker',h:'https://x.com/engcareerexpo/status/1748002964071927962'},
 {d:'Dec 2023',tag:'Writing',t:'Get. it. out.',o:'Substack · On taking in other people’s ideas, and putting your own back out',h:'https://shayaf.substack.com/p/get-it-out'},
 {d:'Oct 2023',tag:'Speaking',t:'Build with Purpose',o:'Black Tech Fest, main stage · Speaker',h:'https://youtu.be/vOhYRaGLVQ8?t=282'},
 {d:'Apr–Sep 2023',tag:'Honour',t:'Women’s Career Strategies Initiative',o:'Goldman Sachs · Selected for a merit-based leadership programme'},
 {d:'Aug 2023',tag:'Honour',t:'GET /Speaking',o:'Women in APIs x Google · Selected for a public speaking programme'},
 {d:'Mar 2023',tag:'Podcast',t:'Software Engineering to Product at Goldman Sachs, Ep. 1',o:'Blaq Byte · Career Switcher Series',h:'https://www.buzzsprout.com/2115341/episodes/12425380-career-switcher-series-episode-1-switching-from-software-engineering-to-product-management-at-goldman-sachs-ft-seun-afolayan'},
 {d:'Nov 2022',tag:'Press',t:'A Day in the Life',o:'Girls Talk London',h:'https://www.girlstalklondon.com/meet-shay-afolayan-product-manager-for-the-ui-toolkit-team-at-goldman-sachs/'},
 {d:'Aug 2022',tag:'Writing',t:'algorithms and lifestyle design',o:'Substack · Curating our identity in a world that actively does it for us',h:'https://shayaf.substack.com/p/algorithms-and-lifestyle-design'},
 {d:'Feb 2022',tag:'Writing',t:'Is there more to life than this?',o:'Substack · On safe paths, daydreams and the roads not taken',h:'https://shayaf.substack.com/p/is-there-more-to-life-than-this'},
 {d:'Jan 2022',tag:'Honour',t:'Analyst Impact Fund, semi-finalist',o:'Goldman Sachs Gives · Our pitch for Operation Orphan, a children’s charity, received a $2,500 grant'},
 {d:'Oct 2021',tag:'Writing',t:'rabbit holes and math',o:'Substack · On comparison, and learning to love the process',h:'https://shayaf.substack.com/p/rabbit-holes-and-math'},
 {d:'Aug 2021',tag:'Writing',t:'practice makes.. practice?',o:'Substack · How to embrace the journey in a world that values perfection',h:'https://shayaf.substack.com/p/practice-makes-practice'},
 {d:'Jul 2021',tag:'Writing',t:'the myth of balance',o:'Substack · On living in seasons, not equal measures',h:'https://shayaf.substack.com/p/the-myth-of-balance'},
 {d:'Dec 2019',tag:'Writing',t:'you’re okay now: Twenty Nineteen in Review',o:'Medium · A first year in London and in tech, and learning to forgive myself',h:'https://medium.com/@seunafolayan1999/youre-okay-now-twenty-nineteen-in-review-cdafde23c84b'},
 {d:'Jan 2019',tag:'Writing',t:'Twenty Eighteen in Review',o:'Medium · Graduation, a Goldman Sachs internship and NYSC in Lagos',h:'https://medium.com/@seunafolayan1999/twenty-eighteen-in-review-29251e261633'}
];

const year = x => (x.d.match(/20\d\d/) || [''])[0];
export const pick = k => { const x = W.find(x => x.t.startsWith(k)); if (!x) throw new Error('No entry starting with: ' + k); return x; };

/* One row: a coloured box (type, or year inside a single-type list), title, details */
export const item = (x, o = {}) => {
 const st = x.st ? `<span class="st" data-until="${x.until || ''}">${x.st}</span>` : '';
 const body = `<span class="bx t-${x.tag.toLowerCase()}">${o.yr ? year(x) : x.tag}</span><div><b>${x.t}${st}</b><span class="m">${x.d} · ${x.o}</span></div>`;
 return x.h
  ? `<a class="it" data-tag="${x.tag}" href="${x.h}"${ext(x.h)}>${body}<i class="ar" aria-hidden="true">→</i></a>`
  : `<div class="it" data-tag="${x.tag}">${body}<i></i></div>`;
};
const list = (keys, o) => `<div class="list">${keys.map(pick).map(x => item(x, o)).join('')}</div>`;
const viewAll = tag => `<button class="all" type="button" data-filter="${tag}">${tag ? 'View all' : 'Full timeline'} →</button>`;
const sec = (label, keys, tag) => `<div class="lrow"><p class="lbl">${label}</p>${tag ? viewAll(tag) : ''}</div>` + list(keys, {yr: true});

const vid = (name, pos, cls) => `<video${cls ? ` class="${cls}"` : ''} src="img/${name}.mp4" poster="img/${name}-poster.jpg" muted loop playsinline preload="none" aria-hidden="true"${pos ? ` style="object-position:${pos}"` : ''}></video>`;

/* Media cards in the Work tabs */
const cap = (x, eyebrow) => `<small>${eyebrow}</small><h3>${x.t}</h3><span>${x.o.split(' · ')[0]}</span>`;
const card = (x, media, eyebrow, cls = '', nav = '') =>
 `<div class="wcard${cls ? ' ' + cls : ''}"><div class="vis">${media}${nav}</div>${x.h ? `<a class="cap" href="${x.h}"${ext(x.h)}>${cap(x, eyebrow)}</a>` : `<div class="cap">${cap(x, eyebrow)}</div>`}</div>`;
// A YouTube talk that plays in place. The caption is not a link, so tapping it never leaves the page.
const ytCard = (x, id, start, poster, eyebrow, nav = '') =>
 `<div class="wcard"><div class="vis yt"><img src="img/${poster}.jpg" alt="${x.t}, ${x.o.split(' · ')[0]}" loading="lazy"><button class="play" type="button" data-yt="${id}" data-t="${start}" aria-label="Play ${x.t} here"><span></span></button>${nav}</div><div class="cap">${cap(x, eyebrow)}</div></div>`;
let rid = 0;
const reel = cards => {
 const id = 'reel' + (rid++), n = cards.length;
 const nav = i => n < 2 ? '' : `<span class="rnav">${i > 0 ? `<button type="button" data-r="${id}" data-d="-1" aria-label="Previous">‹</button>` : ''}${i < n - 1 ? `<button type="button" data-r="${id}" data-d="1" aria-label="Next">›</button>` : ''}</span>`;
 return `<div class="reel" id="${id}">${cards.map((c, i) => c(nav(i))).join('')}</div>`;
};

const TATG = W.filter(x => x.tag === 'Podcast' && x.o.startsWith('To All the Girls'));
const ESSAY = 'algorithms and lifestyle design';
const QUOTE = ['Our personalities are shaped by our experiences, our families, and our societies, but maybe they could also be shaped by ourselves. We can choose to start, be, and do anything - just not everything.', 'This deliberate thinking, where we reject the slow, passive restructuring of who we are, leads us to take charge of our narratives and construct the identities we want to put out into the world. Then, we can start to open our eyes, stop, ponder, and say, “wait, what do I really think about this?”'];

const PANELS = [
 ['selected', 'Selected', () => `<div class="sel">${
   card(pick('Acquired Taste'), vid('work-acquired-taste'), 'Nov 2026 · Salon', 'big')}${
   card(pick('6 Black British'), `<img src="img/press-pocit-black-british-women-product-leaders.jpg" alt="People of Color in Tech feature: 6 Black British Women Product Leaders You Should Know" loading="lazy">`, 'Sep 2025 · Press')}${
   card(pick('Future of Finance'), vid('work-built-different'), 'Oct 2026 · Panellist')}</div><div class="lrow end">${viewAll('')}</div>`],
 ['speaking', 'Speaking', () => reel([
   nav => card(pick('Built Different'), vid('work-built-different'), 'Oct 2025 · Panellist', '', nav),
   nav => ytCard(pick('Build with Purpose'), 'vOhYRaGLVQ8', 282, 'work-build-with-purpose', 'Oct 2023 · Speaker', nav)
  ]) + sec('Selected speaking', ['Future of Finance', 'Built Different', 'Build with Purpose', 'How Women Are Leading'], 'Speaking')],
 ['hosting', 'Hosting', () => reel([
   nav => card(pick('Acquired Taste'), vid('work-acquired-taste'), 'Nov 2026 · Salon', '', nav),
   nav => card(pick('Culture as Capital'), vid('work-culture-as-capital'), 'Jun 2026 · Fireside', '', nav)
  ]) + sec('Selected hosting', ['Culture as Capital', 'Stake Summit, UK', 'Dara London', 'Real Estate'], 'Hosting')],
 ['podcasts', 'Podcasts', () => `<div class="podcard"><div class="vis">${vid('work-to-all-the-girls')}</div><div class="cap"><small>Co-host · ${TATG.length} selected episodes · 2024 to 2025</small><h3>To All the Girls Who Have Moved Before</h3><p>Grief, love, marriage, motherhood and family, from women building lives far from home.</p></div><div class="eps" id="eps" hidden><div class="list">${TATG.map(x => item(Object.assign({}, x, {o: x.o.replace(/^To All the Girls Who Have Moved Before · /, '')}), {yr: true})).join('')}</div></div><button class="tog" type="button" aria-controls="eps" aria-expanded="false">Explore selected episodes</button></div>`
   + sec('Guest appearances', ['Africalypso', 'Moving Abroad, the African', 'Software Engineering to Product'], 'Podcast')],
 ['writing', 'Writing', () => { const x = pick(ESSAY); return `<a class="essay" href="${x.h}"${ext(x.h)}><div class="q"><small>Substack · ${x.d}</small><blockquote>${QUOTE.map(p => `<p>${p}</p>`).join('')}</blockquote></div><div class="ft"><h3>${x.t}</h3><span>${x.o.split(' · ').slice(1).join(' · ')}</span></div></a>`
   + sec('Selected writing', ['algorithms and lifestyle design', 'the myth of balance', 'Get. it. out.', 'Is there more to life', 'rabbit holes and math', 'practice makes'], 'Writing'); }],
 ['press', 'Press', () => sec('Selected press', ['6 Black British', 'A Day in the Life'], 'Press')]
];

/* Full timeline: every entry by year, folded */
const timeline = () => {
 const by = {};
 W.forEach(x => (by[year(x)] = by[year(x)] || []).push(x));
 const ys = Object.keys(by).sort((a, b) => b - a);
 const n = k => `${k} ${k === 1 ? 'entry' : 'entries'}`;
 return `<div class="tl" id="timeline" hidden><div class="lrow"><p class="lbl" id="tl-label">Everything, by year</p><span class="tla"><button class="all" type="button" data-clear hidden>Show everything</button><button class="all" type="button" data-close>Close</button></span></div>${
  ys.map((y, i) => `<details class="yr"${i === 0 ? ' open' : ''}><summary><b>${y}</b><span data-n="${by[y].length}">${n(by[y].length)}</span><i aria-hidden="true"></i></summary><div class="list">${by[y].map(x => item(x)).join('')}</div></details>`).join('')
 }</div>`;
};

export const work = () => {
 rid = 0;
 const tabs = PANELS.map(([id, label], i) => `<button type="button" role="tab" id="tab-${id}" aria-controls="p-${id}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${label}</button>`).join('');
 const panels = PANELS.map(([id, , f], i) => `<div class="panel" role="tabpanel" id="p-${id}" aria-labelledby="tab-${id}" tabindex="0"${i ? ' hidden' : ''}>${f()}</div>`).join('');
 return `<div class="tabw"><div class="tabs" role="tablist" aria-label="Work by type">${tabs}</div></div>${panels}${timeline()}`;
};

export const world = () => PILLARS.map((p, i) => `<article class="card ${p.c}"><span class="tg" aria-hidden="true">0${i + 1}</span>${vid(p.vid, p.pos, 'ph')}<h3>${p.t}</h3><p class="l">${p.l}</p></article>`).join('');
export const cats = () => CATS.map(([b, s]) => `<div><h3>${b}</h3><p>${s}</p></div>`).join('');
export const partnerClips = () => PARTNER_CLIPS.map(([n, a, b]) => `<figure class="shot">${vid(n)}<figcaption>${a}${b ? `<span>${b}</span>` : ''}</figcaption></figure>`).join('');

/* About: credentials, folded */
const CREDS = ['Women in Finance Scholarship', 'CFA Investment Foundations', 'Leveraged Buyout', 'Women’s Career Strategies', 'Analyst Impact Fund'];
export const credentials = () => `<details class="cred"><summary>Credentials</summary>${list(CREDS)}</details>`;

/* Structured data for search engines and AI tools */
export const jsonld = () => JSON.stringify({
 '@context': 'https://schema.org',
 '@graph': [
  {'@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: NAME, inLanguage: 'en-GB', about: {'@id': SITE + '/#person'}},
  {'@type': 'Person', '@id': SITE + '/#person', name: NAME, alternateName: ['Shay', 'Shay Afolayan', 'Seun Afolayan'], url: SITE + '/', image: SITE + '/img/seun-afolayan-imthiyaz.jpg', email: 'mailto:' + EMAIL,
   description: BIO, disambiguatingDescription: THESIS, jobTitle: ['Head of Product', 'Founder'],
   worksFor: {'@type': 'Organization', name: 'Bamboo', url: 'https://investbamboo.com'},
   affiliation: [{'@type': 'Organization', name: 'Society Girl Capital', url: 'https://www.societygirlcapital.com/'}, {'@type': 'CollegeOrUniversity', name: 'London Business School', url: 'https://www.london.edu'}],
   homeLocation: [{'@type': 'Place', name: 'London'}, {'@type': 'Place', name: 'Lagos'}],
   knowsAbout: KNOWS_ABOUT,
   hasCredential: W.filter(x => x.tag === 'Credential').map(x => ({'@type': 'EducationalOccupationalCredential', name: x.t, recognizedBy: {'@type': 'Organization', name: x.o.split(' · ')[0]}})),
   award: W.filter(x => x.tag === 'Honour' && !/Ambassador|GET \//.test(x.t)).map(x => `${x.t}, ${x.o.split(' · ')[0]} (${x.d})`),
   sameAs: SAME_AS},
  {'@type': 'Organization', name: 'Society Girl Capital', url: 'https://www.societygirlcapital.com/', founder: {'@id': SITE + '/#person'}}
 ]
});
