import { test, expect } from "@playwright/test";

test("academy navigation reaches Python missions 1, 2 and 3", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /La tua Academy/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Il tuo livello/i })).toBeVisible();
  await expect(page.locator(".level-xp")).toContainText("0 XP");

  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await expect(page.getByRole("heading", { name: /Dai un'istruzione/i })).toBeVisible();
  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();
  await page.getByRole("button", { name: /CONCLUDI LA MISSIONE/i }).click();
  await page.locator("a.brand").first().click();
  await expect(page.locator(".level-xp")).toContainText("50 XP");
  await page.reload();
  await expect(page.locator(".level-xp")).toContainText("50 XP");
  await page.getByRole("button", { name: /RIPRENDI IL PERCORSO/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();
  await page.getByRole("button", { name: /CONCLUDI LA MISSIONE/i }).click();
  await page.getByRole("button", { name: /APRI IL LABORATORIO PYTHON/i }).click();

  await expect(page.getByRole("heading", { name: /Ora tocca a te/i })).toBeVisible();
  const editor = page.locator("#python-code");
  await expect(page.getByText(/esempio da studiare · non eseguibile/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /ESEGUI CODICE/i })).toBeDisabled();
  await expect(editor).toHaveValue("");
  await editor.fill('print("CODE-QUEST Python OK")');
  await page.getByRole("button", { name: /ESEGUI CODICE/i }).click();
  await expect(page.locator(".output-content")).toContainText("CODE-QUEST Python OK", { timeout: 120_000 });
  await expect(page.locator(".runtime-state")).toContainText("Python pronto");

  await page.locator("button.back-button").click();
  await page.getByRole("button", { name: /PROSEGUI · IMPARA LE VARIABILI/i }).click();
  await expect(page.getByRole("heading", { name: /Dai un nome/i })).toBeVisible();
  await expect(page.locator("#variables-practice")).toHaveValue("");
  await expect(page.getByRole("button", { name: /ESEGUI NEL LABORATORIO PYTHON/i }).first()).toBeDisabled();
  await page.getByRole("button", { name: /PROSEGUI · IMPARA LE OPERAZIONI/i }).click();
  await expect(page.getByRole("heading", { name: /Fai calcolare/i })).toBeVisible();
  await expect(page.locator(".calculator-panel")).toBeVisible();
  await expect(page.locator("#operations-practice")).toHaveValue("");
  await expect(page.getByRole("button", { name: /ESEGUI NEL LABORATORIO PYTHON/i })).toBeDisabled();
  await page.getByRole("button", { name: /DIVISIONE/i }).click();
  await expect(page.locator(".calculator-operator")).toHaveText("/");
});

test("mobile layout has no horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Fai level up/i })).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
});


test("Python assessment can be skipped and is separate from XP", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await expect(page.getByRole("heading", { name: /Da dove partiamo/i })).toBeVisible();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await expect(page.getByRole("heading", { name: /Dai un'istruzione/i })).toBeVisible();
  await page.locator("a.brand").first().click();
  await page.getByRole("button", { name: /VALUTA IL MIO LIVELLO/i }).click();
  await page.getByRole("button", { name: /INIZIA LA VALUTAZIONE/i }).click();
  await expect(page.getByText(/LIVELLO 1 DI 3/i)).toBeVisible();
  await expect(page.locator(".assessment-track")).toBeVisible();
  const learningProgress = await page.evaluate(() => JSON.parse(localStorage.getItem("codequest.learning-progress.v1") || '{"xp":0}'));
  expect(learningProgress.xp).toBe(0);
});
