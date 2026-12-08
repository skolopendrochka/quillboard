import { TECHNIQUES } from "@/lib/catalog";
import Link from "next/link";

export default function PatternsPage() {
  return (
    <article className="stack">
      <h1>Приёмы</h1>
      <p>Пять рабочих схем. У каждой есть образец, который можно перенести в редактор.</p>
      <ul className="cards">
        {TECHNIQUES.map((item) => (
          <li key={item.slug} className="card">
            <h2>
              <Link href={`/patterns/${item.slug}`}>{item.title}</Link>
            </h2>
            <p>{item.summary}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
