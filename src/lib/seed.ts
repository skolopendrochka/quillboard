import { hashPassword } from "./session";
import type { Account, PromptTemplate } from "./types";

export const DEMO_EMAIL = "reader@quillboard.dev";
export const DEMO_PASSWORD = "Inkline-48";
export const DEMO_NAME = "Кира Лебедева";

export function demoAccount(): Account {
  return {
    name: DEMO_NAME,
    email: DEMO_EMAIL,
    passwordHash: hashPassword(DEMO_PASSWORD),
  };
}

export function seedTemplates(): PromptTemplate[] {
  return [
    {
      id: "qb-card",
      title: "Карточка приёма для конспекта",
      technique: "schema",
      body: '## Карточка\n"title": "{{title}}"\n"move": "{{move}}"\nУровень ∈ {BASIC, STEADY}.\n+++Format\nНе больше 80 слов.',
      authorEmail: DEMO_EMAIL,
      authorName: DEMO_NAME,
      visibility: "public",
      createdAt: "2026-04-02T10:00:00.000Z",
      favoriteOf: [],
    },
    {
      id: "qb-edit",
      title: "Редактор черновика",
      technique: "critique",
      body: "Черновик в `{{draft}}`.\nНайди до трёх дефектов ясности.\n—\nПерепиши, сохранив ограничение {{constraint}}.\n→ Короткий итог.",
      authorEmail: DEMO_EMAIL,
      authorName: DEMO_NAME,
      visibility: "public",
      createdAt: "2026-04-06T10:00:00.000Z",
      favoriteOf: [],
    },
    {
      id: "qb-role",
      title: "Разбор источника в роли редактора",
      technique: "role",
      body: "Ты редактор инструкций, NOT маркетолог.\n<source>{{source}}</source>\nСначала критерии, затем версия текста.\n+++Format",
      authorEmail: DEMO_EMAIL,
      authorName: DEMO_NAME,
      visibility: "public",
      createdAt: "2026-04-11T10:00:00.000Z",
      favoriteOf: [],
    },
  ];
}
