import { useState } from 'react';
import { CheckCircle2, AlertCircle, XCircle, Lightbulb, Copy, Check, Printer } from 'lucide-react';

const ICON = { pass: [CheckCircle2, '#10B981'], warn: [AlertCircle, '#F59E0B'], fail: [XCircle, '#EF4444'] };

export default function AtsAuditCard({ result }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="card p-6">
        <h2 className="font-semibold text-slate-900 text-lg mb-3">ATS Formatting Checklist</h2>
        <ul className="divide-y divide-slate-100">{result.checks.map((c) => { const [I, col] = ICON[c.status]; return (
          <li key={c.label} className="flex gap-3 py-2.5"><I size={18} color={col} className="shrink-0 mt-0.5" />
            <div><div className="text-sm font-medium text-slate-900">{c.label}</div><div className="text-xs text-slate-500">{c.detail}</div></div></li>); })}</ul>
      </div>
      <div className="card p-6">
        <h2 className="font-semibold text-slate-900 text-lg mb-3 flex items-center gap-2"><Lightbulb size={18} color="#F59E0B" /> Optimization Tips</h2>
        <ol className="space-y-2 text-sm">{result.tips.map((t, i) => <li key={i} className="rounded-lg bg-[#FFFBEB] p-3 text-slate-700">{t}</li>)}</ol>
        <div className="no-print flex flex-wrap gap-2 mt-5">
          <button onClick={() => { navigator.clipboard?.writeText(result.report); setOk(true); setTimeout(() => setOk(false), 1500); }} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium">{ok ? <Check size={14} /> : <Copy size={14} />} Copy Optimization Summary</button>
          <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-50"><Printer size={14} /> Print / Save as PDF</button>
        </div>
      </div>
    </div>
  );
}
