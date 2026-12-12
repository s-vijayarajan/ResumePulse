import { useMemo } from 'react';
import { buildRegex } from '../utils/atsEngine';

export default function ResumeHighlighter({ resume, items }) {
  const matched = items.filter((i) => i.matched), missing = items.filter((i) => !i.matched).slice(0, 10);
  const parts = useMemo(() => {
    if (!matched.length) return [{ t: resume }];
    const re = buildRegex(matched.flatMap((m) => m.terms)); const out = []; let last = 0, m;
    while ((m = re.exec(resume))) { out.push({ t: resume.slice(last, m.index) }, { t: m[0], hit: true }); last = m.index + m[0].length; if (!m[0]) re.lastIndex++; }
    out.push({ t: resume.slice(last) }); return out;
  }, [resume, items]);
  return (
    <div className="card p-6 grid md:grid-cols-[1fr_260px] gap-6">
      <div>
        <h2 className="font-semibold text-slate-900 text-lg mb-3">Highlighted Resume</h2>
        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700 max-h-[28rem] overflow-auto rounded-lg border border-slate-200 p-4">
          {parts.map((p, i) => p.hit ? <mark key={i} className="rounded px-0.5" style={{ background: '#D1FAE5' }}>{p.t}</mark> : <span key={i}>{p.t}</span>)}
        </div>
      </div>
      <aside className="md:sticky md:top-20 self-start rounded-lg bg-[#FFFBEB] p-4">
        <h3 className="font-semibold text-[#B45309] mb-2">Weave these in</h3>
        {missing.length ? <ul className="space-y-1.5 text-sm">{missing.map((m) => <li key={m.name} className="flex items-center gap-2"><input type="checkbox" className="accent-amber-500" /> {m.name}</li>)}</ul> : <p className="text-sm">Nothing missing. Nice work.</p>}
      </aside>
    </div>
  );
}
