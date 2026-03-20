'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function AdminWorkersPage() {
  const router = useRouter();
  const [workers, setWorkers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');
  const token = () => localStorage.getItem('hw_token');

  const fetchWorkers = useCallback(async () => {
    const t = token(); const u = localStorage.getItem('hw_user');
    if (!t || !u) { router.push('/login'); return; }
    if (JSON.parse(u).role !== 'admin') { router.push('/login'); return; }
    const res = await fetch('/api/workers', { headers: { Authorization: `Bearer ${t}` } });
    const data = await res.json();
    setWorkers(data.workers || []); setLoading(false);
  }, [router]);

  useEffect(() => { fetchWorkers(); }, [fetchWorkers]);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleAdd(e) {
    e.preventDefault(); setMsg(''); setSubmitting(true);
    const res = await fetch('/api/workers', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) { setMsg('success'); setForm({ name:'',email:'',phone:'',password:'' }); fetchWorkers(); setTimeout(()=>{ setShowModal(false); setMsg(''); }, 1500); }
    else setMsg(data.error || 'Error');
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="page-header">Writers</h1>
            <p className="page-sub">Manage your writing team.</p>
          </div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>➕ Add Writer</button>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-6">
          <div className="card inline-flex items-center gap-3 max-w-xs">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-xl">✏️</div>
            <div><div className="text-2xl font-bold text-google-dark">{workers.length}</div><div className="text-xs text-google-gray">Total Writers</div></div>
          </div>
        </div>

        {loading ? (
          <p className="text-center py-12 text-google-gray">⏳ Loading...</p>
        ) : workers.length === 0 ? (
          <div className="card text-center py-16">
            <div className="text-5xl mb-4">👥</div>
            <p className="text-google-gray mb-6">No writers yet. Add your first one!</p>
            <button className="btn-primary" onClick={() => setShowModal(true)}>➕ Add Writer</button>
          </div>
        ) : (
          <div className="card p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>{['Name','Email','Phone','Joined'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-google-gray uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {workers.map(w => (
                  <tr key={w._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-google-dark">{w.name}</td>
                    <td className="px-4 py-3 text-google-gray">{w.email}</td>
                    <td className="px-4 py-3 text-google-gray">{w.phone || '—'}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(w.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Writer Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-google-lg w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-google-dark">➕ Add New Writer</h3>
              <button className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 text-sm" onClick={() => setShowModal(false)}>✕</button>
            </div>
            {msg === 'success' && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-sm text-google-green">✅ Writer account created!</div>}
            {msg && msg !== 'success' && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-google-red">⚠️ {msg}</div>}
            <form onSubmit={handleAdd} className="space-y-4">
              <div><label className="label">Full Name *</label><input className="input-field" value={form.name} onChange={set('name')} required /></div>
              <div><label className="label">Email *</label><input className="input-field" type="email" value={form.email} onChange={set('email')} required /></div>
              <div><label className="label">Phone</label><input className="input-field" type="tel" value={form.phone} onChange={set('phone')} /></div>
              <div><label className="label">Temporary Password *</label><input className="input-field" type="password" value={form.password} onChange={set('password')} required minLength={6} /></div>
              <button type="submit" className="btn-primary w-full py-3" disabled={submitting}>{submitting ? '⏳ Creating...' : 'Create Writer Account'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
