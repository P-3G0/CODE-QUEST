import type { CandidateName, BenchmarkReport } from "./types";
declare global { interface Window { __sqlBenchmarkRun?: () => Promise<BenchmarkReport[]>; } }
const runButton = document.querySelector<HTMLButtonElement>("#run")!;
const status = document.querySelector<HTMLElement>("#status")!;
const results = document.querySelector<HTMLElement>("#results")!;
function runCandidate(candidate: CandidateName): Promise<BenchmarkReport> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    const startedAt = performance.now();
    worker.onmessage = (event: MessageEvent<BenchmarkReport | { error: string } | { type: "ready" }>) => {
      if ("type" in event.data && event.data.type === "ready") {
        const workerStartupMs = performance.now() - startedAt;
        worker.postMessage({ candidate });
        worker.onmessage = (result: MessageEvent<BenchmarkReport | { error: string }>) => {
          worker.terminate();
          if ("error" in result.data) reject(new Error(`${candidate}: ${result.data.error}`));
          else resolve({ ...result.data, workerStartupMs });
        };
        return;
      }
      worker.terminate();
      reject(new Error("Unexpected SQL benchmark worker response"));
    };
    worker.onerror = event => { worker.terminate(); reject(new Error(event.message || `${candidate} worker failed`)); };
  });
}
async function runComparison(): Promise<BenchmarkReport[]> {
  runButton.disabled = true; status.dataset.status = "running"; status.textContent = "Running PGlite and SQLite WASM in isolated workers…"; results.textContent = "";
  try {
    const reports: BenchmarkReport[] = [];
    for (const candidate of ["pglite", "sqlite-wasm"] as const) reports.push(await runCandidate(candidate));
    results.textContent = JSON.stringify(reports, null, 2); status.dataset.status = "complete"; status.textContent = "Both benchmark runs completed"; return reports;
  } catch (error) {
    status.dataset.status = "failed"; status.textContent = error instanceof Error ? error.message : String(error); throw error;
  } finally { runButton.disabled = false; }
}
window.__sqlBenchmarkRun = runComparison;
runButton.addEventListener("click", () => void runComparison().catch(() => undefined));