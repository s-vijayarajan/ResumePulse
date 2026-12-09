import { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import WorkspaceInputs from './components/WorkspaceInputs';
import ScoreDashboard from './components/ScoreDashboard';
import KeywordGapPanel from './components/KeywordGapPanel';
import ResumeHighlighter from './components/ResumeHighlighter';
import AtsAuditCard from './components/AtsAuditCard';
import { PRESETS } from './data/samplePresets';
import { extractText } from './utils/pdfParser';
import { analyze } from './utils/atsEngine';

export default function App() {
  const [resume, setResume] = useState(''); const [jd, setJd] = useState(''); const [title, setTitle] = useState('');
  const [fileName, setFileName] = useState(''); const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); const [result, setResult] = useState(null); const out = useRef();

  const onFile = async (file) => {
    setError(''); setFileName(file.name);
    try { setResume(await extractText(file)); } catch (e) { setError(e.message); setFileName(''); }
  };
  const onSample = (id) => { const p = PRESETS.find((x) => x.id === id); if (!p) return; setResume(p.resume); setJd(p.jd); setTitle(p.title); setFileName(''); setError(''); setResult(null); };
  const onClear = () => { setResume(''); setJd(''); setTitle(''); setFileName(''); setError(''); setResult(null); };
  const onAnalyze = () => {
    if (resume.trim().length < 30) return setError('Upload a PDF or TXT resume, or load a built-in sample first.');
    if (jd.trim().length < 30) return setError('Paste a job description (at least a few sentences).');
    setError(''); setLoading(true);
    setTimeout(() => { setResult(analyze(resume, jd, title)); setLoading(false); setTimeout(() => out.current?.scrollIntoView({ behavior: 'smooth' }), 50); }, 800);
  };
  return (
    <div className="min-h-screen pb-16">
      <Navbar onSample={onSample} onClear={onClear} />
      <WorkspaceInputs {...{ resume, jd, setJd, title, setTitle, onFile, fileName, error, loading, onAnalyze }} />
      {result && (
        <main ref={out} className="max-w-7xl mx-auto px-4 space-y-5">
          <ScoreDashboard result={result} />
          <KeywordGapPanel items={result.items} />
          <ResumeHighlighter resume={resume} items={result.items} />
          <AtsAuditCard result={result} />
        </main>
      )}
    </div>
  );
}
