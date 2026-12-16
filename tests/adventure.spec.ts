import { test, expect } from "@playwright/test";

test("Turno Zero guides the player from character selection to a real Python mission", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /ENTRA NEL TURNO ZERO/i }).click();

  await expect(page.getByRole("heading", { name: /La squadra/i })).toBeVisible();
  await page.getByRole("button", { name: /La mente brillante/i }).click();
  await page.getByRole("button", { name: /CONFERMA E INIZIA/i }).click();

  await expect(page.getByRole("heading", { name: /CODE QUEST TURNO ZERO/i })).toBeVisible();
  await page.getByRole("button", { name: /ENTRA NEL QUARTIER GENERALE/i }).click();
  await expect(page.getByText(/ADA · COORDINAMENTO MISSIONI/i)).toBeVisible();
  await page.getByRole("button", { name: /ASCOLTA IL BRIEFING/i }).click();
  await page.getByRole("button", { name: /RAGGIUNGI IL SUPERMERCATO/i }).click();

  await expect(page.getByRole("heading", { name: /Supermercato Pixel/i })).toBeVisible();
  await expect(page.getByRole("img", { name: /Ambientazione pixel art del supermercato/i })).toBeVisible();
  await page.getByRole("button", { name: /AVVICINATI AL TERMINALE/i }).click();
  await page.getByRole("button", { name: /HO CAPITO · VERIFICA/i }).click();
  await page.getByRole("button", { name: /Mostra il risultato nell'output/i }).click();
  await page.getByRole("button", { name: /SBLOCCA IL LABORATORIO/i }).click();

  await page.getByRole("button", { name: /APRI IL LABORATORIO PYTHON/i }).click();
  await expect(page.getByRole("heading", { name: /Ora tocca a te/i })).toBeVisible();
  await expect(page.locator("#python-code")).toHaveValue('print("Inventario pronto")');
  await page.getByRole("button", { name: /ESEGUI CODICE/i }).click();
  await expect(page.locator(".output-content")).toContainText("Inventario pronto", { timeout: 120_000 });
  await page.getByRole("button", { name: /Missione/i }).click();

  await expect(page.getByRole("heading", { name: /Terminale riattivato/i })).toBeVisible();
  await expect(page.getByText("turno_zero.log")).toBeVisible();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("codequest.learning-progress.v1") || "{}").xp)).toBe(50);
});
