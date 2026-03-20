'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = {
  student: [{ href: '/dashboard', label: 'Dashboard' }, { href: '/order/new', label: '+ New Order' }],
  admin:   [{ href: '/admin/dashboard', label: 'Dashboard' }, { href: '/admin/orders', label: 'Orders' }, { href: '/admin/workers', label: 'Writers' }],
  worker:  [{ href: '/worker/dashboard', label: 'My Jobs' }],
};

const roleColors = {
  student: 'bg-blue-100 text-google-blue',
  admin:   'bg-red-100 text-google-red',
  worker:  'bg-green-100 text-google-green',
};

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem('hw_user');
    if (u) setUser(JSON.parse(u));
  }, []);

  function logout() {
    localStorage.removeItem('hw_token');
    localStorage.removeItem('hw_user');
    router.push('/login');
  }

  if (!user) return null;

  const links = navLinks[user.role] || [];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-google-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-google-dark flex-shrink-0">
          <span>✍️</span>Handy<span className="text-google-blue">Write</span>
        </Link>

        <div className="flex items-center gap-1 flex-1">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${pathname.startsWith(l.href) ? 'bg-blue-50 text-google-blue' : 'text-google-gray hover:bg-gray-100'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${roleColors[user.role]}`}>
              {user.role}
            </span>
            <span className="text-sm font-medium text-google-dark hidden sm:block">{user.name}</span>
          </div>
          <button onClick={logout}
            className="btn-secondary text-xs px-4 py-2">
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}
