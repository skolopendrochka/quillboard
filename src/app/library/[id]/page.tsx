import TemplateActions from "@/components/TemplateActions";
import { findTechnique } from "@/lib/catalog";
import { highlightPrompt } from "@/lib/highlight";
import { decodeSession } from "@/lib/session";
import { findTemplate } from "@/lib/store";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

export default async function TemplatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  const template = findTemplate(id, session?.email);
  if (!template) notFound();
  const technique = findTechnique(template.technique);
  return (
    <article className="stack">
      <p className="eyebrow">{technique?.title ?? template.technique}</p>
      <h1>{template.title}</h1>
      <p>
        {template.authorName} · {template.visibility === "public" ? "открытый шаблон" : "личный шаблон"}
      </p>
      <TemplateActions template={template} email={session?.email} />
      <div className="preview" dangerouslySetInnerHTML={{ __html: highlightPrompt(template.body) }} />
    </article>
  );
}
