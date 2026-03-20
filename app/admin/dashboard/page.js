'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function AdminDashboard() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    const t = localStorage.getItem('hw_token');
    const u = localStorage.getItem('hw_user');
    if (!t || !u) { router.push('/login'); return; }
    if (JSON.parse(u).role !== 'admin') { router.push('/login'); return; }
    const res = await fetch('/api/orders', { headers: { Authorization: `Bearer ${t}` } });
    const data = await res.json();
    setOrders(data.orders || []);
    setLoading(false);
  }, [router]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const FILTERS = ['all','pending','approved','writing','dispatched','delivered'];
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);
  const stats = [
    { label: 'Total', n: orders.length, icon: '📋', color: 'border-l-google-blue' },
    { label: 'Pending', n: orders.filter(o => o.status === 'pending').length, icon: '⏳', color: 'border-l-amber-400' },
    { label: 'Writing', n: orders.filter(o => o.status === 'writing').length, icon: '✍️', color: 'border-l-purple-500' },
    { label: 'Delivered', n: orders.filter(o => o.status === 'delivered').length, icon: '✅', color: 'border-l-google-green' },
  ];

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="page-header">Admin Dashboard</h1>
            <p className="page-sub">Manage all orders and assignments.</p>
          </div>
          <Link href="/admin/workers" className="btn-secondary gap-2">👥 Writers</Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className={`card border-l-4 ${s.color}`}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-3xl font-bold text-google-dark">{s.n}</div>
              <div className="text-xs text-google-gray mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {FILTERS.map(f => {
            const count = f === 'all' ? orders.length : orders.filter(o => o.status === f).length;
            return (
              <button key={f} onClick={() => setFilter(f)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-google-blue text-white shadow-google-sm' : 'bg-white text-google-gray border border-gray-200 hover:border-google-blue hover:text-google-blue'}`}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${filter === f ? 'bg-blue-400 text-white' : 'bg-gray-100 text-google-gray'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>{['Student','Subject','Pages','Deadline','Price','Status','Writer','Action'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-google-gray uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr><td colSpan={8} className="text-center py-12 text-google-gray">⏳ Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={8} className="text-center py-12 text-google-gray">No orders found.</td></tr>
                ) : filtered.map(o => (
                  <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-google-dark">{o.studentId?.name}</div>
                      <div className="text-xs text-gray-400">{o.studentId?.phone}</div>
                    </td>
                    <td className="px-4 py-3 font-medium text-google-dark">{o.subject}</td>
                    <td className="px-4 py-3 text-google-gray">{o.pages}p</td>
                    <td className="px-4 py-3 text-google-gray">{fmtDate(o.deadline)}</td>
                    <td className="px-4 py-3 font-bold text-google-blue">₹{o.price}</td>
                    <td className="px-4 py-3"><span className={`badge-${o.status}`}>{o.status}</span></td>
                    <td className="px-4 py-3 text-google-gray text-xs">{o.assignedWorker?.name || '—'}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/orders/${o._id}`} className="btn-primary text-xs px-4 py-1.5">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
