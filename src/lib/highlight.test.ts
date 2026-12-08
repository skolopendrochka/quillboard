import { classifyToken, extractVariables, highlightPrompt } from "./highlight";
import { describe, expect, it } from "vitest";

const SAMPLE = [
  "## Заголовок",
  "Шаг — следующий",
  "черновик → чистовик",
  "<note>текст</note>",
  "Тема: {{topic}}",
  "Держи тон CLEAR",
  "Набор ∈ значений",
  "Фрагмент `role` и блок:",
  "```",
  "line",
  "```",
  '"title": "value"',
  "“key”: “value”",
  "+++Format",
].join("\n");

describe("highlightPrompt", () => {
  it("marks every supported token, including backticks", () => {
    const html = highlightPrompt(SAMPLE);
    for (const kind of ["heading", "rule", "arrow", "tag", "variable", "caps", "glyph", "code", "json", "decorator"]) {
      expect(html).toContain(`tok-${kind}`);
    }
    expect(html).toContain("tok-code");
    expect(html).toContain("`role`");
    expect(html).not.toContain("<note>");
  });

  it("classifies a fenced block as code", () => {
    expect(classifyToken("```\nline\n```")).toBe("code");
  });

  it("extracts variable names", () => {
    expect(extractVariables("A {{ topic }} and {{topic}}")).toEqual(["topic"]);
  });
});
