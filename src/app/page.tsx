import { TECHNIQUES } from "@/lib/catalog";
import Link from "next/link";

export default function HomePage() {
  return (
    <article className="stack">
      <p className="eyebrow">Мастерская skolopendrochka</p>
      <h1>Сначала приём, потом шаблон</h1>
      <p className="lead">
        Quillboard собирает короткие техники промпт-инжиниринга и даёт место, где из них получается свой шаблон.
        Текст можно оставить в библиотеке или спрятать в кабинете.
      </p>
      <div className="row">
        <Link className="button" href="/patterns">
          Смотреть приёмы
        </Link>
        <Link className="button button-quiet" href="/desk">
          Собрать шаблон
        </Link>
      </div>
      <ol className="steps">
        {TECHNIQUES.map((item, index) => (
          <li key={item.slug}>
            <span>0{index + 1}</span>
            <Link href={`/patterns/${item.slug}`}>{item.title}</Link>
            <p>{item.summary}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
