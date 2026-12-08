import type { PromptTemplate } from "./types";

export function filterTemplates(templates: PromptTemplate[], query: string): PromptTemplate[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return templates;
  return templates.filter((item) =>
    [item.title, item.technique, item.body, item.authorName].join("\n").toLowerCase().includes(needle),
  );
}

export function fillVariables(body: string, values: Record<string, string>): string {
  return body.replace(/\{\{\s*([^{}\n]+?)\s*\}\}/g, (whole, name: string) => {
    const value = values[name];
    return value && value.trim() ? value : whole;
  });
}
