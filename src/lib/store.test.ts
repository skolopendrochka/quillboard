import { mkdtempSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEMO_EMAIL, DEMO_PASSWORD } from "./seed";
import { createTemplate, loginAccount, registerAccount, toggleFavorite, visibleTemplates } from "./store";

let previous: string | undefined;

beforeEach(() => {
  previous = process.env.QUILLBOARD_STORE;
  process.env.QUILLBOARD_STORE = path.join(mkdtempSync(path.join(tmpdir(), "qb-")), "board.json");
});

afterEach(() => {
  if (previous === undefined) delete process.env.QUILLBOARD_STORE;
  else process.env.QUILLBOARD_STORE = previous;
});

describe("store", () => {
  it("logs in the demo reader and rejects a wrong password", () => {
    expect(loginAccount(DEMO_EMAIL, DEMO_PASSWORD)?.name).toBeTruthy();
    expect(loginAccount(DEMO_EMAIL, "wrong-pass")).toBeNull();
  });

  it("registers a new account once", () => {
    const created = registerAccount("Марк", "mark@example.com", "Inkline-48");
    expect(created).toMatchObject({ email: "mark@example.com" });
    expect(registerAccount("Марк", "mark@example.com", "Inkline-48")).toMatchObject({ error: expect.any(String) });
  });

  it("creates a private template visible only to the author and toggles a favorite", () => {
    const author = { name: "Кира", email: DEMO_EMAIL };
    const template = createTemplate({
      title: "Скрытый шаблон",
      technique: "role",
      body: "Текст про {{topic}} для проверки.",
      visibility: "private",
      author,
    });
    expect(visibleTemplates("other@example.com").some((item) => item.id === template.id)).toBe(false);
    expect(visibleTemplates(DEMO_EMAIL).some((item) => item.id === template.id)).toBe(true);
    const starred = toggleFavorite(template.id, DEMO_EMAIL);
    expect(starred?.favoriteOf).toContain(DEMO_EMAIL);
  });
});
