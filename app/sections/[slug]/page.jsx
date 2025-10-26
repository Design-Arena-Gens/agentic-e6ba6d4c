import { notFound } from 'next/navigation';
import { sections, getSectionBySlug, getSectionContent } from '../../../data/sections';

export async function generateStaticParams() {
  return sections.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const section = getSectionBySlug(params.slug);
  if (!section) return {};
  return {
    title: `${section.title} — Human Nature`,
    description: section.summary,
  };
}

export default function SectionPage({ params }) {
  const section = getSectionBySlug(params.slug);
  if (!section) return notFound();
  const content = getSectionContent(section.slug);
  return (
    <div>
      {content}
    </div>
  );
}
