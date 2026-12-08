"use client";

import type { PromptTemplate } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TemplateActions({ template, email }: { template: PromptTemplate; email?: string }) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const favorite = Boolean(email && template.favoriteOf.includes(email));

  async function copyBody() {
    await navigator.clipboard.writeText(template.body);
    setNote("Текст скопирован в буфер");
  }

  async function toggle() {
    const response = await fetch(`/api/templates/${template.id}/favorite`, { method: "POST" });
    if (response.status === 401) {
      router.push("/enter");
      return;
    }
    router.refresh();
  }

  return (
    <div className="row">
      <button type="button" onClick={() => void copyBody()}>
        Копировать текст
      </button>
      <button type="button" aria-pressed={favorite} onClick={() => void toggle()}>
        {favorite ? "Убрать из избранного" : "В избранное"}
      </button>
      {note ? <p role="status">{note}</p> : null}
    </div>
  );
}
