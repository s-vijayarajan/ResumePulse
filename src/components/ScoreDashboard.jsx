const tone = (s) => (s >= 75 ? ['#10B981', '#ECFDF5'] : s >= 50 ? ['#F59E0B', '#FFFBEB'] : ['#EF4444', '#FEF2F2']);

export default function ScoreDashboard({ result }) {
  const { score, status, subs } = result;
  const [c, bg] = tone(score); const r = 70, circ = 2 * Math.PI * r;
  return (
    <div className="card p-6 grid md:grid-cols-[240px_1fr] gap-8 items-center">
      <div className="flex flex-col items-center">
        <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label={`ATS score ${score}%`}>
          <circle cx="90" cy="90" r={r} fill="none" stroke="#E2E8F0" strokeWidth="12" />
          <circle cx="90" cy="90" r={r} fill="none" stroke={c} strokeWidth="12" strokeLinecap="round" strokeDasharray={circ}
            strokeDashoffset={circ * (1 - score / 100)} transform="rotate(-90 90 90)" style={{ transition: 'stroke-dashoffset 1s ease' }} />
          <text x="90" y="98" textAnchor="middle" fontSize="38" fontWeight="700" fill="#0F172A">{score}%</text>
        </svg>
        <span className="mt-2 px-3 py-1 rounded-full text-sm font-semibold" style={{ color: c, background: bg }}>{status}</span>
      </div>
      <div className="space-y-4">
        {subs.map((s) => { const [col] = tone(s.value); return (
          <div key={s.label}>
            <div className="flex justify-between text-sm mb-1"><span className="text-slate-900 font-medium">{s.label} <span className="text-[#94A3B8] font-normal">({s.weight}%)</span></span><span>{s.value}%</span></div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${s.value}%`, background: col, transition: 'width 1s ease' }} /></div>
          </div>); })}
      </div>
    </div>
  );
}
