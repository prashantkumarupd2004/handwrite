'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function StudentDashboard() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem('hw_user');
    const t = localStorage.getItem('hw_token');
    if (!u || !t) { router.push('/login'); return; }
    const parsed = JSON.parse(u);
    if (parsed.role !== 'student') { router.push('/login'); return; }
    setUser(parsed);
    fetch('/api/orders', { headers: { Authorization: `Bearer ${t}` } })
      .then(r => r.json()).then(d => { setOrders(d.orders || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [router]);

  const stats = [
    { label: 'Total Orders', n: orders.length, icon: '📋', color: 'bg-blue-50 text-google-blue' },
    { label: 'Pending', n: orders.filter(o => o.status === 'pending').length, icon: '⏳', color: 'bg-amber-50 text-amber-600' },
    { label: 'In Progress', n: orders.filter(o => ['approved','writing','dispatched'].includes(o.status)).length, icon: '✍️', color: 'bg-purple-50 text-purple-600' },
    { label: 'Delivered', n: orders.filter(o => o.status === 'delivered').length, icon: '✅', color: 'bg-green-50 text-google-green' },
  ];

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="page-header">My Orders</h1>
            <p className="page-sub">Welcome back, {user?.name}! 👋</p>
          </div>
          <Link href="/order/new" className="btn-primary gap-2">＋ New Order</Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="card">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${s.color} text-xl mb-3`}>{s.icon}</div>
              <div className="text-3xl font-bold text-google-dark">{s.n}</div>
              <div className="text-xs text-google-gray mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Orders */}
        {loading ? (
          <div className="text-center py-16 text-google-gray">⏳ Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-google-gray mb-6">You haven&apos;t placed any orders yet.</p>
            <Link href="/order/new" className="btn-primary">Place Your First Order</Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {orders.map(order => (
              <Link key={order._id} href={`/order/${order._id}`}>
                <div className="card-hover group cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-google-dark group-hover:text-google-blue transition-colors">{order.subject}</h3>
                    <span className={`badge-${order.status}`}>{order.status}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-google-gray mb-4">
                    <span className="flex items-center gap-1">📄 {order.pages} pages</span>
                    <span className="flex items-center gap-1">🖊️ {order.penColor}</span>
                    <span className="flex items-center gap-1">📅 {fmtDate(order.deadline)}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                    <span className="text-lg font-bold text-google-blue">₹{order.price}</span>
                    <span className="text-xs text-gray-400">{fmtDate(order.createdAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
