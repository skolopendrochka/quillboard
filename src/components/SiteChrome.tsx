import { decodeSession } from "@/lib/session";
import { cookies } from "next/headers";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

const LINKS = [
  { href: "/patterns", label: "Приёмы" },
  { href: "/library", label: "Библиотека" },
  { href: "/sandbox", label: "Песочница" },
  { href: "/desk", label: "Кабинет" },
];

export default async function SiteChrome({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);

  return (
    <>
      <a className="skip" href="#content">
        К содержанию
      </a>
      <div className="shell">
        <header className="top">
          <p className="mark">
            <Link href="/">Quillboard</Link>
          </p>
          <p>{session ? session.name : "Гость"}</p>
        </header>
        <div className="frame">
          <nav aria-label="Разделы">
            <ul>
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              <li>{session ? <LogoutButton /> : <Link href="/enter">Вход</Link>}</li>
            </ul>
          </nav>
          <main id="content">{children}</main>
        </div>
      </div>
    </>
  );
}
