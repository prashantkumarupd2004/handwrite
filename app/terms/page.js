import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions — HandyWrite',
  description: 'Read the Terms and Conditions governing use of the HandyWrite assignment writing platform.',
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

export default function TermsPage() {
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
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Terms & Conditions</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Last updated: March 20, 2025</p>
        </div>
      </div>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        <Section title="1. Acceptance of Terms">
          <p>By registering and using HandyWrite, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our platform. These terms apply to all users — students, administrators, and writers.</p>
        </Section>

        <Section title="2. Services Provided">
          <p>HandyWrite is a service platform that connects students with writers to complete handwritten assignments and lab manuals. We act as an intermediary and are responsible for the quality and timeliness of delivery.</p>
        </Section>

        <Section title="3. User Accounts">
          <ul>
            <li>You must provide accurate and truthful information during registration.</li>
            <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
            <li>You must be at least 13 years of age to use this platform.</li>
            <li>We reserve the right to suspend or terminate accounts that violate these terms.</li>
          </ul>
        </Section>

        <Section title="4. Order Placement">
          <ul>
            <li>Orders are placed by students through the platform by providing subject, pages, deadline, and reference materials.</li>
            <li>Once placed, orders cannot be cancelled after a writer has been assigned and work has commenced.</li>
            <li>All uploaded reference materials must be owned by the student or shared with permission.</li>
          </ul>
        </Section>

        <Section title="5. Payments">
          <ul>
            <li>Pricing is calculated at <strong>₹15 per page</strong> and is shown at the time of order placement.</li>
            <li>Payment terms and accepted methods will be communicated by the admin at the time of delivery or dispatch.</li>
            <li>HandyWrite reserves the right to update pricing with prior notice.</li>
          </ul>
        </Section>

        <Section title="6. Intellectual Property">
          <p>All written work produced by HandyWrite writers is delivered solely to the ordering student for their personal academic use. Redistribution, sale, or commercial use of completed assignments is strictly prohibited.</p>
        </Section>

        <Section title="7. Acceptable Use">
          <p>You agree NOT to use HandyWrite for:</p>
          <ul>
            <li>Any fraudulent, unlawful, or abusive purpose.</li>
            <li>Uploading material that infringes on third-party copyrights.</li>
            <li>Circumventing platform security or attempting unauthorized access.</li>
          </ul>
        </Section>

        <Section title="8. Limitation of Liability">
          <p>HandyWrite shall not be liable for any indirect, incidental, or consequential damages arising from use of the platform, including but not limited to academic outcomes, missed deadlines due to courier issues, or data loss beyond our control.</p>
        </Section>

        <Section title="9. Changes to Terms">
          <p>We reserve the right to update these Terms at any time. Continued use of HandyWrite after changes constitutes acceptance of the revised Terms.</p>
        </Section>

        <Section title="10. Contact">
          <p>For questions about these Terms, email: <strong>legal@handywrite.com</strong></p>
        </Section>
      </div>
      <PolicyFooter />
    </div>
  );
}
