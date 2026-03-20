'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import StatusBar from '@/components/StatusBar';
import FilePreview from '@/components/FilePreview';

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function OrderDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = useCallback(async () => {
    const t = localStorage.getItem('hw_token');
    const u = localStorage.getItem('hw_user');
    if (!t || !u) { router.push('/login'); return; }
    if (JSON.parse(u).role !== 'student') { router.push('/login'); return; }
    const res = await fetch(`/api/orders/${id}`, { headers: { Authorization: `Bearer ${t}` } });
    const data = await res.json();
    setOrder(data.order);
    setLoading(false);
  }, [id, router]);

  useEffect(() => { fetchOrder(); }, [fetchOrder]);

  if (loading) return <div className="min-h-screen bg-google-surface"><Navbar /><div className="flex items-center justify-center py-20 text-google-gray">⏳ Loading...</div></div>;
  if (!order) return <div className="min-h-screen bg-google-surface"><Navbar /><div className="flex items-center justify-center py-20 text-google-gray">Order not found.</div></div>;

  const daysLeft = Math.ceil((new Date(order.deadline) - new Date()) / 86400000);

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <button onClick={() => router.push('/dashboard')} className="btn-secondary text-xs mb-6">← Back to Dashboard</button>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-google-dark">{order.subject}</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className={`badge-${order.status}`}>{order.status}</span>
              <span className="text-2xl font-bold text-google-blue">₹{order.price}</span>
              {daysLeft < 0 && <span className="text-xs font-semibold text-google-red">Overdue!</span>}
              {daysLeft >= 0 && <span className={`text-xs font-semibold ${daysLeft <= 2 ? 'text-orange-500' : 'text-google-green'}`}>{daysLeft === 0 ? 'Due Today' : `${daysLeft} days left`}</span>}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Progress */}
          <div className="card">
            <h2 className="font-bold text-google-dark mb-4">Order Progress</h2>
            <StatusBar status={order.status} />
          </div>

          {/* Info */}
          <div className="card">
            <h2 className="font-bold text-google-dark mb-4">Order Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ['📚 Subject', order.subject],
                ['📄 Pages', `${order.pages} pages`],
                ['🖊️ Pen Color', order.penColor],
                ['📅 Deadline', fmtDate(order.deadline)],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-xs text-google-gray mb-0.5">{k}</div>
                  <div className="font-medium text-google-dark text-sm">{v}</div>
                </div>
              ))}
            </div>
            {order.assignedWorker && (
              <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="text-xs text-google-gray mb-0.5">Assigned Writer</div>
                <div className="font-medium text-google-blue">✏️ {order.assignedWorker.name}</div>
              </div>
            )}
            {order.specialInstructions && (
              <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <div className="text-xs text-google-gray mb-0.5">Special Instructions</div>
                <div className="text-sm text-google-dark">{order.specialInstructions}</div>
              </div>
            )}
          </div>

          {/* Files */}
          <div className="card">
            <h2 className="font-bold text-google-dark mb-4">Uploaded Reference Files ({order.files?.length || 0})</h2>
            <FilePreview files={order.files} />
          </div>
        </div>
      </div>
    </div>
  );
}
