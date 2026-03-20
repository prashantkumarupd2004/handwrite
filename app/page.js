'use client';
import Link from 'next/link';

const features = [
  { icon: '📤', color: 'bg-blue-50 text-blue-600', title: 'Easy Upload', desc: 'Upload photos or PDFs of your rough notes instantly.' },
  { icon: '💰', color: 'bg-yellow-50 text-yellow-600', title: 'Transparent Pricing', desc: '₹15 per page. See your total before you pay.' },
  { icon: '📊', color: 'bg-green-50 text-green-600', title: 'Live Tracking', desc: 'Watch your order status update in real time.' },
  { icon: '👁️', color: 'bg-purple-50 text-purple-600', title: 'In-Browser Preview', desc: 'View all uploaded files without downloading.' },
  { icon: '💬', color: 'bg-red-50 text-red-600', title: 'WhatsApp Alerts', desc: 'Instant notifications when orders are placed.' },
  { icon: '🔒', color: 'bg-indigo-50 text-indigo-600', title: 'Secure & Private', desc: 'JWT authentication keeps your data safe.' },
];

const steps = [
  { n: '1', color: 'bg-google-blue', title: 'Place Your Order', desc: 'Fill in subject, pages, deadline, and pen color. Upload your reference notes.' },
  { n: '2', color: 'bg-google-green', title: 'Admin Assigns a Writer', desc: 'We review your order, approve it, and assign a skilled handwriter.' },
  { n: '3', color: 'bg-google-red', title: 'Receive Your Work', desc: 'Track progress live and receive your handwritten assignment by courier or pickup.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-google-dark">
            <span className="text-2xl">✍️</span>
            <span>Handy<span className="text-google-blue">Write</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {[['Features','#features'],['How It Works','#how'],['Pricing','#pricing']].map(([l, h]) => (
              <a key={h} href={h} className="px-4 py-2 text-sm font-medium text-google-gray rounded-full hover:bg-gray-100 transition-colors">{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-secondary text-sm px-5 py-2">Sign In</Link>
            <Link href="/register" className="btn-primary text-sm px-5 py-2">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 px-6 text-center bg-gradient-to-b from-white to-google-surface">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-google-blue text-sm font-semibold px-4 py-2 rounded-full mb-8 border border-blue-100">
            ✨ Professional Handwriting Service
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-google-dark leading-tight mb-6">
            Upload Your Notes,<br />
            <span className="text-google-blue">We Write</span> the Rest.
          </h1>
          <p className="text-xl text-google-gray max-w-2xl mx-auto mb-10 leading-relaxed">
            HandyWrite connects students with skilled writers who complete assignments, lab manuals, and handwritten work — professionally and on time.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Link href="/register" className="btn-primary text-base px-8 py-3 shadow-google">Place an Order →</Link>
            <a href="#how" className="btn-secondary text-base px-8 py-3">See How It Works</a>
          </div>

          {/* Hero cards */}
          <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: '📋', title: 'New Order Placed', sub: 'Chemistry Lab · 12 pages · ₹180', color: 'border-l-google-blue' },
              { icon: '✅', title: 'Writer Assigned', sub: 'Ravi · Due in 2 days', color: 'border-l-google-green' },
              { icon: '🚚', title: 'Order Dispatched!', sub: 'Tracking ID: HW-2025-0123', color: 'border-l-google-yellow' },
            ].map(c => (
              <div key={c.title} className={`bg-white rounded-2xl border border-gray-200 border-l-4 p-4 text-left shadow-google-sm flex items-center gap-3`}
                style={{ borderLeftColor: c.color.replace('border-l-', '') }}>
                <span className="text-3xl">{c.icon}</span>
                <div>
                  <div className="font-semibold text-google-dark text-sm">{c.title}</div>
                  <div className="text-xs text-google-gray mt-0.5">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 px-6 bg-google-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-google-dark text-center mb-3">Everything You Need</h2>
          <p className="text-google-gray text-center mb-12">Built for students, admins, and writers.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="card-hover group cursor-default">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${f.color} text-2xl mb-4`}>{f.icon}</div>
                <h3 className="font-bold text-google-dark mb-2">{f.title}</h3>
                <p className="text-sm text-google-gray leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-google-dark text-center mb-3">How It Works</h2>
          <p className="text-google-gray text-center mb-12">Three steps from upload to delivery.</p>
          <div className="space-y-8">
            {steps.map(s => (
              <div key={s.n} className="flex gap-6 items-start">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full ${s.color} text-white flex items-center justify-center text-xl font-bold shadow-google-sm`}>{s.n}</div>
                <div className="pt-1">
                  <h3 className="font-bold text-google-dark text-lg mb-1">{s.title}</h3>
                  <p className="text-google-gray text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 px-6 bg-google-surface">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-bold text-google-dark mb-3">Simple Pricing</h2>
          <p className="text-google-gray mb-10">No hidden fees. Pay per page.</p>
          <div className="bg-white rounded-3xl border-2 border-google-blue p-10 shadow-google">
            <div className="text-6xl font-bold text-google-blue mb-1">₹15</div>
            <div className="text-google-gray mb-8">per page</div>
            <div className="space-y-3 text-left mb-8">
              {['All subjects','Blue, Black or Red pen','Physical delivery or pickup','File upload & preview','Live status tracking'].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm text-google-dark">
                  <span className="w-5 h-5 bg-green-100 text-google-green rounded-full flex items-center justify-center text-xs font-bold">✓</span>
                  {item}
                </div>
              ))}
            </div>
            <Link href="/register" className="btn-primary w-full text-base py-3 block text-center">Start Now →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-google-blue text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Submit Stress-Free?</h2>
        <p className="text-blue-100 mb-8 text-lg">Join HandyWrite — never worry about handwritten assignments again.</p>
        <Link href="/register" className="inline-flex items-center gap-2 bg-white text-google-blue font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-colors shadow-google">
          Create Free Account →
        </Link>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-google-dark text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-between gap-8 mb-8">
            <div>
              <div className="text-white text-xl font-bold mb-2">✍️ HandyWrite</div>
              <p className="text-sm max-w-[200px]">Professional handwriting service for students.</p>
            </div>
            <div className="flex gap-12 flex-wrap">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Platform</div>
                {[['Login','/login'],['Register','/register'],['Features','#features'],['Pricing','#pricing']].map(([l, h]) => (
                  <div key={h} className="mb-2"><Link href={h} className="text-sm hover:text-white transition-colors">{l}</Link></div>
                ))}
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Legal</div>
                {[['Privacy Policy','/privacy'],['Terms & Conditions','/terms'],['Refund Policy','/refund'],['Disclaimer','/disclaimer'],['Shipping Policy','/shipping']].map(([l, h]) => (
                  <div key={h} className="mb-2"><Link href={h} className="text-sm hover:text-white transition-colors">{l}</Link></div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 flex flex-wrap justify-between text-xs gap-2">
            <span>© {new Date().getFullYear()} HandyWrite. All rights reserved.</span>
            <span>Made with ❤️ for students</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
