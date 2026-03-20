import Link from 'next/link';

export const metadata = {
  title: 'Disclaimer — HandyWrite',
  description: 'Read the HandyWrite disclaimer regarding the nature of our assignment writing assistance service.',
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

export default function DisclaimerPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <nav style={{ background: 'rgba(17,24,39,0.95)', borderBottom: '1px solid var(--border)', padding: '0 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg,#8b85ff,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>✍️ HandyWrite</Link>
          <Link href="/" style={{ fontSize: 14, color: 'var(--text-secondary)' }}>← Back to Home</Link>
        </div>
      </nav>
      <div style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(245,158,11,0.05))', borderBottom: '1px solid var(--border)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-block', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 999, padding: '4px 14px', fontSize: 13, color: '#fca5a5', marginBottom: 16 }}>
            ⚠️ Important Notice
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Disclaimer</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Last updated: March 20, 2025</p>
        </div>
      </div>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        {/* Warning box */}
        <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 12, padding: '20px 24px', fontSize: 15, color: '#fca5a5', lineHeight: 1.7 }}>
          <strong>⚠️ Academic Integrity Notice:</strong> HandyWrite provides handwriting assistance as a reference and study aid. Students are solely responsible for how they use completed work in accordance with their institution&apos;s academic integrity policies.
        </div>

        <Section title="1. Nature of Service">
          <p>HandyWrite is a <strong>handwriting assistance platform</strong>. We help students by physically writing out their assignments and lab manuals based on provided reference materials and instructions. We do not conduct research, plagiarize, or produce original academic work on behalf of students.</p>
        </Section>

        <Section title="2. Academic Responsibility">
          <p>The use of our services for submitting work to educational institutions is subject to those institutions&apos; academic integrity and honesty policies. HandyWrite assumes no liability for any academic penalties, disciplinary action, or consequences arising from a student&apos;s decision to submit work produced through our platform.</p>
          <p>It is the student&apos;s sole responsibility to ensure their use of our service complies with their school, college, or university regulations.</p>
        </Section>

        <Section title="3. Accuracy of Information">
          <p>HandyWrite writers faithfully reproduce the content provided by students as reference material. We do not verify the academic accuracy, correctness, or completeness of the content we are asked to write. We are not responsible for errors in the original reference material supplied by students.</p>
        </Section>

        <Section title="4. No Guarantee of Academic Outcomes">
          <p>Use of HandyWrite&apos;s services does not guarantee any particular academic result, grade, or outcome. Academic performance depends entirely on the quality of the student&apos;s own content and their institution&apos;s evaluation criteria.</p>
        </Section>

        <Section title="5. External Links">
          <p>Our platform may contain links to external websites. HandyWrite is not responsible for the content, privacy practices, or accuracy of any linked third-party websites.</p>
        </Section>

        <Section title="6. Limitation of Liability">
          <p>HandyWrite, its administrators, and writers shall not be held liable for any direct or indirect losses, academic or otherwise, resulting from the use of our services. We provide our services &quot;as is&quot; without any warranty of fitness for a particular purpose.</p>
        </Section>

        <Section title="7. Changes to This Disclaimer">
          <p>We reserve the right to update this disclaimer at any time. Changes will be effective immediately upon posting to the website. Continued use of HandyWrite constitutes acceptance of the updated disclaimer.</p>
        </Section>

        <Section title="8. Contact">
          <p>If you have any questions about this disclaimer, contact us at: <strong>legal@handywrite.com</strong></p>
        </Section>
      </div>
      <PolicyFooter />
    </div>
  );
}
