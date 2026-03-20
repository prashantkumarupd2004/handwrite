'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import StatusBar from '@/components/StatusBar';
import FilePreview from '@/components/FilePreview';

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function AdminOrderDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  const [order, setOrder] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [working, setWorking] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState('');
  const token = () => localStorage.getItem('hw_token');

  const fetchData = useCallback(async () => {
    const t = token();
    const u = localStorage.getItem('hw_user');
    if (!t || !u) { router.push('/login'); return; }
    if (JSON.parse(u).role !== 'admin') { router.push('/login'); return; }
    const [oRes, wRes] = await Promise.all([
      fetch(`/api/orders/${id}`, { headers: { Authorization: `Bearer ${t}` } }),
      fetch('/api/workers', { headers: { Authorization: `Bearer ${t}` } }),
    ]);
    const oData = await oRes.json();
    const wData = await wRes.json();
    setOrder(oData.order);
    setWorkers(wData.workers || []);
    setLoading(false);
  }, [id, router]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function updateStatus(status) {
    setWorking(true); setMsg({ type: '', text: '' });
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok) { setOrder(data.order); setMsg({ type: 'success', text: `Status updated to "${status}"` }); }
    else setMsg({ type: 'error', text: data.error });
    setWorking(false);
  }

  async function assignWorker() {
    if (!selectedWorker) return;
    setWorking(true); setMsg({ type: '', text: '' });
    const res = await fetch(`/api/orders/${id}/assign`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify({ workerId: selectedWorker }),
    });
    const data = await res.json();
    if (res.ok) { setOrder(data.order); setMsg({ type: 'success', text: 'Writer assigned successfully!' }); }
    else setMsg({ type: 'error', text: data.error });
    setWorking(false);
  }

  if (loading) return <div className="min-h-screen bg-google-surface"><Navbar /><div className="flex items-center justify-center py-20 text-google-gray">⏳ Loading...</div></div>;
  if (!order) return <div className="min-h-screen bg-google-surface"><Navbar /><div className="flex items-center justify-center py-20 text-google-gray">Order not found.</div></div>;

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-8">
        <button onClick={() => router.push('/admin/dashboard')} className="btn-secondary text-xs mb-6">← Back to Dashboard</button>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-google-dark">{order.subject}</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className={`badge-${order.status}`}>{order.status}</span>
              <span className="text-2xl font-bold text-google-blue">₹{order.price}</span>
            </div>
          </div>
        </div>

        {/* Alert */}
        {msg.text && (
          <div className={`mb-6 p-4 rounded-xl border text-sm flex items-center gap-2 ${msg.type === 'success' ? 'bg-green-50 border-green-200 text-google-green' : 'bg-red-50 border-red-200 text-google-red'}`}>
            {msg.type === 'success' ? '✅' : '⚠️'} {msg.text}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Status */}
            <div className="card">
              <h2 className="font-bold text-google-dark mb-4">Order Progress</h2>
              <StatusBar status={order.status} />
            </div>

            {/* Details */}
            <div className="card">
              <h2 className="font-bold text-google-dark mb-4">Order Details</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Student', order.studentId?.name],
                  ['Email', order.studentId?.email],
                  ['Phone', order.studentId?.phone || '—'],
                  ['Subject', order.subject],
                  ['Pages', `${order.pages} pages`],
                  ['Pen Color', order.penColor],
                  ['Deadline', fmtDate(order.deadline)],
                  ['Writer', order.assignedWorker?.name || 'Not assigned'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="text-xs text-google-gray mb-0.5">{k}</div>
                    <div className="font-medium text-google-dark text-sm">{v}</div>
                  </div>
                ))}
              </div>
              {order.specialInstructions && (
                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="text-xs text-google-gray mb-1">Special Instructions</div>
                  <div className="text-sm text-google-dark">{order.specialInstructions}</div>
                </div>
              )}
            </div>

            {/* Files */}
            <div className="card">
              <h2 className="font-bold text-google-dark mb-4">Reference Files ({order.files?.length || 0})</h2>
              <FilePreview files={order.files} />
            </div>
          </div>

          {/* Actions Sidebar */}
          <div className="space-y-4">
            {/* Approve */}
            {order.status === 'pending' && (
              <div className="card">
                <h3 className="font-bold text-google-dark mb-3">Actions</h3>
                <button onClick={() => updateStatus('approved')} disabled={working} className="btn-green w-full py-3 mb-2">✅ Approve Order</button>
                <button onClick={() => updateStatus('delivered')} disabled={working} className="btn-red w-full py-2 text-sm">❌ Reject</button>
              </div>
            )}

            {/* Assign Worker */}
            {order.status === 'approved' && (
              <div className="card">
                <h3 className="font-bold text-google-dark mb-3">Assign Writer</h3>
                <select className="input-field mb-3" value={selectedWorker} onChange={e => setSelectedWorker(e.target.value)}>
                  <option value="">Select a writer...</option>
                  {workers.map(w => <option key={w._id} value={w._id}>{w.name}</option>)}
                </select>
                <button onClick={assignWorker} disabled={!selectedWorker || working} className="btn-primary w-full py-3 disabled:opacity-50">
                  ✏️ Assign & Start Writing
                </button>
              </div>
            )}

            {/* Update Status */}
            {['writing','dispatched'].includes(order.status) && (
              <div className="card">
                <h3 className="font-bold text-google-dark mb-3">Update Status</h3>
                {order.status === 'writing' && <button onClick={() => updateStatus('dispatched')} disabled={working} className="btn-primary w-full py-3">🚚 Mark Dispatched</button>}
                {order.status === 'dispatched' && <button onClick={() => updateStatus('delivered')} disabled={working} className="btn-green w-full py-3">📦 Mark Delivered</button>}
              </div>
            )}

            {order.status === 'delivered' && (
              <div className="card border-l-4 border-l-google-green">
                <div className="text-3xl mb-2">🎉</div>
                <div className="font-bold text-google-green">Order Complete!</div>
                <div className="text-xs text-google-gray mt-1">This order has been delivered.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
