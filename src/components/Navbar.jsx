import { Trash2, ChevronDown } from 'lucide-react';
import { PRESETS } from '../data/samplePresets';

export const Logo = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="5" y="2" width="22" height="28" rx="4" fill="#2563EB" />
    <path d="M9 17h4l2-5 3 10 2-5h3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Navbar({ onSample, onClear }) {
  return (
    <header className="no-print sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 min-h-16 py-2 sm:py-0 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex items-center gap-2.5">
          <Logo />
          <div className="leading-tight">
            <div className="font-bold text-slate-900 text-lg">ResumePulse</div>
            <div className="text-xs text-slate-400 hidden sm:block">Instant ATS Keyword Optimizer</div>
          </div>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:flex-none">
            <select aria-label="Load sample" defaultValue="" onChange={(e) => { onSample(e.target.value); e.target.value = ''; }}
              className="w-full appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand sm:w-auto">
              <option value="" disabled>Load Sample</option>
              {PRESETS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
          </div>
          <button onClick={onClear} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <Trash2 size={14} /> Clear All
          </button>
        </div>
      </div>
    </header>
  );
}
