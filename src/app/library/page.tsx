import LibraryBrowser from "@/components/LibraryBrowser";
import { decodeSession } from "@/lib/session";
import { visibleTemplates } from "@/lib/store";
import { cookies } from "next/headers";

export default async function LibraryPage() {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  const templates = visibleTemplates(session?.email).filter((item) => item.visibility === "public" || item.authorEmail === session?.email);
  return (
    <article className="stack">
      <h1>Библиотека</h1>
      <p>Открытые шаблоны и те, что вы сохранили только для себя.</p>
      <LibraryBrowser templates={templates} email={session?.email} />
    </article>
  );
}
