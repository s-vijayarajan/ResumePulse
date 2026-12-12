import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const FILTERS = { All: null, 'Technical / Hard Skills': ['prog', 'data', 'domain'], 'Tools & Frameworks': ['cloud', 'design'], 'Soft Skills': ['soft'] };

export default function KeywordGapPanel({ items }) {
  const [f, setF] = useState('All'); const [done, setDone] = useState('');
  const list = items.filter((i) => !FILTERS[f] || FILTERS[f].includes(i.cat));
  const missing = list.filter((i) => !i.matched), matched = list.filter((i) => i.matched);
  const copy = (t, k) => { navigator.clipboard?.writeText(t); setDone(k); setTimeout(() => setDone(''), 1200); };
  return (
    <div className="card p-4 sm:p-6">
      <h2 className="font-semibold text-slate-900 text-lg mb-3">Keyword Gap Analyzer</h2>
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
        {Object.keys(FILTERS).map((k) => <button key={k} aria-label={k} onClick={() => setF(k)} className={`whitespace-nowrap px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm border ${f === k ? 'bg-brand text-white border-brand' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
          <span className="sm:hidden">{k === 'Technical / Hard Skills' ? 'Skills' : k === 'Tools & Frameworks' ? 'Tools' : k === 'Soft Skills' ? 'Soft' : k}</span>
          <span className="hidden sm:inline">{k}</span>
        </button>)}
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="rounded-lg p-4 bg-[#FEF2F2]">
          <div className="flex justify-between items-center mb-3"><h3 className="font-semibold text-[#EF4444]">Missing ({missing.length})</h3>
            {missing.length > 0 && <button onClick={() => copy(missing.map((m) => m.name).join(', '), 'all')} className="text-xs flex items-center gap-1 text-[#EF4444] hover:underline">{done === 'all' ? <Check size={12} /> : <Copy size={12} />} Copy All Missing</button>}</div>
          <div className="flex flex-wrap gap-2">{missing.map((m) => (
            <button key={m.name} onClick={() => copy(m.name, m.name)} title="Click to copy" className="flex items-center gap-1 px-2.5 py-1 rounded-full text-sm bg-white border border-[#EF4444]/30 text-[#EF4444]">
              {m.name} <span className="opacity-60 text-xs">×{m.count}</span>{done === m.name ? <Check size={12} /> : <Copy size={11} className="opacity-50" />}</button>))}
            {!missing.length && <p className="text-sm text-slate-500">No gaps in this category.</p>}</div>
        </div>
        <div className="rounded-lg p-4 bg-[#ECFDF5]">
          <h3 className="font-semibold text-[#10B981] mb-3">Matched ({matched.length})</h3>
          <div className="flex flex-wrap gap-2">{matched.map((m) => <span key={m.name} className="px-2.5 py-1 rounded-full text-sm bg-white border border-[#10B981]/30 text-[#047857]">{m.name}</span>)}
            {!matched.length && <p className="text-sm text-slate-500">No matches in this category.</p>}</div>
        </div>
      </div>
    </div>
  );
}
