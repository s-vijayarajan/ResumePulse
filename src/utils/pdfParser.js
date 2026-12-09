import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export async function extractText(file) {
  const name = file.name.toLowerCase();
  if (name.endsWith('.txt')) return (await file.text()).trim();
  if (!name.endsWith('.pdf')) throw new Error('Unsupported file type. Upload a .pdf or .txt file.');
  try {
    const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    let out = '';
    for (let p = 1; p <= pdf.numPages; p++) {
      const content = await (await pdf.getPage(p)).getTextContent();
      out += content.items.map((i) => i.str + (i.hasEOL ? '\n' : ' ')).join('') + '\n';
    }
    out = out.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    if (out.length < 50) throw new Error('SCANNED');
    return out;
  } catch (e) {
    if (e.message === 'SCANNED') throw new Error('No readable text found. This looks like a scanned or image-only PDF, which ATS systems cannot read either. Upload a text-based PDF instead.');
    throw new Error('Could not read this PDF. Try another file.');
  }
}
