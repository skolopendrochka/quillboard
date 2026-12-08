export type TokenKind =
  | "heading"
  | "rule"
  | "arrow"
  | "tag"
  | "variable"
  | "caps"
  | "glyph"
  | "code"
  | "json"
  | "decorator";

const TOKEN =
  /```[\s\S]*?```|`[^`\n]+`|^##[^\n]*|—|→|<\/?[A-Za-z][\w:-]*(?:\s[^>\n]*)?>|\{\{[^{}\n]+\}\}|“[^”\n]+”\s*:\s*“[^”\n]+”|"[^"\n]+"\s*:\s*"[^"\n]+"|\+\+\+[A-Za-z][\w-]*|\b[A-ZА-ЯЁ]{2,}\b|[∈∩∪¬⊕]/gm;

export function classifyToken(token: string): TokenKind {
  if (token.startsWith("```") || token.startsWith("`")) return "code";
  if (token.startsWith("##")) return "heading";
  if (token === "—") return "rule";
  if (token === "→") return "arrow";
  if (token.startsWith("<")) return "tag";
  if (token.startsWith("{{")) return "variable";
  if (token.startsWith("+++")) return "decorator";
  if (token.startsWith('"') || token.startsWith("“")) return "json";
  if (/^[∈∩∪¬⊕]$/.test(token)) return "glyph";
  return "caps";
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function highlightPrompt(source: string): string {
  let html = "";
  let cursor = 0;
  for (const match of source.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    html += escapeHtml(source.slice(cursor, index));
    const token = match[0];
    html += `<span class="tok tok-${classifyToken(token)}">${escapeHtml(token)}</span>`;
    cursor = index + token.length;
  }
  html += escapeHtml(source.slice(cursor));
  return html;
}

export function extractVariables(source: string): string[] {
  const names = new Set<string>();
  for (const match of source.matchAll(/\{\{\s*([^{}\n]+?)\s*\}\}/g)) {
    names.add(match[1]);
  }
  return [...names];
}
