import Link from 'next/link';

export const metadata = {
  title: 'Shipping & Delivery Policy — HandyWrite',
  description: 'Learn about HandyWrite\'s shipping and delivery process for completed handwritten assignments.',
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

export default function ShippingPage() {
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
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Shipping & Delivery Policy</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Last updated: March 20, 2025</p>
        </div>
      </div>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        <Section title="1. Delivery Methods">
          <p>HandyWrite offers two physical delivery options for completed handwritten assignments:</p>
          <ul>
            <li><strong>📦 Courier Delivery:</strong> Your completed assignment is securely packed and shipped to your address using a reliable courier partner. Delivery typically takes <strong>1–3 business days</strong> after dispatch.</li>
            <li><strong>🤝 Self Pickup:</strong> Students can arrange to pick up their completed assignments directly from our designated pickup point. The pickup location and time will be communicated by the admin after dispatch.</li>
          </ul>
        </Section>

        <Section title="2. Dispatch Timeline">
          <ul>
            <li>Once the writer completes your assignment, the admin verifies the work quality.</li>
            <li>After verification, the order is marked <strong>Dispatched</strong> and you will receive a notification.</li>
            <li>Typical dispatch happens within <strong>24–48 hours</strong> of the writer completing the work.</li>
          </ul>
        </Section>

        <Section title="3. Tracking Your Order">
          <p>You can track the real-time status of your order through your <strong>Student Dashboard</strong> on HandyWrite. The status progresses as:</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
            {['Pending','Approved','Writing','Dispatched','Delivered'].map((s, i, arr) => (
              <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 999, padding: '4px 12px', fontSize: 13, fontWeight: 600 }}>{s}</span>
                {i < arr.length - 1 && <span style={{ color: 'var(--text-muted)' }}>→</span>}
              </span>
            ))}
          </div>
        </Section>

        <Section title="4. Delivery Charges">
          <ul>
            <li><strong>Self Pickup:</strong> Free of charge.</li>
            <li><strong>Courier Delivery:</strong> Delivery charges (if applicable) will be communicated by the admin and added to the invoice. Charges vary by location and courier partner.</li>
          </ul>
        </Section>

        <Section title="5. Delivery Area">
          <p>Currently, HandyWrite primarily serves local areas. Courier delivery availability to your specific pin code will be confirmed by the admin at the time of order approval. We are actively working to expand our delivery network.</p>
        </Section>

        <Section title="6. Damaged or Lost Assignments">
          <p>In the rare event your assignment is damaged or lost during courier transit, HandyWrite will arrange a <strong>free redo</strong> of the damaged pages at no additional cost. Please report the issue within <strong>24 hours</strong> of receiving the delivery.</p>
        </Section>

        <Section title="7. Delivery Delays">
          <p>HandyWrite is not responsible for delays caused by courier services, natural disasters, strikes, or other events beyond our reasonable control. We will, however, keep you updated and work to resolve such issues promptly.</p>
        </Section>

        <Section title="8. Contact for Delivery Issues">
          <p>For any delivery-related queries: <strong>delivery@handywrite.com</strong></p>
        </Section>
      </div>
      <PolicyFooter />
    </div>
  );
}
