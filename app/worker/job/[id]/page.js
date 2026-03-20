'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import StatusBar from '@/components/StatusBar';
import FilePreview from '@/components/FilePreview';

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function WorkerJobDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [completing, setCompleting] = useState(false);
  const token = () => localStorage.getItem('hw_token');

  const fetchJob = useCallback(async () => {
    const t = token(); const u = localStorage.getItem('hw_user');
    if (!t || !u) { router.push('/login'); return; }
    if (JSON.parse(u).role !== 'worker') { router.push('/login'); return; }
    const res = await fetch(`/api/orders/${id}`, { headers: { Authorization: `Bearer ${t}` } });
    const data = await res.json();
    setOrder(data.order); setLoading(false);
  }, [id, router]);

  useEffect(() => { fetchJob(); }, [fetchJob]);

  async function markComplete() {
    setCompleting(true);
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify({ status: 'dispatched' }),
    });
    const data = await res.json();
    if (res.ok) { setOrder(data.order); setMsg({ type: 'success', text: 'Job marked as dispatched! Great work.' }); }
    else setMsg({ type: 'error', text: data.error });
    setCompleting(false);
  }

  if (loading) return <div className="min-h-screen bg-google-surface"><Navbar /><div className="flex items-center justify-center py-20 text-google-gray">⏳ Loading...</div></div>;
  if (!order) return <div className="min-h-screen bg-google-surface"><Navbar /><div className="flex items-center justify-center py-20 text-google-gray">Job not found.</div></div>;

  const daysLeft = Math.ceil((new Date(order.deadline) - new Date()) / 86400000);

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-8">
        <button onClick={() => router.push('/worker/dashboard')} className="btn-secondary text-xs mb-6">← Back to Jobs</button>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-google-dark">{order.subject}</h1>
            <span className={`badge-${order.status} mt-2 inline-block`}>{order.status}</span>
          </div>
          <div className={`text-right text-2xl font-bold ${daysLeft < 0 ? 'text-google-red' : daysLeft <= 2 ? 'text-orange-500' : 'text-google-green'}`}>
            {daysLeft < 0 ? 'Overdue!' : daysLeft === 0 ? 'Due Today!' : `${daysLeft} days left`}
            <div className="text-xs font-normal text-google-gray">Due {fmtDate(order.deadline)}</div>
          </div>
        </div>

        {msg.text && (
          <div className={`mb-6 p-4 rounded-xl border text-sm ${msg.type === 'success' ? 'bg-green-50 border-green-200 text-google-green' : 'bg-red-50 border-red-200 text-google-red'}`}>
            {msg.type === 'success' ? '✅' : '⚠️'} {msg.text}
          </div>
        )}

        <div className="space-y-6">
          {/* Progress */}
          <div className="card">
            <h2 className="font-bold text-google-dark mb-4">Job Progress</h2>
            <StatusBar status={order.status} />
          </div>

          {/* Details */}
          <div className="card">
            <h2 className="font-bold text-google-dark mb-4">📋 Job Details</h2>
            <div className="grid grid-cols-2 gap-4">
              {[['Subject', order.subject],['Pages', `${order.pages} pages`],['Pen Color', order.penColor],['Student', order.studentId?.name]].map(([k,v]) => (
                <div key={k}><div className="text-xs text-google-gray mb-0.5">{k}</div><div className="font-medium text-google-dark text-sm">{v}</div></div>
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
            <h2 className="font-bold text-google-dark mb-4">📁 Reference Files ({order.files?.length || 0})</h2>
            <FilePreview files={order.files} />
          </div>

          {/* Complete button */}
          {order.status === 'writing' && (
            <div className="card border-l-4 border-l-google-green bg-green-50">
              <h3 className="font-bold text-google-dark mb-2">✅ Ready to Submit?</h3>
              <p className="text-sm text-google-gray mb-4">Once you finish the handwritten assignment, click below to notify the admin for dispatch.</p>
              <button onClick={markComplete} disabled={completing} className="btn-green w-full py-3 text-base disabled:opacity-50">
                {completing ? '⏳ Updating...' : '✅ Mark as Completed & Ready for Dispatch'}
              </button>
            </div>
          )}
          {['dispatched','delivered'].includes(order.status) && (
            <div className="card text-center py-8">
              <div className="text-5xl mb-3">🎉</div>
              <div className="font-bold text-google-green text-lg">Great Work!</div>
              <div className="text-google-gray text-sm mt-1">This job is {order.status}.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
