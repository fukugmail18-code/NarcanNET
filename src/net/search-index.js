/**
 * The offline search index: trusted pages on overdose, Narcan, treatment and recovery, used when the server has no
 * AI key. Scoring is plain word overlap. Results past the index become buttons that carry the search to the open web.
 */

export const LOCAL = [
  ['https://www.samhsa.gov/find-help/national-helpline', 'SAMHSA National Helpline', 'Free, confidential, 24/7 treatment referral and information.', 'help helpline treatment rehab addiction call phone free'],
  ['https://findtreatment.gov/', 'FindTreatment.gov', 'Find licensed treatment for substance use near you.', 'treatment rehab find near me detox clinic methadone buprenorphine suboxone'],
  ['https://988lifeline.org/', '988 Suicide & Crisis Lifeline', 'Call or text 988 any time for crisis support.', 'crisis suicide help call text 988 mental health'],
  ['https://www.crisistextline.org/', 'Crisis Text Line', 'Text with a trained crisis counselor, any time.', 'crisis text help mental health counselor'],
  ['https://nida.nih.gov/publications/drugfacts/naloxone', 'Naloxone DrugFacts (NIDA)', 'What naloxone is, how it reverses an opioid overdose, how it is given.', 'narcan naloxone overdose reverse how works opioid'],
  ['https://nida.nih.gov/research-topics/opioids', 'Opioids (NIDA)', 'Research and plain facts on opioids, misuse and addiction.', 'opioid heroin fentanyl pills addiction research'],
  ['https://www.cdc.gov/stop-overdose/', 'Stop Overdose (CDC)', 'Signs of an overdose, fentanyl facts, and how to respond.', 'overdose signs fentanyl opioid cdc respond prevent'],
  ['https://www.cdc.gov/overdose-prevention/', 'Overdose Prevention (CDC)', 'Data, prevention programs and resources from the CDC.', 'overdose prevention data cdc program'],
  ['https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/information-about-naloxone-and-nalmefene', 'Naloxone and nalmefene (FDA)', 'The FDA on overdose-reversal medicines, including over-the-counter Narcan.', 'narcan naloxone nalmefene fda over the counter pharmacy'],
  ['https://www.narcan.com/', 'NARCAN Nasal Spray', 'The maker’s site: how to use the spray, where to buy.', 'narcan nasal spray buy pharmacy instructions'],
  ['https://neverusealone.com/', 'Never Use Alone', 'A hotline that stays on the line while you use and sends help if you stop answering.', 'alone use hotline spotter overdose watch'],
  ['https://nextdistro.org/', 'NEXT Distro', 'Naloxone by mail and harm-reduction supplies, state by state.', 'narcan naloxone free mail get supplies harm reduction'],
  ['https://harmreduction.org/', 'National Harm Reduction Coalition', 'Harm-reduction training, resources and programs.', 'harm reduction training syringe program resources'],
  ['https://www.getnaloxonenow.org/', 'Get Naloxone Now', 'Short online training on responding to an opioid overdose.', 'narcan naloxone training learn course respond overdose'],
  ['https://dancesafe.org/', 'DanceSafe', 'Drug checking, fentanyl test strips and drug info.', 'fentanyl test strips drug checking testing'],
  ['https://www.poison.org/', 'Poison Control', 'Online help and the national poison helpline.', 'poison control help call emergency pills'],
  ['https://www.networkforphl.org/', 'Network for Public Health Law', 'Explainers on Good Samaritan and naloxone access laws.', 'good samaritan law legal naloxone access state'],
  ['https://www.lac.org/', 'Legal Action Center', 'Legal help and rights for people in recovery.', 'legal rights recovery law discrimination'],
  ['https://www.redcross.org/take-a-class/first-aid', 'First aid classes (Red Cross)', 'First aid and CPR classes near you.', 'cpr first aid training class learn respond'],
  ['https://www.aa.org/', 'Alcoholics Anonymous', 'Find a meeting, in person or online.', 'meeting recovery alcohol support group 12 step'],
  ['https://na.org/', 'Narcotics Anonymous', 'Meetings for people recovering from drug addiction.', 'meeting recovery drugs support group 12 step narcotics'],
  ['https://www.smartrecovery.org/', 'SMART Recovery', 'Science-based mutual support meetings.', 'meeting recovery support group smart science'],
  ['https://recoverydharma.org/', 'Recovery Dharma', 'Peer-led recovery using meditation and Buddhist practice.', 'meeting recovery meditation support group'],
  ['https://www.nar-anon.org/', 'Nar-Anon', 'Support for families and friends of people who use drugs.', 'family friends support group loved one'],
  ['https://al-anon.org/', 'Al-Anon', 'Support for families and friends of people who drink.', 'family friends support group alcohol loved one'],
  ['https://www.shatterproof.org/', 'Shatterproof', 'Guides for families and people facing addiction.', 'family guide addiction stigma treatment'],
  ['https://drugfree.org/', 'Partnership to End Addiction', 'Help for families, including free coaching.', 'family parents help coaching addiction'],
  ['https://facesandvoicesofrecovery.org/', 'Faces & Voices of Recovery', 'Recovery community organizations and advocacy.', 'recovery community advocacy peer'],
  ['https://www.recoveryanswers.org/', 'Recovery Research Institute', 'Plain-language research on addiction recovery.', 'recovery research science treatment'],
  ['https://www.nami.org/', 'NAMI', 'Mental health support, education and a helpline.', 'mental health support helpline family'],
  ['https://www.veteranscrisisline.net/', 'Veterans Crisis Line', 'Crisis support for veterans and their families.', 'veteran crisis help military'],
  ['https://www.211.org/', '211', 'Local help with housing, food, health and more.', 'local help housing food shelter services'],
  ['https://en.wikipedia.org/wiki/Naloxone', 'Naloxone (Wikipedia)', 'History, how it works, and how it is used.', 'narcan naloxone encyclopedia history'],
  ['https://en.wikipedia.org/wiki/Harm_reduction', 'Harm reduction (Wikipedia)', 'The idea, its history and the evidence.', 'harm reduction encyclopedia evidence'],
  ['https://en.wikipedia.org/wiki/Opioid_overdose', 'Opioid overdose (Wikipedia)', 'Signs, causes and treatment of an opioid overdose.', 'overdose signs opioid encyclopedia'],
  ['https://en.wikipedia.org/wiki/Fentanyl', 'Fentanyl (Wikipedia)', 'What fentanyl is and why it is so dangerous.', 'fentanyl opioid encyclopedia'],
  ['https://en.wikipedia.org/wiki/Good_Samaritan_law', 'Good Samaritan law (Wikipedia)', 'Laws that protect people who help in an emergency.', 'good samaritan law legal encyclopedia'],
  ['https://github.com/fdmtl/director', 'Director (GitHub)', 'MCP playbooks: one gateway that hands AI agents their tools.', 'director mcp ai agents tools github playbook'],
  ['https://animos.app/editor', 'Animos editor', 'An editor for screen-based motion and TV-style layouts.', 'animos editor screens tv motion design'],
].map(([url, title, blurb, tags]) => ({ url, title, blurb, tags }));

export const WAY_OFF = [
  'where to get free Narcan', 'signs of an opioid overdose', 'how to use Narcan nasal spray', 'treatment near me',
  'fentanyl test strips', 'Good Samaritan overdose law', 'become a NarcanNET NURSE', 'never use alone hotline', 'support for families',
];

const words = s => String(s).toLowerCase().split(/\W+/).filter(w => w.length > 2);
const textOf = r => `${r.title} ${r.tags ?? ''} ${r.blurb ?? ''}`.toLowerCase();

/** Local results for a query, best first, then buttons that carry it to the open web. */
export function scoreLocal(q, index = LOCAL) {
  const ws = words(q);
  const hits = index.map(r => ({ r, s: ws.reduce((n, w) => n + (textOf(r).includes(w) ? 1 : 0), 0) }))
    .filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.r);
  const enc = encodeURIComponent(q);
  return [...hits,
    { url: `https://html.duckduckgo.com/html/?q=${enc}`, title: `“${q}” on the web`, blurb: 'The open web, through DuckDuckGo.' },
    { url: `https://en.wikipedia.org/w/index.php?search=${enc}`, title: `“${q}” on Wikipedia`, blurb: 'Encyclopedia articles that match.' },
    { url: `https://www.bing.com/search?q=${enc}`, title: `“${q}” on Bing`, blurb: 'Another engine, other results.' },
  ];
}

/** Results like `r`: shared words between its title/tags/blurb and each other page. */
export function relatedLocal(r, index = LOCAL) {
  if (!r) return [];
  const ws = new Set(words(`${r.title} ${r.tags ?? ''} ${r.blurb ?? ''}`));
  return index.filter(x => x.url !== r.url)
    .map(x => ({ x, s: words(textOf(x)).filter(w => ws.has(w)).length }))
    .sort((a, b) => b.s - a.s)
    .map(({ x }) => x);
}
