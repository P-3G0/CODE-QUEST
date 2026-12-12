import { test, expect } from "@playwright/test";

test("mobile lesson header stays within the viewport without horizontal overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "Mobile-only overflow diagnosis");

  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await expect(page.getByRole("heading", { name: /Dai un'istruzione/i })).toBeVisible();

  const report = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const elements = [...document.querySelectorAll<HTMLElement>("body *")].map((el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        className: typeof el.className === "string" ? el.className.slice(0, 100) : "",
        text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 70),
        x: Math.round(r.x * 100) / 100,
        right: Math.round(r.right * 100) / 100,
        width: Math.round(r.width * 100) / 100,
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
        minWidth: s.minWidth,
        widthStyle: s.width,
        whiteSpace: s.whiteSpace,
        overflowX: s.overflowX,
        position: s.position,
        transform: s.transform,
      };
    });
    return {
      innerWidth,
      clientWidth: vw,
      documentScrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      offenders: elements.filter((e) => e.right > vw + 1 || e.x < -1 || e.scrollWidth > e.clientWidth + 1)
        .sort((a, b) => (b.right - vw) - (a.right - vw))
        .slice(0, 60),
    };
  });
  console.error("CODEQUEST_LESSON_OVERFLOW_REPORT", JSON.stringify(report));
  expect(report.documentScrollWidth, "lesson must not widen the mobile layout viewport").toBeLessThanOrEqual(report.clientWidth);
  const header = await page.locator(".lesson-screen .topbar").evaluate((el) => {
    const viewportWidth = document.documentElement.clientWidth;
    return [...el.children].map((child) => {
      const rect = child.getBoundingClientRect();
      return { text: (child.textContent || "").trim(), left: rect.left, right: rect.right, viewportWidth };
    });
  });
  for (const item of header) {
    expect(item.left, `header item starts inside viewport: ${item.text}`).toBeGreaterThanOrEqual(0);
    expect(item.right, `header item ends inside viewport: ${item.text}`).toBeLessThanOrEqual(item.viewportWidth);
  }
});
