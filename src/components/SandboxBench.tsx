"use client";

import { extractVariables, highlightPrompt } from "@/lib/highlight";
import { fillVariables } from "@/lib/search";
import type { PromptTemplate } from "@/lib/types";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

const Preview = dynamic(
  () => Promise.resolve(function Preview({ html }: { html: string }) {
    return <div className="preview" dangerouslySetInnerHTML={{ __html: html }} />;
  }),
  { ssr: false, loading: () => <p>Собираю предпросмотр…</p> },
);

export default function SandboxBench({ templates }: { templates: PromptTemplate[] }) {
  const [id, setId] = useState(templates[0]?.id ?? "");
  const template = templates.find((item) => item.id === id) ?? templates[0];
  const names = useMemo(() => extractVariables(template?.body ?? ""), [template]);
  const [values, setValues] = useState<Record<string, string>>({});
  const filled = template ? fillVariables(template.body, values) : "";

  if (!template) return <p>В библиотеке пока нет открытых шаблонов.</p>;

  return (
    <div className="stack">
      <label htmlFor="sandbox-template">Шаблон</label>
      <select id="sandbox-template" value={template.id} onChange={(event) => setId(event.target.value)}>
        {templates.map((item) => (
          <option key={item.id} value={item.id}>
            {item.title}
          </option>
        ))}
      </select>
      {names.map((name) => (
        <div key={name}>
          <label htmlFor={`var-${name}`}>{name}</label>
          <input
            id={`var-${name}`}
            value={values[name] ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, [name]: event.target.value }))}
          />
        </div>
      ))}
      <h2>Собранный текст</h2>
      <Preview html={highlightPrompt(filled)} />
    </div>
  );
}
