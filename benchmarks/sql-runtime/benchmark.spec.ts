import { expect, test } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import type { BenchmarkReport } from "./src/types";

test("compares PGlite and SQLite WASM in isolated browser workers", async ({ page }, testInfo) => {
  // WASM engines are intentionally measured one at a time; cold initialization can exceed the default 30s.
  test.setTimeout(180_000);
  page.on("console", message => console.log("SQL_BENCHMARK_BROWSER_CONSOLE", message.type(), message.text()));
  page.on("requestfailed", request => console.log("SQL_BENCHMARK_REQUEST_FAILED", request.url(), request.failure()?.errorText));
  page.on("pageerror", error => console.log("SQL_BENCHMARK_PAGE_ERROR", error.stack ?? error.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Run comparison" }).click();
  await expect(page.locator("#status")).toHaveAttribute("data-status", "complete", { timeout: 150_000 });
  const reports = JSON.parse(await page.locator("#results").textContent() || "[]") as BenchmarkReport[];
  expect(reports.map(r => r.candidate)).toEqual(["pglite", "sqlite-wasm"]);
  for (const report of reports) {
    expect(report.version).toBeTruthy();
    expect(report.workerStartupMs).toBeGreaterThan(0);
    expect(report.databaseInitMs).toBeGreaterThan(0);
    expect(report.datasets).toHaveLength(2);
    for (const dataset of report.datasets) {
      expect(dataset.checks).toMatchObject({
        "select-where-order": true, "group-by-having": true, "inner-join": true, "left-join": true,
        "count-distinct": true, "case-coalesce-null": true, "parameterized-query": true, "deterministic-reset": true,
      });
      expect(dataset.seedMs).toBeGreaterThanOrEqual(0);
      expect(dataset.firstQueryMs).toBeGreaterThanOrEqual(0);
      expect(dataset.repeatedQueryMedianMs).toBeGreaterThanOrEqual(0);
      expect(dataset.resetMs).toBeGreaterThanOrEqual(0);
    }
  }
  await mkdir("test-results", { recursive: true });
  await writeFile(`test-results/sql-runtime-${testInfo.project.name}.json`, JSON.stringify(reports, null, 2));
  console.log("SQL_RUNTIME_BENCHMARK", JSON.stringify(reports));
});