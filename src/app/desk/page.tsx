import TemplateForm from "@/components/TemplateForm";
import { decodeSession } from "@/lib/session";
import { visibleTemplates } from "@/lib/store";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function DeskPage() {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  if (!session) {
    return (
      <article className="stack">
        <h1>Кабинет</h1>
        <p>Сохранять шаблоны можно после входа.</p>
        <Link className="button" href="/enter">
          Перейти ко входу
        </Link>
      </article>
    );
  }
  const own = visibleTemplates(session.email).filter((item) => item.authorEmail === session.email);
  return (
    <article className="stack">
      <h1>Новый шаблон</h1>
      <p>{session.name}, редактор подсвечивает разметку прямо в поле, без отдельного предпросмотра.</p>
      <TemplateForm />
      <h2>Ваши шаблоны</h2>
      <ul>
        {own.map((item) => (
          <li key={item.id}>
            <Link href={`/library/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
