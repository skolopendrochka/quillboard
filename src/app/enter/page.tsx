import AuthPanel from "@/components/AuthPanel";

export default function EnterPage() {
  return (
    <article className="stack">
      <h1>Кабинет</h1>
      <p>
        Учебный вход. Демонстрационная почта <strong>reader@quillboard.dev</strong>, пароль <strong>Inkline-48</strong>.
      </p>
      <AuthPanel />
    </article>
  );
}
