"use client";

import { highlightPrompt } from "@/lib/highlight";

type PromptEditorProps = {
  value: string;
  onChange: (value: string) => void;
  labelledBy?: string;
  describedBy?: string;
  invalid?: boolean;
};

export default function PromptEditor({ value, onChange, labelledBy, describedBy, invalid }: PromptEditorProps) {
  return (
    <div className="editor">
      <pre aria-hidden="true" dangerouslySetInnerHTML={{ __html: highlightPrompt(value) + "\n" }} />
      <label className="sr" htmlFor="prompt-body">
        Текст промпта
      </label>
      <textarea
        id="prompt-body"
        value={value}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        onScroll={(event) => {
          const pre = event.currentTarget.previousElementSibling as HTMLElement | null;
          if (pre) pre.scrollTop = event.currentTarget.scrollTop;
        }}
      />
    </div>
  );
}
