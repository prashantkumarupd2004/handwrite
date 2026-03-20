'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const ROLES = [
  { key: 'student', label: 'Student', icon: '🎓' },
  { key: 'admin',   label: 'Admin',   icon: '⚙️' },
  { key: 'worker',  label: 'Writer',  icon: '✏️' },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Login failed'); return; }
      localStorage.setItem('hw_token', data.token);
      localStorage.setItem('hw_user', JSON.stringify(data.user));
      if (data.user.role === 'admin') router.push('/admin/dashboard');
      else if (data.user.role === 'worker') router.push('/worker/dashboard');
      else router.push('/dashboard');
    } catch { setError('Network error. Please try again.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-google-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-google-dark">
            <span className="text-3xl">✍️</span>
            Handy<span className="text-google-blue">Write</span>
          </Link>
          <p className="text-google-gray mt-2 text-sm">Sign in to your account</p>
        </div>

        <div className="card shadow-google">
          {/* Role Tabs */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6">
            {ROLES.map(r => (
              <button key={r.key}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-all ${role === r.key ? 'bg-white text-google-blue shadow-google-sm' : 'text-google-gray hover:text-google-dark'}`}
                onClick={() => setRole(r.key)}>
                <span>{r.icon}</span> {r.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <input className="input-field" type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input-field" type="password" placeholder="Enter your password"
                value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? '⏳ Signing in...' : `Sign in as ${ROLES.find(r=>r.key===role)?.label}`}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-google-gray">
            {role === 'student' && <span>New here? <Link href="/register" className="text-google-blue font-medium hover:underline">Create account</Link></span>}
            {role === 'admin' && <span>Admin accounts are created by super admin.</span>}
            {role === 'worker' && <span>Writer accounts are created by the admin.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
