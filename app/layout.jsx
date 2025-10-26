import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Human Nature — A Deep Research Synthesis',
  description: 'A concise, evidence-based synthesis across evolutionary biology, anthropology, neuroscience, and philosophy.',
  metadataBase: new URL('https://agentic-e6ba6d4c.vercel.app'),
  openGraph: {
    title: 'Human Nature — A Deep Research Synthesis',
    description: 'Key findings and debates, distilled for researchers and practitioners.',
    url: 'https://agentic-e6ba6d4c.vercel.app',
    siteName: 'Human Nature Research',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header container">
          <div className="brand">
            <span className="brand-badge" />
            <Link href="/"><strong>Human Nature</strong></Link>
          </div>
          <nav className="nav small">
            <Link href="/sections/overview">Overview</Link>
            <Link href="/sections/frameworks">Frameworks</Link>
            <Link href="/sections/evidence">Evidence</Link>
            <Link href="/sections/debates">Debates</Link>
            <Link href="/sections/implications">Implications</Link>
            <Link href="/sections/bibliography">Bibliography</Link>
          </nav>
        </header>
        <main className="container main">{children}</main>
        <footer className="container footer small">
          <div>© {new Date().getFullYear()} Human Nature Research Synthesis. CC-BY 4.0.</div>
        </footer>
      </body>
    </html>
  );
}
