import { hasErrors, validateLogin, validateRegistration, validateTemplate } from "./validate";
import { describe, expect, it } from "vitest";

describe("validation", () => {
  it("rejects an empty login", () => {
    const errors = validateLogin({ email: "not-an-email", password: "" });
    expect(hasErrors(errors)).toBe(true);
    expect(errors.email).toBeTruthy();
    expect(errors.password).toBeTruthy();
  });

  it("accepts a complete registration", () => {
    const errors = validateRegistration({
      name: "Кира",
      email: "kira@example.com",
      password: "Inkline-48",
      confirm: "Inkline-48",
    });
    expect(hasErrors(errors)).toBe(false);
  });

  it("requires a template variable", () => {
    const errors = validateTemplate({
      title: "Коротко",
      technique: "role",
      body: "Текст без переменной достаточной длины",
    });
    expect(errors.body).toMatch(/переменн/);
  });

  it("accepts a template with a variable", () => {
    const errors = validateTemplate({
      title: "Карточка",
      technique: "schema",
      body: "Собери карточку про {{topic}} в двух предложениях.",
    });
    expect(hasErrors(errors)).toBe(false);
  });
});
