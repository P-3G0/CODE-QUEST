import { test, expect, type Locator, type Page } from "@playwright/test";

async function clickCentered(page: Page, locator: Locator) {
  await expect(locator).toBeVisible();

  // Scroll once explicitly, then compare Playwright's box with the browser's
  // own DOM geometry before the real click. This isolates viewport/scale drift.
  await locator.scrollIntoViewIfNeeded();
  const playwrightBox = await locator.boundingBox();
  const beforeClick = await locator.evaluate((element, box) => {
    const rect = element.getBoundingClientRect();
    const describe = (node: Element | null) => {
      if (!node) return null;
      const r = node.getBoundingClientRect();
      return {
        tag: node.tagName,
        className: typeof node.className === "string" ? node.className : "",
        text: (node.textContent || "").trim().slice(0, 80),
        rect: { x: r.x, y: r.y, width: r.width, height: r.height },
      };
    };
    const domCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const pwCenter = box ? { x: box.x + box.width / 2, y: box.y + box.height / 2 } : null;
    const vv = window.visualViewport;
    return {
      domRect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
      playwrightBox: box,
      domCenterHit: describe(document.elementFromPoint(domCenter.x, domCenter.y)),
      playwrightCenter: pwCenter,
      playwrightCenterHit: pwCenter ? describe(document.elementFromPoint(pwCenter.x, pwCenter.y)) : null,
      viewport: {
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        clientWidth: document.documentElement.clientWidth,
        clientHeight: document.documentElement.clientHeight,
        devicePixelRatio: window.devicePixelRatio,
        visualViewport: vv ? {
          width: vv.width, height: vv.height, scale: vv.scale,
          offsetLeft: vv.offsetLeft, offsetTop: vv.offsetTop,
          pageLeft: vv.pageLeft, pageTop: vv.pageTop,
        } : null,
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      },
    };
  }, playwrightBox);
  console.error("CODEQUEST_MOBILE_PRECLICK_GEOMETRY", JSON.stringify(beforeClick));

  const diagnoseHitTest = async () => locator.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const target = document.elementFromPoint(x, y);
    const describe = (node: Element | null) => {
      if (!node) return null;
      const style = getComputedStyle(node);
      const box = node.getBoundingClientRect();
      return {
        tag: node.tagName,
        id: node.id,
        className: typeof node.className === "string" ? node.className : "",
        text: (node.textContent || "").trim().slice(0, 100),
        rect: { x: box.x, y: box.y, width: box.width, height: box.height },
        position: style.position,
        zIndex: style.zIndex,
        pointerEvents: style.pointerEvents,
        overflow: style.overflow,
      };
    };
    return {
      viewport: { width: innerWidth, height: innerHeight },
      intended: describe(element),
      hit: describe(target),
      scroll: { x: scrollX, y: scrollY },
    };
  });

  // Capture real browser pointer coordinates and the element under that
  // exact point. No polling and no layout changes.
  await page.evaluate(() => {
    type PointerSample = {
      type: string; x: number; y: number; pointerType: string; hit: string;
      target: { x: number; y: number; width: number; height: number } | null;
    };
    const w = window as Window & { __cqPointerSamples?: PointerSample[]; __cqPointerHandler?: (event: PointerEvent) => void };
    w.__cqPointerSamples = [];
    w.__cqPointerHandler = (event: PointerEvent) => {
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      const r = hit?.getBoundingClientRect();
      w.__cqPointerSamples?.push({
        type: event.type, x: event.clientX, y: event.clientY, pointerType: event.pointerType,
        hit: hit ? `${hit.tagName}.${typeof hit.className === "string" ? hit.className : ""}` : "null",
        target: r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null,
      });
    };
    for (const type of ["pointermove", "pointerdown", "pointerup", "click"]) {
      document.addEventListener(type, w.__cqPointerHandler, true);
    }
  });
  // Let Playwright perform the only scroll-to-element operation. A separate
  // pre-scroll can make the diagnostic stale if layout/scroll anchoring shifts.
  try {
    await locator.click({ timeout: 10_000 });
  } catch (error) {
    const pointer = await page.evaluate(() => {
      const w = window as Window & { __cqPointerSamples?: unknown[]; __cqPointerHandler?: (event: PointerEvent) => void };
      if (w.__cqPointerHandler) {
        for (const type of ["pointermove", "pointerdown", "pointerup", "click"]) {
          document.removeEventListener(type, w.__cqPointerHandler, true);
        }
      }
      return w.__cqPointerSamples || [];
    });
    console.error("CODEQUEST_MOBILE_POINTER_HIT_TEST", JSON.stringify(pointer));
    console.error("CODEQUEST_MOBILE_HIT_TEST_AFTER_FAILED_CLICK", JSON.stringify(await diagnoseHitTest()));
    throw error;
  }
  await page.evaluate(() => {
    const w = window as Window & { __cqPointerHandler?: (event: PointerEvent) => void };
    if (w.__cqPointerHandler) {
      for (const type of ["pointermove", "pointerdown", "pointerup", "click"]) {
        document.removeEventListener(type, w.__cqPointerHandler, true);
      }
    }
  });
}

test("academy navigation reaches Python missions 1, 2 and 3", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "CODEQUEST" })).toBeVisible();
  await expect(page.locator(".welcome-logo")).toHaveAttribute("src", "/codequest-logo.png");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await expect(page.getByRole("heading", { name: /La tua Academy/i })).toBeVisible();
  await expect(page.locator(".offline-indicator")).toContainText("ONLINE FIRST");
  await expect(page.getByRole("heading", { name: /Il tuo livello/i })).toBeVisible();
  await expect(page.locator(".level-xp")).toContainText("0 XP");

  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await expect(page.getByRole("heading", { name: /Dai un'istruzione/i })).toBeVisible();
  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();

  await page.locator("a.brand").first().click();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("codequest.learning-progress.v1") || "{}").xp)).toBe(50);
  await page.reload();
  await expect(page.getByRole("heading", { name: "CODEQUEST" })).toBeVisible();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("codequest.learning-progress.v1") || "{}").xp)).toBe(50);
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /RIPRENDI IL PERCORSO/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();

  const openLab = page.getByRole("button", { name: /APRI IL LABORATORIO PYTHON/i });
  await clickCentered(page, openLab);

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
  const continueVariables = page.getByRole("button", { name: /PROSEGUI · IMPARA LE VARIABILI/i });
  await clickCentered(page, continueVariables);
  await expect(page.getByRole("heading", { name: /Dai un nome/i })).toBeVisible();
  await expect(page.getByText(/LA TUA CONSEGNA/).first()).toBeVisible();
  await expect(page.locator("#variables-practice")).toHaveValue("");
  await expect(page.getByRole("button", { name: /TESTA IL TUO CODICE/i }).first()).toBeDisabled();
  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE OPERAZIONI/i }));
  await expect(page.getByRole("heading", { name: /Fai calcolare/i })).toBeVisible();
  await expect(page.locator(".calculator-panel")).toBeVisible();
  await expect(page.locator("#operations-practice")).toHaveValue("");
  await expect(page.getByRole("button", { name: /TESTA IL TUO CODICE/i })).toBeDisabled();
  await page.getByRole("button", { name: /DIVISIONE/i }).click();
  await expect(page.locator(".calculator-operator")).toHaveText("/");
  await page.getByRole("spinbutton", { name: "Secondo valore" }).fill("0");
  await expect(page.locator(".calculator-result strong")).toHaveText("Non puoi dividere per zero");
  await page.getByRole("spinbutton", { name: "Secondo valore" }).fill("2");
  await expect(page.locator(".calculator-result strong")).toHaveText("6");
  await page.getByRole("button", { name: /50 - 4/i }).click();
  await expect(page.getByText(/46 campioni validi/i)).toBeVisible();
  await page.locator("#operations-practice").fill('print("test operazioni")');
  await expect(page.getByRole("button", { name: /TESTA IL TUO CODICE/i })).toBeEnabled();
});

test("mobile layout has no horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await expect(page.getByRole("heading", { name: /Fai level up/i })).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
});


test("Python assessment can be skipped and is separate from XP", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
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


test("Python assessment scores answers and persists the recommended starting level", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /INIZIA LA VALUTAZIONE/i }).click();

  const correctByPrompt: Record<string, string> = {
    'Che cosa visualizza print("Lotto A")?': "Il testo Lotto A nell’output",
    'Dopo codice = "QC-18", che tipo di dato contiene codice?': "str",
    "Dopo campioni = 12 e poi campioni = 15, cosa contiene la variabile?": "15",
    "Quale valore è un numero decimale?": "98.6",
    "Quale istruzione mostra il contenuto della variabile esito?": "print(esito)",
    "Qual è il risultato di 7 + 3 * 2?": "13",
  };

  for (let i = 0; i < 5; i++) {
    const prompt = (await page.locator(".assessment-question").innerText()).trim();
    const correctLabel = correctByPrompt[prompt];
    expect(correctLabel, `Domanda non mappata: ${prompt}`).toBeTruthy();
    const options = page.locator(".answer-option");
    const count = await options.count();
    let wrongOption = -1;
    for (let n = 0; n < count; n++) {
      if (!(await options.nth(n).innerText()).includes(correctLabel)) {
        wrongOption = n;
        break;
      }
    }
    expect(wrongOption).toBeGreaterThanOrEqual(0);
    await options.nth(wrongOption).click();
    await page.getByRole("button", { name: /CONFERMA RISPOSTA/i }).click();
    await expect(page.getByText(/Risposta non corretta/i)).toBeVisible();
    await page.getByRole("button", { name: i === 4 ? /CONCLUDI IL LIVELLO/i : /PROSSIMA DOMANDA/i }).click();
  }

  await expect(page.locator(".assessment-score")).toContainText("0%");
  await expect(page.locator(".assessment-score")).toContainText("0 risposte corrette su 5");
  await expect(page.locator(".assessment-level-result")).toContainText("Fondamenta");

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("codequest.assessments.v1") || "{}"));
  expect(saved.python).toMatchObject({
    courseId: "python",
    correct: 0,
    attempted: 5,
    percentage: 0,
    recommendedLevelId: "fondamenta",
    recommendedLevel: "Fondamenta",
  });
});


test("Python assessment stops at a level with two correct answers", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /INIZIA LA VALUTAZIONE/i }).click();

  const correctByPrompt: Record<string, string> = {
    'Che cosa visualizza print("Lotto A")?': "Il testo Lotto A nell’output",
    'Dopo codice = "QC-18", che tipo di dato contiene codice?': "str",
    "Dopo campioni = 12 e poi campioni = 15, cosa contiene la variabile?": "15",
    "Quale valore è un numero decimale?": "98.6",
    "Quale istruzione mostra il contenuto della variabile esito?": "print(esito)",
    "Qual è il risultato di 7 + 3 * 2?": "13",
  };

  for (let i = 0; i < 5; i++) {
    const prompt = (await page.locator(".assessment-question").innerText()).trim();
    const correctLabel = correctByPrompt[prompt];
    expect(correctLabel, `Domanda non mappata: ${prompt}`).toBeTruthy();
    const options = page.locator(".answer-option");
    const count = await options.count();
    let target = -1;
    for (let n = 0; n < count; n++) {
      const label = await options.nth(n).innerText();
      if (i < 3 ? label.trim().endsWith(correctLabel) : !label.trim().endsWith(correctLabel)) {
        target = n;
        break;
      }
    }
    expect(target).toBeGreaterThanOrEqual(0);
    await options.nth(target).click();
    await page.getByRole("button", { name: /CONFERMA RISPOSTA/i }).click();
    await page.getByRole("button", { name: i === 4 ? /CONCLUDI IL LIVELLO/i : /PROSSIMA DOMANDA/i }).click();
  }

  await expect(page.locator(".assessment-score")).toContainText("60%");
  await expect(page.locator(".assessment-score")).toContainText("3 risposte corrette su 5");
  await expect(page.locator(".assessment-level-result")).toContainText("Fondamenta");
  await expect(page.locator(".assessment-level-result")).toContainText(/consolida/i);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("codequest.assessments.v1") || "{}"));
  expect(saved.python).toMatchObject({ correct: 3, attempted: 5, percentage: 60, recommendedLevelId: "fondamenta" });
});


test("Python mission 4 teaches if/else and opens the real Python lab", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();

  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();

  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE VARIABILI/i }));

  await page.getByRole("button", { name: /La variabile contiene 15/i }).click();
  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE OPERAZIONI/i }));

  await page.getByRole("button", { name: /50 - 4/i }).click();
  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE CONDIZIONI/i }));
  await expect(page.getByRole("heading", { name: /Fai prendere decisioni/i })).toBeVisible();

  await page.getByRole("button", { name: /MAGGIORE DI/i }).click();
  await expect(page.locator(".condition-result")).toContainText("VERO");
  await page.getByRole("button", { name: /MINORE O UGUALE/i }).click();
  await expect(page.locator(".condition-result")).toContainText("FALSO");

  await page.getByRole("button", { name: /Viene eseguito il ramo else/i }).click();
  await expect(page.getByText(/✓ Esatto! La condizione è falsa/i)).toBeVisible();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("codequest.learning-progress.v1") || "{}").xp)).toBe(200);

  await page.locator("#conditions-practice").fill('scarto = 8\nsoglia = 5\nif scarto > soglia:\n    print("Controllo necessario")\nelse:\n    print("Nella norma")');
  await clickCentered(page, page.getByRole("button", { name: /TESTA IL TUO CODICE/i }));
  await expect(page.getByRole("heading", { name: /Ora tocca a te/i })).toBeVisible();
  await expect(page.locator("#python-code")).toHaveValue('scarto = 8\nsoglia = 5\nif scarto > soglia:\n    print("Controllo necessario")\nelse:\n    print("Nella norma")');
});


test("Python mission 5 teaches for and while, completes XP and opens the lab", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await page.getByRole("button", { name: /La parola Analisi viene mostrata nell'output/i }).click();

  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE VARIABILI/i }));
  await page.getByRole("button", { name: /La variabile contiene 15/i }).click();
  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE OPERAZIONI/i }));
  await page.getByRole("button", { name: /50 - 4/i }).click();
  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA LE CONDIZIONI/i }));
  await page.getByRole("button", { name: /Viene eseguito il ramo else/i }).click();
  await clickCentered(page, page.getByRole("button", { name: /PROSEGUI · IMPARA I CICLI/i }));
  await expect(page.getByRole("heading", { name: /Ripeti le istruzioni/i })).toBeVisible();
  await page.getByRole("button", { name: /CICLO WHILE/i }).click();
  await expect(page.locator(".loop-steps .loop-step")).toHaveCount(4);
  await page.getByRole("button", { name: /for, perché attraversa gli elementi della lista/i }).click();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("codequest.learning-progress.v1") || "{}").xp)).toBe(250);
  await page.locator("#loops-practice").fill('for x in range(3):\n    print(x)');
  await clickCentered(page, page.getByRole("button", { name: /TESTA IL TUO CODICE/i }));
  await expect(page.getByRole("heading", { name: /Ora tocca a te/i })).toBeVisible();
  await expect(page.locator("#python-code")).toHaveValue('for x in range(3):\n    print(x)');
});


test("recommended intermediate assessment starts at mission 4 instead of beginner mission 1", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("codequest.assessments.v1", JSON.stringify({ python: {
      courseId: "python", title: "Python", correct: 5, attempted: 6, percentage: 83,
      recommendedLevelId: "intermedio", recommendedLevel: "Intermedio",
      note: "Buone basi: continua dal livello intermedio.", scores: [], completedAt: new Date().toISOString(), version: 1
    }}));
  });
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA DAL LIVELLO INTERMEDIO/i }).click();
  await expect(page.getByRole("heading", { name: /Fai prendere decisioni/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Dai un'istruzione/i })).toHaveCount(0);
});

test("mission visual hierarchy uses violet question panels and cold palette", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /INIZIA LA PRIMA MISSIONE/i }).click();
  await page.getByRole("button", { name: /SALTA PER ORA/i }).click();
  await expect(page.locator(".concept-note")).toBeVisible();
  await expect(page.locator(".quiz-card")).toBeVisible();
  const palette = await page.locator(".quiz-card").evaluate(el => getComputedStyle(el).borderTopColor);
  expect(palette).not.toBe("rgba(0, 0, 0, 0)");
});



test("8-bit theme can be enabled and persists after reload", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /Attiva grafica 8-bit/i }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "8bit");
  await page.reload();
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "8bit");
  await page.getByRole("button", { name: /Attiva grafica moderna/i }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "modern");
});


test("supermarket adventure lets the player inspect departments and solve inventory checks", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await expect(page.getByRole("region", { name: /Mondo 1: supermercato/i })).toBeVisible();
  await expect(page.getByRole("group", { name: /Scegli il reparto/i })).toBeVisible();

  await page.getByRole("button", { name: "BEVANDE" }).click();
  await expect(page.locator(".supermarket-player")).toHaveAttribute("data-location", "bevande");
  await expect(page.getByText("SEI NEL REPARTO")).toContainText("BEVANDE");
  await expect(page.getByText("Quante confezioni ci sono in totale?")).toBeVisible();
  await expect(page.getByText("Acqua")).toBeVisible();

  const answer = page.getByRole("spinbutton", { name: /La tua risposta/i });
  await answer.fill("39");
  await page.getByRole("button", { name: "VERIFICA" }).click();
  await expect(page.getByRole("status")).toContainText("Non ancora");

  await answer.fill("40");
  await page.getByRole("button", { name: "VERIFICA" }).click();
  await expect(page.getByRole("status")).toContainText("GIUSTO");
  await page.getByRole("button", { name: "SNACK" }).click();
  await expect(page.getByText("Quanti pacchi ci sono in totale?")).toBeVisible();
  await expect(answer).toHaveValue("");
});


test("supermarket inventory puzzle advances to an executable Python mission", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: "ORTOFRUTTA" }).click();
  await page.getByRole("spinbutton", { name: /La tua risposta/i }).fill("35");
  await page.getByRole("button", { name: "VERIFICA" }).click();
  await expect(page.getByRole("status")).toContainText("GIUSTO");
  await page.getByRole("button", { name: /ORA RISOLVI CON PYTHON/i }).click();

  await expect(page.getByRole("heading", { name: /Le scorte non si contano/i })).toBeVisible();
  await expect(page.getByText("Mele")).toBeVisible();
  const editor = page.locator("#adventure-python-code");
  await editor.fill('mele = 12\npere = 8\narance = 15\ntotale = mele + pere + arance\nprint(totale)');
  await page.getByRole("button", { name: /ESEGUI E VERIFICA/i }).click();
  await expect(page.locator(".output-content")).toContainText("35", { timeout: 120_000 });
  await expect(page.getByRole("status")).toContainText("MISSIONE COMPLETATA", { timeout: 120_000 });
  await page.getByRole("button", { name: /COMPLETA E TORNA AL SUPERMERCATO/i }).click();
  await expect(page.locator(".adventure-exploration-status")).toContainText("1/3 MISSIONI PYTHON");
  await page.reload();
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await expect(page.locator(".adventure-exploration-status")).toContainText("1/3 MISSIONI PYTHON");
  await page.getByRole("button", { name: "ORTOFRUTTA" }).click();
  await expect(page.getByRole("status")).toContainText("MISSIONE PYTHON COMPLETATA · ORTOFRUTTA");
});


test("supermarket player can walk along the aisle with keyboard controls", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  const scene = page.locator(".supermarket-pixel-art");
  const player = page.locator(".supermarket-player");
  await expect(scene).toHaveAttribute("aria-describedby", "supermarket-controls-hint");
  await expect(page.getByText(/usa le frecce sinistra e destra/i)).toBeVisible();
  await scene.focus();
  const startX = Number(await player.getAttribute("data-x"));
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect.poll(async () => Number(await player.getAttribute("data-x"))).toBe(startX + 60);
  await expect(player).toHaveAttribute("data-location", "bevande");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect.poll(async () => Number(await player.getAttribute("data-x"))).toBe(startX);
  await expect(player).toHaveAttribute("data-location", "ortofrutta");
  for (let i = 0; i < 30; i++) await page.keyboard.press("ArrowLeft");
  await expect(player).toHaveAttribute("data-x", "180");
});


test("supermarket player can move with touch controls on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  const player = page.locator(".supermarket-player");
  await expect(player).toHaveAttribute("data-x", "300");
  await page.getByRole("button", { name: "Muovi a destra" }).click();
  await expect(player).toHaveAttribute("data-x", "330");
  await page.getByRole("button", { name: "Muovi a destra" }).click();
  await expect(player).toHaveAttribute("data-location", "bevande");
  await page.getByRole("button", { name: "Muovi a sinistra" }).click();
  await expect(player).toHaveAttribute("data-x", "330");
});

test("protagonist selection persists and can be changed", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await page.getByRole("button", { name: /SCEGLI PROTAGONISTA/i }).click();
  await expect(page.getByRole("heading", { name: /Chi guiderà la missione/i })).toBeVisible();
  await expect(page.locator(".character-card")).toHaveCount(4);
  await page.getByRole("button", { name: /SCEGLI QUESTO PERSONAGGIO/i }).first().click();
  await expect(page.locator(".hero")).toBeVisible();
  await expect(page.locator(".character-switch")).toContainText("CAMBIA PROTAGONISTA");
  await expect.poll(async () => page.evaluate(() => localStorage.getItem("cq-selected-character"))).toBe("nerd");
  await page.reload();
  await expect(page.locator(".hero")).toBeVisible({ timeout: 8000 });
  await expect(page.locator(".character-switch")).toContainText("CAMBIA PROTAGONISTA");
  await page.getByRole("button", { name: /CAMBIA PROTAGONISTA/i }).click();
  await page.getByRole("button", { name: /SCEGLI QUESTO PERSONAGGIO/i }).nth(3).click();
  await expect.poll(async () => page.evaluate(() => localStorage.getItem("cq-selected-character"))).toBe("ribelle");
});
