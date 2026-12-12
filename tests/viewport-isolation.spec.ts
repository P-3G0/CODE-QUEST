import { test, expect } from "@playwright/test";

test("isolated mobile viewport geometry matches Playwright coordinates", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "Diagnostic is specific to the Pixel 7 emulation.");

  await page.setContent(`<!doctype html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    body { font: 16px sans-serif; }
    .spacer { height: 820px; background: #eee; }
    button { display: block; width: calc(100% - 32px); height: 48px; margin: 0 16px; }
    .tail { height: 600px; }
  </style>
</head>
<body>
  <div class="spacer">Minimal page — no app code or app styles</div>
  <button type="button">ISOLATED VIEWPORT TEST</button>
  <div class="tail"></div>
</body>
</html>`);

  const button = page.getByRole("button", { name: "ISOLATED VIEWPORT TEST" });
  await expect(button).toBeVisible();
  await button.scrollIntoViewIfNeeded();

  const geometry = await button.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const vv = window.visualViewport;
    const pwCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const hit = document.elementFromPoint(pwCenter.x, pwCenter.y);
    return {
      rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
      inner: { width: innerWidth, height: innerHeight },
      client: { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
      dpr: devicePixelRatio,
      visualViewport: vv ? {
        width: vv.width, height: vv.height, scale: vv.scale,
        offsetLeft: vv.offsetLeft, offsetTop: vv.offsetTop,
        pageLeft: vv.pageLeft, pageTop: vv.pageTop,
      } : null,
      scroll: { x: scrollX, y: scrollY },
      centerHit: hit ? { tag: hit.tagName, text: (hit.textContent || "").trim() } : null,
    };
  });
  console.log("CODEQUEST_ISOLATED_VIEWPORT_GEOMETRY", JSON.stringify(geometry));
  await button.click({ timeout: 5000 });
  await expect(button).toBeVisible();
});
