import { SKILL_LIST, ACTION_VERBS, STOP } from '../data/skillsDictionary';

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
export const buildRegex = (terms) => new RegExp(`(?<![a-z0-9+#])(?:${[...terms].sort((a, b) => b.length - a.length).map(esc).join('|')})(?![a-z0-9+#])`, 'gi');
const count = (t, re) => (t.match(re) || []).length;
const COMPILED = SKILL_LIST.map((s) => ({ ...s, re: buildRegex(s.terms) }));
const KNOWN = new Set(SKILL_LIST.flatMap((s) => s.terms));

export function domainKeywords(jd) {
  const f = {};
  const words = jd.toLowerCase().match(/[a-z][a-z+#-]*/g) || [];
  words.forEach((w) => { if (w.length > 3 && !STOP.has(w) && !KNOWN.has(w)) f[w] = (f[w] || 0) + 1; });
  for (let i = 0; i < words.length - 1; i++) {
    const [a, b] = [words[i], words[i + 1]];
    if (a.length > 3 && b.length > 3 && !STOP.has(a) && !STOP.has(b) && !KNOWN.has(a) && !KNOWN.has(b)) f[`${a} ${b}`] = (f[`${a} ${b}`] || 0) + 1;
  }
  return Object.entries(f).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).slice(0, 12).map(([name, n]) => ({ name, terms: [name], cat: 'domain', count: n }));
}

export function analyze(resume, jdRaw, title = '') {
  const jd = `${title} ${jdRaw}`;
  const words = (resume.match(/\S+/g) || []).length;
  const items = [];
  COMPILED.forEach((s) => {
    const c = count(jd, s.re);
    if (c) items.push({ name: s.name, terms: s.terms, cat: s.cat, count: c, matched: count(resume, s.re) > 0 });
  });
  domainKeywords(jd).forEach((d) => items.push({ ...d, matched: count(resume, buildRegex(d.terms)) > 0 }));
  items.sort((a, b) => b.count - a.count);
  const hardItems = items.filter((i) => i.cat !== 'domain');
  const domItems = items.filter((i) => i.cat === 'domain');
  const ratio = (l) => (l.length ? l.filter((i) => i.matched).length / l.length : null);
  let hard = ratio(hardItems), role = ratio(domItems);
  if (hard === null) hard = role ?? 0;
  if (role === null) role = hard;

  const email = /[\w.+-]+@[\w-]+\.[\w.-]+/.test(resume);
  const phone = /(\+?\d[\d\s().-]{8,}\d)/.test(resume);
  const link = /linkedin\.com|github\.com/i.test(resume);
  const sec = { Education: /\b(education|academic|university|college|b\.?tech|b\.?sc|b\.?s\.?|bachelor|master)/i, Skills: /\b(skills|technologies|technical)/i, 'Experience / Projects': /\b(experience|projects?|internships?|employment)/i };
  const secRes = Object.entries(sec).map(([k, r]) => [k, r.test(resume)]);
  const contactOk = email && phone;
  const secScore = (secRes.filter(([, v]) => v).length + (contactOk ? 1 : 0)) / 4;
  const metrics = count(resume, /\d+(\.\d+)?\s*(%|\+|k\b|x\b)|[$₹€£]\s?\d|\b\d{2,}(,\d{3})*\b/gi);
  const verbs = count(resume, buildRegex(ACTION_VERBS));
  const impact = 0.5 * Math.min(1, metrics / 4) + 0.5 * Math.min(1, verbs / 6);
  const score = Math.round(100 * (0.5 * hard + 0.2 * role + 0.15 * secScore + 0.15 * impact));

  const wc = words >= 300 && words <= 850 ? 'pass' : words >= 150 && words <= 1100 ? 'warn' : 'fail';
  const checks = [
    { label: 'Email address', status: email ? 'pass' : 'fail', detail: email ? 'Found' : 'Add a professional email address.' },
    { label: 'Phone number', status: phone ? 'pass' : 'fail', detail: phone ? 'Found' : 'Add a phone number.' },
    { label: 'LinkedIn / GitHub link', status: link ? 'pass' : 'warn', detail: link ? 'Found' : 'Add a LinkedIn or GitHub URL.' },
    ...secRes.map(([k, v]) => ({ label: `${k} section`, status: v ? 'pass' : 'fail', detail: v ? 'Detected' : `Add a clear "${k.split(' ')[0]}" heading.` })),
    { label: 'Quantifiable metrics', status: metrics >= 4 ? 'pass' : metrics >= 1 ? 'warn' : 'fail', detail: `${metrics} numbers/percentages found. Aim for 4+.` },
    { label: 'Action verbs', status: verbs >= 6 ? 'pass' : verbs >= 2 ? 'warn' : 'fail', detail: `${verbs} found. Start bullets with verbs like Built, Led, Reduced.` },
    { label: 'Word count (300–850)', status: wc, detail: `${words} words.` },
  ];

  const missing = items.filter((i) => !i.matched);
  const top = missing.slice(0, 5).map((m) => m.name);
  const tips = [];
  if (top.length) tips.push(`Add these top missing keywords where you truthfully have the experience: ${top.join(', ')}.`);
  const miss = secRes.filter(([, v]) => !v).map(([k]) => k);
  if (miss.length) tips.push(`Add missing section(s): ${miss.join(', ')}.`);
  if (!contactOk) tips.push('Put your email and phone number at the top of the resume.');
  if (metrics < 4) tips.push('Quantify results: add numbers such as users, % improvements, team size or dataset size.');
  if (verbs < 6) tips.push('Begin bullet points with strong action verbs (Built, Automated, Optimized).');
  if (wc !== 'pass') tips.push(words < 300 ? 'Your resume is short. Expand projects and internships to 300+ words.' : 'Trim your resume to under 850 words.');
  if (!items.length) tips.push('No keywords detected. Paste a longer, more detailed job description.');
  if (score >= 75 && !top.length) tips.push('Strong match. Tailor your summary line to the role title and proofread.');

  const subs = [
    { label: 'Hard Skills Match', weight: 50, value: Math.round(hard * 100) },
    { label: 'Role & Domain Keywords', weight: 20, value: Math.round(role * 100) },
    { label: 'ATS Section Completeness', weight: 15, value: Math.round(secScore * 100) },
    { label: 'Impact & Action Verbs', weight: 15, value: Math.round(impact * 100) },
  ];
  const status = score >= 75 ? 'Strong Match' : score >= 50 ? 'Good Match' : 'Needs Optimization';
  const report = [`ResumePulse Optimization Summary${title ? ` – ${title}` : ''}`, `ATS Match Score: ${score}% (${status})`, '', ...subs.map((s) => `${s.label} (${s.weight}%): ${s.value}%`), '', `Matched: ${items.filter((i) => i.matched).map((i) => i.name).join(', ') || 'none'}`, `Missing: ${missing.map((i) => i.name).join(', ') || 'none'}`, '', 'Recommendations:', ...tips.map((t, i) => `${i + 1}. ${t}`)].join('\n');
  return { score, status, subs, items, checks, tips, report, words };
}
