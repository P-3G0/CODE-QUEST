export type CandidateName = "pglite" | "sqlite-wasm";

export type BenchmarkReport = {
  candidate: CandidateName;
  version: string;
  workerStartupMs: number;
  databaseInitMs: number;
  datasets: Array<{
    size: "small" | "medium";
    rowCounts: { machines: number; production: number; interventions: number; qualityChecks: number };
    seedMs: number;
    firstQueryMs: number;
    repeatedQueryMedianMs: number;
    resetMs: number;
    checks: Record<string, boolean>;
  }>;
};