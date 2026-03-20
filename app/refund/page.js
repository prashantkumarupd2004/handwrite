import Link from 'next/link';

export const metadata = {
  title: 'Refund & Cancellation Policy — HandyWrite',
  description: 'Understand HandyWrite\'s refund and cancellation policy for assignment writing orders.',
};

function Section({ title, children }) {
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: 'var(--accent-light)' }}>{title}</h2>
      <div style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {children}
      </div>
    </div>
  );
}

function PolicyFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, marginTop: 48 }}>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
        {[['Privacy Policy','/privacy'],['Terms & Conditions','/terms'],['Refund Policy','/refund'],['Disclaimer','/disclaimer'],['Shipping Policy','/shipping']].map(([label, href]) => (
          <Link key={href} href={href} style={{ color: 'var(--text-muted)' }}>{label}</Link>
        ))}
      </div>
      © {new Date().getFullYear()} HandyWrite. All rights reserved.
    </footer>
  );
}

export default function RefundPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <nav style={{ background: 'rgba(17,24,39,0.95)', borderBottom: '1px solid var(--border)', padding: '0 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg,#8b85ff,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>✍️ HandyWrite</Link>
          <Link href="/" style={{ fontSize: 14, color: 'var(--text-secondary)' }}>← Back to Home</Link>
        </div>
      </nav>
      <div style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(245,158,11,0.05))', borderBottom: '1px solid var(--border)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Refund & Cancellation Policy</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Last updated: March 20, 2025</p>
        </div>
      </div>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        <Section title="1. Cancellation by Student">
          <ul>
            <li><strong>Before Approval:</strong> Orders in "Pending" status can be cancelled with a full refund (if payment was made).</li>
            <li><strong>After Approval / Writer Assigned:</strong> Once a writer has started writing your assignment, no cancellation is possible.</li>
            <li><strong>After Dispatch:</strong> Orders that have been dispatched for delivery cannot be cancelled or refunded.</li>
          </ul>
        </Section>

        <Section title="2. Eligibility for Refund">
          <p>A refund may be considered in the following cases:</p>
          <ul>
            <li>The order was cancelled before a writer was assigned.</li>
            <li>The delivered work is significantly different from the instructions provided.</li>
            <li>The assignment was not delivered within the agreed deadline due to our error.</li>
          </ul>
        </Section>

        <Section title="3. Non-Refundable Cases">
          <ul>
            <li>Orders cancelled after work has commenced.</li>
            <li>Dissatisfaction based on personal preference rather than objective errors.</li>
            <li>Delays caused by courier services beyond HandyWrite's control.</li>
            <li>Incorrect reference material or instructions provided by the student.</li>
          </ul>
        </Section>

        <Section title="4. Refund Process">
          <p>To request a refund, contact <strong>support@handywrite.com</strong> with your Order ID and reason. Valid refund requests will be processed within <strong>5–7 business days</strong> to the original payment method.</p>
        </Section>

        <Section title="5. Quality Issues">
          <p>If there is a genuine quality issue with the completed assignment (e.g., wrong subject, pages missing, illegible handwriting), we will first offer a <strong>free redo</strong> by the same or a different writer. If the redo is also unsatisfactory, a partial or full refund may be issued at admin discretion.</p>
        </Section>

        <Section title="6. Contact">
          <p>Refund queries: <strong>support@handywrite.com</strong></p>
        </Section>
      </div>
      <PolicyFooter />
    </div>
  );
}
