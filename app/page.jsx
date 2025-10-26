import Link from 'next/link';
import { sections } from '../data/sections';

export default function HomePage() {
  const featured = sections.filter(s => s.slug !== 'bibliography');
  return (
    <>
      <section className="hero">
        <h1>Human Nature: a cross-disciplinary synthesis</h1>
        <p className="small">Evidence and theory from evolutionary biology, anthropology, neuroscience, and philosophy.</p>
      </section>

      <section className="grid">
        {featured.map((s) => (
          <Link key={s.slug} href={`/sections/${s.slug}`} className="card">
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
