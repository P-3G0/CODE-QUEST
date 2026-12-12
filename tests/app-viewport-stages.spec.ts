import { test, expect } from "@playwright/test";

test("diagnostic: capture mobile viewport geometry through the real lesson flow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "Mobile-only viewport diagnosis");

  const snapshot = async (stage: string) => {
    const data = await page.evaluate(() => {
      const describe = (selector: string) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          width: style.width,
          minWidth: style.minWidth,
          maxWidth: style.maxWidth,
          transform: style.transform,
          zoom: style.zoom,
          position: style.position,
          overflow: style.overflow,
        };
      };
      const vv = window.visualViewport;
      return {
        viewport: {
          innerWidth, innerHeight,
          outerWidth, outerHeight,
          clientWidth: document.documentElement.clientWidth,
          clientHeight: document.documentElement.clientHeight,
          scrollWidth: document.documentElement.scrollWidth,
          scrollHeight: document.documentElement.scrollHeight,
          dpr: devicePixelRatio,
          screen: { width: screen.width, height: screen.height },
          visual: vv ? {
            width: vv.width, height: vv.height, scale: vv.scale,
            offsetLeft: vv.offsetLeft, offsetTop: vv.offsetTop,
            pageLeft: vv.pageLeft, pageTop: vv.pageTop,
          } : null,
          scroll: { x: scrollX, y: scrollY },
        },
        metaViewport: document.querySelector('meta[name="viewport"]')?.getAttribute("content") ?? null,
        html: describe("html"),
        body: describe("body"),
        root: describe("#root"),
        appShell: describe(".app-shell"),
        lessonScreen: describe(".lesson-screen"),
        lessonWrap: describe(".lesson-wrap"),
        quiz: describe(".quiz-card"),
        completion: describe(".lesson-next-step"),
        userAgent: navigator.userAgent,
      };
    });
    console.error("CODEQUEST_VIEWPORT_STAGE", JSON.stringify({ stage, ...data }));
  };

  await page.goto("/");
  await snapshot("after-goto");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await snapshot("home-visible");

  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await expect(page.getByRole("heading", { name: /Dai un'istruzione/i })).toBeVisible();
  await snapshot("lesson-before-answer");

  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();
  const next = page.getByRole("button", { name: /APRI IL LABORATORIO PYTHON/i });
  await expect(next).toBeVisible();
  await snapshot("lesson-after-answer-before-scroll");

  await next.scrollIntoViewIfNeeded();
  await snapshot("lesson-after-scroll-into-view");
});
