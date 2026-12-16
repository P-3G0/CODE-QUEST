import type { BenchmarkReport, CandidateName } from "./types";

type Machine = { id: number; name: string; area: string };
type Production = { id: number; machineId: number; product: string; quantity: number; scrap: number; status: string };
type Intervention = { id: number; machineId: number; duration: number; kind: string };
type QualityCheck = { id: number; productionId: number; passed: number; note: string | null };

const moduleStartedAt = performance.now();
const now = () => performance.now();
const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const reportStage = (candidate: CandidateName, stage: string) => {
  self.postMessage({ type: "stage", candidate, stage });
};

function createDataset(size: "small" | "medium") {
  const count = size === "small" ? 50 : 1000;
  const machines: Machine[] = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: `Machine ${i + 1}`, area: ["Cutting", "Assembly", "Packaging"][i % 3] }));
  const production: Production[] = Array.from({ length: count }, (_, i) => ({ id: i + 1, machineId: (i % 20) + 1, product: ["A", "B", "C", "D"][i % 4], quantity: 20 + (i % 180), scrap: i % 13, status: i % 7 === 0 ? "REVIEW" : "OK" }));
  const interventions: Intervention[] = Array.from({ length: Math.max(20, Math.floor(count / 5)) }, (_, i) => ({ id: i + 1, machineId: (i % 20) + 1, duration: 10 + (i % 90), kind: ["Preventive", "Corrective"][i % 2] }));
  const qualityChecks: QualityCheck[] = Array.from({ length: Math.max(40, Math.floor(count * 0.8)) }, (_, i) => ({ id: i + 1, productionId: (i % count) + 1, passed: i % 9 === 0 ? 0 : 1, note: i % 11 === 0 ? null : "Checked" }));
  return { machines, production, interventions, qualityChecks };
}

const quote = (value: string) => "'" + value.replaceAll("'", "''") + "'";
function createSql(data: ReturnType<typeof createDataset>) {
  const schema = [
    "DROP TABLE IF EXISTS quality_checks", "DROP TABLE IF EXISTS interventions", "DROP TABLE IF EXISTS production", "DROP TABLE IF EXISTS machines",
    "CREATE TABLE machines (id INTEGER PRIMARY KEY, name TEXT NOT NULL, area TEXT NOT NULL)",
    "CREATE TABLE production (id INTEGER PRIMARY KEY, machine_id INTEGER NOT NULL, product TEXT NOT NULL, quantity INTEGER NOT NULL, scrap INTEGER NOT NULL, status TEXT)",
    "CREATE TABLE interventions (id INTEGER PRIMARY KEY, machine_id INTEGER NOT NULL, duration INTEGER NOT NULL, kind TEXT NOT NULL)",
    "CREATE TABLE quality_checks (id INTEGER PRIMARY KEY, production_id INTEGER NOT NULL, passed INTEGER NOT NULL, note TEXT)",
  ];
  const insert = <T>(table: string, columns: string, rows: T[], values: (row: T) => string) => rows.length ? `INSERT INTO ${table} (${columns}) VALUES ${rows.map(values).join(",")}` : "";
  const statements = [
    insert("machines", "id,name,area", data.machines, r => `(${r.id},${quote(r.name)},${quote(r.area)})`),
    insert("production", "id,machine_id,product,quantity,scrap,status", data.production, r => `(${r.id},${r.machineId},${quote(r.product)},${r.quantity},${r.scrap},${quote(r.status)})`),
    insert("interventions", "id,machine_id,duration,kind", data.interventions, r => `(${r.id},${r.machineId},${r.duration},${quote(r.kind)})`),
    insert("quality_checks", "id,production_id,passed,note", data.qualityChecks, r => `(${r.id},${r.productionId},${r.passed},${r.note === null ? "NULL" : quote(r.note)})`),
  ].filter(Boolean);
  return [...schema, ...statements];
}

const queryCases = [
  // The small dataset contains quantities from 20 to 69; >= 50 ensures this check returns rows at both scales.
  { id: "select-where-order", sql: "SELECT id, product, quantity FROM production WHERE quantity >= 50 ORDER BY quantity DESC LIMIT 10" },
  { id: "group-by-having", sql: "SELECT product, COUNT(*) AS total FROM production GROUP BY product HAVING COUNT(*) > 2 ORDER BY product" },
  { id: "inner-join", sql: "SELECT p.id FROM production p INNER JOIN machines m ON m.id = p.machine_id LIMIT 10" },
  { id: "left-join", sql: "SELECT m.area, COUNT(p.id) AS produced, COUNT(i.id) AS repairs FROM machines m LEFT JOIN production p ON p.machine_id = m.id LEFT JOIN interventions i ON i.machine_id = m.id GROUP BY m.area ORDER BY m.area" },
  { id: "count-distinct", sql: "SELECT COUNT(DISTINCT machine_id) AS machines FROM production" },
  { id: "case-coalesce-null", sql: "SELECT CASE WHEN q.passed = 1 THEN 'PASS' ELSE 'FAIL' END AS result, COALESCE(q.note, 'No note') AS note FROM quality_checks q ORDER BY q.id LIMIT 20" },
];

async function runPGlite(candidate: CandidateName) {
  reportStage(candidate, "loading PGlite module");
  const { PGlite } = await import("@electric-sql/pglite");
  reportStage(candidate, "constructing PGlite database");
  const db = new PGlite();
  reportStage(candidate, "waiting for PGlite WASM/database initialization");
  await db.waitReady;
  reportStage(candidate, "PGlite database ready");
  return {
    version: "0.6.3",
    seed: async (data: ReturnType<typeof createDataset>, size: "small" | "medium") => {
      const statements = createSql(data);
      for (let index = 0; index < statements.length; index++) {
        const statement = statements[index];
        reportStage(candidate, `${size}: SQL statement ${index + 1}/${statements.length} — ${statement.slice(0, 52)}`);
        await db.exec(statement);
      }
    },
    query: async (sql: string, params?: unknown[]) => (await db.query(sql, params)).rows as Record<string, unknown>[],
    parameterSql: "SELECT id FROM production WHERE id = $1",
    parameterValues: [1],
    close: () => db.close(),
  };
}

async function runSqlite(candidate: CandidateName) {
  reportStage(candidate, "loading SQLite WASM module");
  const init = (await import("@sqlite.org/sqlite-wasm")).default;
  reportStage(candidate, "initializing SQLite WASM");
  const sqlite3 = await init();
  reportStage(candidate, "constructing SQLite in-memory database");
  const db = new sqlite3.oo1.DB(":memory:");
  return {
    version: sqlite3.version.libVersion,
    seed: async (data: ReturnType<typeof createDataset>, size: "small" | "medium") => {
      const statements = createSql(data);
      for (let index = 0; index < statements.length; index++) {
        const statement = statements[index];
        reportStage(candidate, `${size}: SQL statement ${index + 1}/${statements.length} — ${statement.slice(0, 52)}`);
        db.exec(statement);
      }
    },
    query: async (sql: string, params?: unknown[]) => {
      const resultRows: Record<string, unknown>[] = [];
      db.exec({ sql, bind: params, rowMode: "object", resultRows });
      return resultRows;
    },
    parameterSql: "SELECT id FROM production WHERE id = ?",
    parameterValues: [1],
    close: () => db.close(),
  };
}

async function benchmark(candidate: CandidateName): Promise<BenchmarkReport> {
  reportStage(candidate, "starting database engine");
  const initStarted = now();
  const engine = candidate === "pglite" ? await runPGlite(candidate) : await runSqlite(candidate);
  const databaseInitMs = now() - initStarted;
  const datasets: BenchmarkReport["datasets"] = [];

  for (const size of ["small", "medium"] as const) {
    const data = createDataset(size);
    reportStage(candidate, `seeding ${size} dataset (${data.production.length} production rows)`);
    const seedStarted = now();
    await engine.seed(data, size);
    const seedMs = now() - seedStarted;
    const checks: Record<string, boolean> = {};
    let firstQueryMs = 0;
    const repeated: number[] = [];

    for (let i = 0; i < queryCases.length; i++) {
      const item = queryCases[i];
      reportStage(candidate, `${size}: query ${item.id}`);
      const started = now();
      const rows = await engine.query(item.sql);
      const elapsed = now() - started;
      if (i === 0) firstQueryMs = elapsed;
      checks[item.id] = Array.isArray(rows) && rows.length > 0;
      for (let repeat = 0; repeat < 5; repeat++) {
        const t = now();
        await engine.query(item.sql);
        repeated.push(now() - t);
      }
    }

    reportStage(candidate, `${size}: parameterized query`);
    const parameterRows = await engine.query(engine.parameterSql, engine.parameterValues);
    checks["parameterized-query"] = parameterRows.length === 1 && Number(parameterRows[0].id) === 1;

    reportStage(candidate, `${size}: deterministic reset`);
    const resetStarted = now();
    await engine.seed(data, size);
    const resetMs = now() - resetStarted;
    const verify = await engine.query("SELECT COUNT(*) AS total FROM production");
    checks["deterministic-reset"] = Number(verify[0]?.total) === data.production.length;

    datasets.push({
      size,
      rowCounts: { machines: data.machines.length, production: data.production.length, interventions: data.interventions.length, qualityChecks: data.qualityChecks.length },
      seedMs,
      firstQueryMs,
      repeatedQueryMedianMs: median(repeated),
      resetMs,
      checks,
    });
  }

  reportStage(candidate, "closing database");
  await engine.close();
  return { candidate, version: engine.version, workerStartupMs: 0, databaseInitMs, datasets };
}

self.postMessage({ type: "ready", moduleMs: now() - moduleStartedAt });
self.onmessage = (event: MessageEvent<{ candidate: CandidateName }>) => {
  void benchmark(event.data.candidate)
    .then(report => self.postMessage(report))
    .catch((error: unknown) => self.postMessage({
      error: error instanceof Error ? error.stack ?? error.message : String(error),
    }));
};
