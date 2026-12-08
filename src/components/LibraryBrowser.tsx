"use client";

import { filterTemplates } from "@/lib/search";
import type { PromptTemplate } from "@/lib/types";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function LibraryBrowser({ templates, email }: { templates: PromptTemplate[]; email?: string }) {
  const [query, setQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const visible = useMemo(() => {
    const filtered = filterTemplates(templates, query);
    if (!onlyFavorites || !email) return filtered;
    return filtered.filter((item) => item.favoriteOf.includes(email));
  }, [templates, query, onlyFavorites, email]);

  return (
    <div className="stack">
      <form role="search" className="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="library-query">Поиск по библиотеке</label>
        <input id="library-query" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Название, приём или автор" />
        <label>
          <input type="checkbox" checked={onlyFavorites} onChange={(event) => setOnlyFavorites(event.target.checked)} />
          Только избранное
        </label>
      </form>
      {visible.length === 0 ? <p>Ничего не нашлось. Измените запрос или снимите фильтр избранного.</p> : null}
      <ul className="cards">
        {visible.map((item) => (
          <li key={item.id} className="card">
            <h2>
              <Link href={`/library/${item.id}`}>{item.title}</Link>
            </h2>
            <p>{item.authorName} · {item.visibility === "public" ? "в библиотеке" : "только у вас"}</p>
            {email && item.favoriteOf.includes(email) ? <p>В избранном</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
