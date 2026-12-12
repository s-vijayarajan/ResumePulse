import { useRef, useState } from 'react';
import { AlertTriangle, UploadCloud, FileCheck2, Loader2, ScanSearch } from 'lucide-react';
import { domainKeywords, buildRegex } from '../utils/atsEngine';
import { SKILL_LIST } from '../data/skillsDictionary';

const ALLRE = buildRegex(SKILL_LIST.flatMap((s) => s.terms));
const area = 'w-full min-w-0 rounded-lg border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand resize-y';

export default function WorkspaceInputs({ resume, jd, setJd, title, setTitle, onFile, fileName, error, loading, onAnalyze }) {
  const ref = useRef(); const [drag, setDrag] = useState(false);
  const detected = new Set((jd.match(ALLRE) || []).map((x) => x.toLowerCase())).size + (jd.length > 40 ? domainKeywords(jd).length : 0);
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6">
      <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-2">
        <div className="card min-w-0 p-4 sm:p-5">
          <h2 className="font-semibold text-slate-900 mb-3">Your Resume</h2>
          <div onClick={() => ref.current.click()} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); e.dataTransfer.files[0] && onFile(e.dataTransfer.files[0]); }}
            className={`cursor-pointer rounded-lg border-2 border-dashed p-4 sm:p-5 text-center transition ${drag ? 'border-brand bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
            <UploadCloud className="mx-auto text-slate-400" />
            <p className="mt-1 text-sm">Drop a <b>.pdf</b> or <b>.txt</b> here, or click to browse</p>
            <input ref={ref} type="file" accept=".pdf,.txt" hidden onChange={(e) => { e.target.files[0] && onFile(e.target.files[0]); e.target.value = ''; }} />
          </div>
          {fileName && !error && <div className="mt-2 inline-flex max-w-full items-center gap-1.5 break-all text-xs px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#10B981]"><FileCheck2 size={14} className="shrink-0" /> {fileName} loaded</div>}
          {error && <div className="mt-2 flex min-w-0 gap-2 break-words text-sm p-3 rounded-lg bg-[#FFFBEB] text-[#B45309]"><AlertTriangle size={16} className="shrink-0 mt-0.5" /> {error}</div>}
          {resume && <p className="mt-3 text-xs text-[#94A3B8]">{resume.length.toLocaleString()} characters loaded</p>}
        </div>
        <div className="card min-w-0 p-4 sm:p-5">
          <h2 className="font-semibold text-slate-900 mb-3">Target Job Description</h2>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Role title (optional), e.g. Data Analyst" className={`${area} mb-3`} />
          <textarea value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job description here" className={`${area} h-48 sm:h-64 lg:h-[26rem]`} />
          <div className="text-xs text-[#94A3B8] mt-1">{detected} keywords detected live</div>
        </div>
      </div>
      <div className="no-print flex justify-center my-6">
        <button onClick={onAnalyze} disabled={loading} className="flex max-w-full items-center justify-center gap-2 px-5 sm:px-8 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm sm:text-base font-semibold shadow-md disabled:opacity-80">
          {loading ? <Loader2 className="animate-spin" size={18} /> : <ScanSearch size={18} />} {loading ? 'Scanning resume…' : 'Analyze Resume Match'}
        </button>
      </div>
      {loading && <div className="scan h-1 rounded max-w-md mx-auto -mt-3 mb-4" style={{ backgroundImage: 'repeating-linear-gradient(90deg,#2563EB 0 20px,#BFDBFE 20px 40px)' }} />}
    </section>
  );
}
