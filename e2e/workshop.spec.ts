import { expect, test } from "@playwright/test";

test("navigation, validation, template and highlighted backticks", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Сначала приём, потом шаблон" })).toBeVisible();
  await page.getByRole("navigation", { name: "Разделы" }).getByRole("link", { name: "Приёмы" }).click();
  await expect(page.getByRole("heading", { name: "Приёмы" })).toBeVisible();

  await page.goto("/enter");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page.getByRole("alert").first()).toBeVisible();

  await page.getByLabel("Почта", { exact: true }).fill("reader@quillboard.dev");
  await page.locator("#login-password").fill("Inkline-48");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL(/\/desk/);

  await page.getByLabel("Название шаблона").fill("Конспект занятия");
  await page.locator("#prompt-body").fill("## План\nСобери конспект про {{topic}}.\nФрагмент `пример` и стрелка → итог.\n");
  await page.getByRole("button", { name: "Сохранить шаблон" }).click();
  await expect(page.getByRole("heading", { name: "Конспект занятия" })).toBeVisible();
  await expect(page.locator(".tok-code")).toContainText("`пример`");
  await expect(page.locator(".tok-variable")).toContainText("{{topic}}");

  await page.getByRole("button", { name: "Копировать текст" }).click();
  await expect(page.getByRole("status")).toHaveText("Текст скопирован в буфер");
});
