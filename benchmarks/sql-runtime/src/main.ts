import type { CandidateName, BenchmarkReport } from "./types";

type WorkerMessage =
  | { type: "ready"; moduleMs: number }
  | { type: "stage"; candidate: CandidateName; stage: string }
  | { error: string }
  | BenchmarkReport;

declare global {
  interface Window {
    __sqlBenchmarkRun?: () => Promise<BenchmarkReport[]>;
  }
}

const runButton = document.querySelector<HTMLButtonElement>("#run")!;
const status = document.querySelector<HTMLElement>("#status")!;
const results = document.querySelector<HTMLElement>("#results")!;

const WORKER_START_TIMEOUT_MS = 20_000;
const CANDIDATE_TIMEOUT_MS = 65_000;

function runCandidate(candidate: CandidateName): Promise<BenchmarkReport> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    const startedAt = performance.now();
    let settled = false;
    let timer: ReturnType<typeof setTimeout>;

    const finish = (callback: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      callback();
    };

    timer = setTimeout(() => {
      finish(() => reject(new Error(
        `${candidate}: worker did not become ready within ${WORKER_START_TIMEOUT_MS}ms`,
      )));
    }, WORKER_START_TIMEOUT_MS);

    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const message = event.data;

      if ("type" in message && message.type === "ready") {
        clearTimeout(timer);
        status.textContent = `${candidate}: worker ready; initializing engine…`;
        console.info("SQL_BENCHMARK_STAGE", { candidate, stage: "worker-ready", elapsedMs: Math.round(performance.now() - startedAt) });
        timer = setTimeout(() => {
          finish(() => reject(new Error(
            `${candidate}: benchmark exceeded ${CANDIDATE_TIMEOUT_MS}ms after worker startup; last stage is shown above`,
          )));
        }, CANDIDATE_TIMEOUT_MS);
        worker.postMessage({ candidate });
        return;
      }

      if ("type" in message && message.type === "stage") {
        status.textContent = `${candidate}: ${message.stage}`;
        console.info("SQL_BENCHMARK_STAGE", { candidate, stage: message.stage, elapsedMs: Math.round(performance.now() - startedAt) });
        return;
      }

      if ("error" in message) {
        finish(() => reject(new Error(message.error)));
        return;
      }

      finish(() => resolve({
        ...message,
        workerStartupMs: performance.now() - startedAt,
      }));
    };

    worker.onerror = event => {
      finish(() => reject(new Error(event.message || `${candidate} worker failed to load`)));
    };
    worker.onmessageerror = () => {
      finish(() => reject(new Error(`${candidate}: worker returned an unreadable message`)));
    };
  });
}

async function runComparison(): Promise<BenchmarkReport[]> {
  runButton.disabled = true;
  status.dataset.status = "running";
  status.textContent = "Starting isolated SQL engine comparison…";
  results.textContent = "";

  try {
    const reports: BenchmarkReport[] = [];
    for (const candidate of ["pglite", "sqlite-wasm"] as const) {
      status.textContent = `${candidate}: starting worker…`;
      reports.push(await runCandidate(candidate));
    }
    results.textContent = JSON.stringify(reports, null, 2);
    status.dataset.status = "complete";
    status.textContent = "Both benchmark runs completed";
    return reports;
  } catch (error) {
    status.dataset.status = "failed";
    status.textContent = error instanceof Error ? error.message : String(error);
    throw error;
  } finally {
    runButton.disabled = false;
  }
}

window.__sqlBenchmarkRun = runComparison;
runButton.addEventListener("click", () => void runComparison().catch(() => undefined));
