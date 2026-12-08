"use client";

import { TECHNIQUES } from "@/lib/catalog";
import { hasErrors, validateTemplate, type FieldErrors } from "@/lib/validate";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const PromptEditor = dynamic(() => import("./PromptEditor"), {
  ssr: false,
  loading: () => <p>Загрузка редактора…</p>,
});

export default function TemplateForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [technique, setTechnique] = useState(TECHNIQUES[0].slug);
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [body, setBody] = useState("## Черновик\nОпиши {{topic}} в двух предложениях.\n");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateTemplate({ title, technique, body });
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    setPending(true);
    const response = await fetch("/api/templates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, technique, body, visibility }),
    });
    setPending(false);
    if (response.status === 401) {
      router.push("/enter");
      return;
    }
    const payload = (await response.json()) as { errors?: FieldErrors; template?: { id: string } };
    if (!response.ok) {
      setErrors(payload.errors ?? { body: "Не удалось сохранить шаблон" });
      return;
    }
    router.push(`/library/${payload.template?.id}`);
    router.refresh();
  }

  return (
    <form className="stack" onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor="template-title">Название шаблона</label>
        <input id="template-title" value={title} onChange={(event) => setTitle(event.target.value)} required />
        {errors.title ? <p className="error" role="alert">{errors.title}</p> : null}
      </div>
      <div>
        <label htmlFor="template-technique">Приём</label>
        <select id="template-technique" value={technique} onChange={(event) => setTechnique(event.target.value)}>
          {TECHNIQUES.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>
      </div>
      <fieldset>
        <legend>Кто видит шаблон</legend>
        <label>
          <input type="radio" name="visibility" checked={visibility === "public"} onChange={() => setVisibility("public")} />
          Библиотека
        </label>
        <label>
          <input type="radio" name="visibility" checked={visibility === "private"} onChange={() => setVisibility("private")} />
          Только я
        </label>
      </fieldset>
      <div>
        <p id="editor-label">Текст промпта</p>
        <p id="editor-hint">
          Подсветка: заголовки ##, разделитель —, стрелка →, теги, {`{{переменные}}`}, ЗАГЛАВНЫЕ, знаки ∈ ∩ ∪ ¬ ⊕,
          код в обратных кавычках, пары JSON и декоратор +++Format.
        </p>
        <PromptEditor value={body} onChange={setBody} labelledBy="editor-label" describedBy="editor-hint" invalid={Boolean(errors.body)} />
        {errors.body ? <p className="error" role="alert">{errors.body}</p> : null}
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Сохраняю…" : "Сохранить шаблон"}
      </button>
    </form>
  );
}
