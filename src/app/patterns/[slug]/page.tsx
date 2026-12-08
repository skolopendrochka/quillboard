import { highlightPrompt } from "@/lib/highlight";
import { findTechnique, TECHNIQUES } from "@/lib/catalog";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return TECHNIQUES.map((item) => ({ slug: item.slug }));
}

export default async function PatternPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const technique = findTechnique(slug);
  if (!technique) notFound();
  return (
    <article className="stack">
      <h1>{technique.title}</h1>
      <p>{technique.summary}</p>
      <h2>Когда брать</h2>
      <p>{technique.whenToUse}</p>
      <h2>Как собрать</h2>
      <ol>
        {technique.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h2>Образец</h2>
      <div className="preview" dangerouslySetInnerHTML={{ __html: highlightPrompt(technique.sample) }} />
    </article>
  );
}
