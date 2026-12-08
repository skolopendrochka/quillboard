import { fillVariables, filterTemplates } from "./search";
import type { PromptTemplate } from "./types";
import { describe, expect, it } from "vitest";

const templates: PromptTemplate[] = [
  {
    id: "1",
    title: "Карточка приёма",
    technique: "schema",
    body: "{{title}}",
    authorEmail: "a@b.c",
    authorName: "Кира",
    visibility: "public",
    createdAt: "2026-01-01T00:00:00.000Z",
    favoriteOf: [],
  },
  {
    id: "2",
    title: "Письмо",
    technique: "role",
    body: "Другой текст",
    authorEmail: "a@b.c",
    authorName: "Марк",
    visibility: "public",
    createdAt: "2026-01-02T00:00:00.000Z",
    favoriteOf: [],
  },
];

describe("search", () => {
  it("filters by title", () => {
    expect(filterTemplates(templates, "карточ").map((item) => item.id)).toEqual(["1"]);
  });

  it("returns everything for an empty query", () => {
    expect(filterTemplates(templates, "  ")).toHaveLength(2);
  });

  it("fills only provided variables", () => {
    expect(fillVariables("Про {{topic}} и {{tone}}", { topic: "чай" })).toBe("Про чай и {{tone}}");
  });
});
