'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

function getStatusBadge(status) {
  return <span className={`badge badge-${status}`}>{status}</span>;
}
const formatDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function AdminOrdersList() {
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

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div>
      <Navbar />
      <div className="content-area">
        <div className="dash-header">
          <h1>All Orders</h1>
          <p>Full list of all student orders.</p>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {['all', 'pending', 'approved', 'writing', 'dispatched', 'delivered'].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="nav-badge">{f === 'all' ? orders.length : orders.filter(o => o.status === f).length}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="empty-state"><div className="empty-icon">⏳</div><p>Loading...</p></div>
        ) : (
          <div className="card" style={{ padding: 0 }}>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Student</th><th>Subject</th><th>Pages</th><th>Deadline</th><th>Price</th><th>Status</th><th>Writer</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No orders found</td></tr>
                  ) : filtered.map(o => (
                    <tr key={o._id}>
                      <td><div style={{ fontWeight: 600 }}>{o.studentId?.name}</div><div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{o.studentId?.email}</div></td>
                      <td style={{ fontWeight: 500 }}>{o.subject}</td>
                      <td>{o.pages}p</td>
                      <td>{formatDate(o.deadline)}</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 700 }}>₹{o.price}</td>
                      <td>{getStatusBadge(o.status)}</td>
                      <td style={{ fontSize: '13px' }}>{o.assignedWorker?.name || '—'}</td>
                      <td><Link className="btn btn-primary btn-sm" href={`/admin/orders/${o._id}`}>Manage</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
