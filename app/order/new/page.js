'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

const STEPS = ['Details', 'Upload Files', 'Confirm'];
const PRICE_PER_PAGE = 15;

export default function NewOrderPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ subject: '', pages: 1, deadline: '', penColor: 'Blue', specialInstructions: '' });
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');
  const token = () => localStorage.getItem('hw_token');
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const uploadFile = useCallback(async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', headers: { Authorization: `Bearer ${token()}` }, body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data;
  }, []);

  async function handleFileChange(e) {
    const selected = Array.from(e.target.files);
    setUploading(true); setMsg('');
    for (const f of selected) {
      try {
        const result = await uploadFile(f);
        setFiles(prev => [...prev, result]);
      } catch (err) {
        setMsg(`❌ ${err.message}`);
      }
    }
    setUploading(false);
  }

  async function handleSubmit() {
    setSubmitting(true); setMsg('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
        body: JSON.stringify({ ...form, pages: Number(form.pages), files }),
      });
      const data = await res.json();
      if (res.ok) router.push(`/order/${data.order._id}`);
      else setMsg(`❌ ${data.error}`);
    } catch { setMsg('❌ Network error. Please try again.'); }
    setSubmitting(false);
  }

  const price = Number(form.pages) * PRICE_PER_PAGE;

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="page-header">Place New Order</h1>
          <p className="page-sub">Fill in the details below and upload your reference files.</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i < step ? 'bg-google-green text-white' : i === step ? 'bg-google-blue text-white' : 'bg-gray-200 text-gray-400'}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium ${i === step ? 'text-google-blue' : i < step ? 'text-google-green' : 'text-gray-400'}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 rounded-full ${i < step ? 'bg-google-green' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {msg && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-google-red">⚠️ {msg}</div>
        )}

        <div className="card">
          {/* STEP 1 */}
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <label className="label">Subject / Course *</label>
                <input className="input-field" placeholder="e.g. Chemistry Lab Manual, Physics Assignment" value={form.subject} onChange={set('subject')} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Number of Pages *</label>
                  <input className="input-field" type="number" min={1} max={200} value={form.pages} onChange={set('pages')} />
                </div>
                <div>
                  <label className="label">Pen Color *</label>
                  <select className="input-field" value={form.penColor} onChange={set('penColor')}>
                    <option>Blue</option><option>Black</option><option>Red</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Deadline *</label>
                <input className="input-field" type="date" value={form.deadline} onChange={set('deadline')} min={new Date().toISOString().split('T')[0]} required />
              </div>
              <div>
                <label className="label">Special Instructions <span className="text-gray-400 font-normal">(optional)</span></label>
                <textarea className="input-field resize-none" rows={3} placeholder="Any specific formatting, diagrams, margins..." value={form.specialInstructions} onChange={set('specialInstructions')} />
              </div>

              {/* Live Price */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 flex justify-between items-center">
                <div className="text-sm text-google-gray">{form.pages} pages × ₹{PRICE_PER_PAGE}/page</div>
                <div className="text-2xl font-bold text-google-blue">₹{price}</div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <div>
              <h2 className="font-bold text-google-dark mb-2">Upload Reference Files</h2>
              <p className="text-sm text-google-gray mb-6">Upload photos or PDFs of your rough notes, previous assignment, or any reference material.</p>

              <label className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl p-10 cursor-pointer transition-colors ${uploading ? 'border-blue-300 bg-blue-50' : 'border-gray-300 hover:border-google-blue hover:bg-blue-50'}`}>
                <input type="file" accept="image/*,.pdf" multiple className="hidden" onChange={handleFileChange} disabled={uploading} />
                <span className="text-4xl">{uploading ? '⏳' : '☁️'}</span>
                <span className="font-medium text-google-dark">{uploading ? 'Uploading...' : 'Click to upload files'}</span>
                <span className="text-xs text-google-gray">JPG, PNG, PDF • Max 10MB each</span>
              </label>

              {files.length > 0 && (
                <div className="mt-6 space-y-2">
                  <div className="text-sm font-medium text-google-dark mb-2">Uploaded ({files.length})</div>
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-center gap-2 min-w-0">
                        <span>{f.fileType === 'pdf' ? '📄' : '🖼️'}</span>
                        <span className="text-sm text-google-dark truncate">{f.originalName}</span>
                      </div>
                      <button onClick={() => setFiles(fs => fs.filter((_,j)=>j!==i))} className="text-google-red hover:bg-red-50 w-7 h-7 rounded-full flex items-center justify-center text-xs ml-2 flex-shrink-0">✕</button>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-google-gray mt-4">Files are optional. You can skip and add details in the instructions field.</p>
            </div>
          )}

          {/* STEP 3 - Confirm */}
          {step === 2 && (
            <div>
              <h2 className="font-bold text-google-dark mb-6">Confirm Your Order</h2>
              <div className="space-y-3 mb-6">
                {[
                  ['Subject', form.subject],
                  ['Pages', `${form.pages} pages`],
                  ['Pen Color', form.penColor],
                  ['Deadline', form.deadline],
                  ['Files', `${files.length} file(s) uploaded`],
                  ['Special Instructions', form.specialInstructions || 'None'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm py-2 border-b border-gray-100 last:border-0">
                    <span className="text-google-gray">{k}</span>
                    <span className="font-medium text-google-dark text-right max-w-[60%]">{v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-google-blue text-white rounded-2xl p-6 text-center mb-6">
                <div className="text-sm mb-1 text-blue-100">Total Amount</div>
                <div className="text-4xl font-bold">₹{price}</div>
                <div className="text-xs text-blue-200 mt-1">Payment collected at delivery</div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button className={`btn-secondary ${step === 0 ? 'invisible' : ''}`} onClick={() => setStep(s => s - 1)}>← Back</button>
            {step < STEPS.length - 1 ? (
              <button className="btn-primary" disabled={!form.subject || !form.deadline || uploading}
                onClick={() => { if (!form.subject || !form.deadline) { setMsg('Please fill in Subject and Deadline.'); return; } setMsg(''); setStep(s => s + 1); }}>
                Next →
              </button>
            ) : (
              <button className="btn-primary py-3 px-8 text-base" onClick={handleSubmit} disabled={submitting}>
                {submitting ? '⏳ Placing Order...' : '✅ Place Order'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
