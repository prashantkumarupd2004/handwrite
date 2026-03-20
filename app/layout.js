import './globals.css';
export const metadata = {
  title: 'HandyWrite — Assignment Writing Service',
  description: 'Upload your notes, we write your assignments. Fast, reliable, professional.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-google-surface font-sans antialiased">{children}</body>
    </html>
  );
}
