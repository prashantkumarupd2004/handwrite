'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault(); setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Registration failed'); return; }
      localStorage.setItem('hw_token', data.token);
      localStorage.setItem('hw_user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch { setError('Network error. Please try again.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-google-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-google-dark">
            <span className="text-3xl">✍️</span>Handy<span className="text-google-blue">Write</span>
          </Link>
          <p className="text-google-gray mt-2 text-sm">Create your student account — it&apos;s free</p>
        </div>

        <div className="card shadow-google">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input className="input-field" type="text" placeholder="Your full name" value={form.name} onChange={set('name')} required />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input className="input-field" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} required />
            </div>
            <div>
              <label className="label">Phone Number <span className="text-gray-400 font-normal">(optional)</span></label>
              <input className="input-field" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={set('phone')} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Password</label>
                <input className="input-field" type="password" placeholder="Min 6 chars" value={form.password} onChange={set('password')} required />
              </div>
              <div>
                <label className="label">Confirm</label>
                <input className="input-field" type="password" placeholder="Repeat" value={form.confirm} onChange={set('confirm')} required />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base disabled:opacity-50">
              {loading ? '⏳ Creating account...' : 'Create Account →'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-google-gray">
            Already have an account? <Link href="/login" className="text-google-blue font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
