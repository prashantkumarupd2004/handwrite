import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — HandyWrite',
  description: 'Read our Privacy Policy to understand how HandyWrite collects, uses, and protects your personal data.',
};

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="March 20, 2025">
      <Section title="1. Information We Collect">
        <p>When you use HandyWrite, we collect the following types of information:</p>
        <ul>
          <li><strong>Account Information:</strong> Your name, email address, and phone number when you register.</li>
          <li><strong>Order Information:</strong> Subject, number of pages, deadline, pen color preference, and special instructions you provide.</li>
          <li><strong>Uploaded Files:</strong> Images and PDF documents you upload as reference material for your assignments.</li>
          <li><strong>Usage Data:</strong> Pages visited, features used, and actions taken within the platform.</li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <ul>
          <li>To process and fulfill your assignment writing orders.</li>
          <li>To assign appropriate writers to your tasks.</li>
          <li>To send you order status updates and notifications.</li>
          <li>To improve our platform and services.</li>
          <li>To communicate service-related announcements.</li>
        </ul>
      </Section>

      <Section title="3. File Storage & Security">
        <p>All uploaded files (images, PDFs) are securely stored on <strong>Cloudinary</strong>, a trusted cloud storage provider. Files are accessible only to the student who uploaded them, assigned writers, and platform administrators. We do not share your files with any third parties.</p>
      </Section>

      <Section title="4. Data Sharing">
        <p>We do not sell, trade, or rent your personal information to third parties. We may share limited data with:</p>
        <ul>
          <li>Writers assigned to your order (name only, no contact details without consent).</li>
          <li>Service providers (Cloudinary for file storage, Twilio for notifications) strictly for operational purposes.</li>
        </ul>
      </Section>

      <Section title="5. Cookies">
        <p>HandyWrite uses browser <strong>localStorage</strong> to maintain your login session. No third-party tracking cookies are used on our platform.</p>
      </Section>

      <Section title="6. Data Retention">
        <p>Your account and order data is retained as long as your account is active. You may request deletion of your account and associated data by contacting us at <strong>support@handywrite.com</strong>.</p>
      </Section>

      <Section title="7. Your Rights">
        <ul>
          <li>Access the personal data we hold about you.</li>
          <li>Request correction of inaccurate data.</li>
          <li>Request deletion of your account and data.</li>
          <li>Withdraw consent for data processing at any time.</li>
        </ul>
      </Section>

      <Section title="8. Contact Us">
        <p>For any privacy-related concerns, contact us at: <strong>privacy@handywrite.com</strong></p>
      </Section>
    </PolicyLayout>
  );
}

function PolicyLayout({ title, lastUpdated, children }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Nav */}
      <nav style={{ background: 'rgba(17,24,39,0.95)', borderBottom: '1px solid var(--border)', padding: '0 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg,#8b85ff,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>✍️ HandyWrite</Link>
          <Link href="/" style={{ fontSize: 14, color: 'var(--text-secondary)' }}>← Back to Home</Link>
        </div>
      </nav>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(245,158,11,0.05))', borderBottom: '1px solid var(--border)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>{title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Last updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {children}
        </div>
      </div>

      {/* Footer */}
      <PolicyFooter />
    </div>
  );
}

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
