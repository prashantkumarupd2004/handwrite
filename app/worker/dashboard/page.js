'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function getDaysLeft(deadline) {
  const days = Math.ceil((new Date(deadline) - new Date()) / 86400000);
  if (days < 0) return { label: 'Overdue!', cls: 'text-google-red' };
  if (days === 0) return { label: 'Due Today!', cls: 'text-orange-500' };
  if (days <= 2) return { label: `${days}d left`, cls: 'text-orange-500' };
  return { label: `${days}d left`, cls: 'text-google-green' };
}

export default function WorkerDashboard() {
  const router = useRouter();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const fetchJobs = useCallback(async () => {
    const t = localStorage.getItem('hw_token');
    const u = localStorage.getItem('hw_user');
    if (!t || !u) { router.push('/login'); return; }
    const parsed = JSON.parse(u);
    if (parsed.role !== 'worker') { router.push('/login'); return; }
    setUser(parsed);
    const res = await fetch('/api/orders', { headers: { Authorization: `Bearer ${t}` } });
    const data = await res.json();
    setJobs(data.orders || []);
    setLoading(false);
  }, [router]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const active = jobs.filter(j => j.status === 'writing');
  const done = jobs.filter(j => ['dispatched','delivered'].includes(j.status));

  return (
    <div className="min-h-screen bg-google-surface">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="page-header">My Jobs</h1>
          <p className="page-sub">Welcome back, {user?.name}! 👋</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Active Jobs', n: active.length, icon: '✍️', color: 'bg-purple-50 text-purple-600' },
            { label: 'Completed', n: done.length, icon: '✅', color: 'bg-green-50 text-google-green' },
            { label: 'Total', n: jobs.length, icon: '📋', color: 'bg-blue-50 text-google-blue' },
          ].map(s => (
            <div key={s.label} className="card text-center">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${s.color} text-xl mb-2`}>{s.icon}</div>
              <div className="text-3xl font-bold text-google-dark">{s.n}</div>
              <div className="text-xs text-google-gray mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Active Jobs */}
        <h2 className="text-lg font-bold text-google-dark mb-4">Active Jobs</h2>
        {loading ? (
          <p className="text-center py-8 text-google-gray">⏳ Loading...</p>
        ) : active.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-3">🎉</div>
            <p className="text-google-gray">No active jobs. You&apos;re all caught up!</p>
          </div>
        ) : (
          <div className="space-y-3 mb-8">
            {active.map(job => {
              const dl = getDaysLeft(job.deadline);
              return (
                <Link key={job._id} href={`/worker/job/${job._id}`}>
                  <div className="card-hover flex items-center justify-between gap-4 cursor-pointer">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">✍️</div>
                      <div className="min-w-0">
                        <div className="font-semibold text-google-dark truncate">{job.subject}</div>
                        <div className="text-xs text-google-gray mt-0.5">
                          {job.pages} pages · {job.penColor} pen · 📎 {job.files?.length || 0} files · {job.studentId?.name}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`text-sm font-bold ${dl.cls}`}>{dl.label}</span>
                      <span className="btn-primary text-xs px-4 py-2">Open →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Done Jobs */}
        {done.length > 0 && (
          <>
            <h2 className="text-lg font-bold text-google-dark mb-4">Completed Jobs</h2>
            <div className="space-y-2">
              {done.map(job => (
                <Link key={job._id} href={`/worker/job/${job._id}`}>
                  <div className="card-hover flex items-center justify-between opacity-70 cursor-pointer">
                    <div>
                      <div className="font-medium text-google-dark">{job.subject}</div>
                      <div className="text-xs text-google-gray">{job.pages} pages · {fmtDate(job.deadline)}</div>
                    </div>
                    <span className={`badge-${job.status}`}>{job.status}</span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
