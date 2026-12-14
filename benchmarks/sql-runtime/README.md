# SQL runtime benchmark (isolated)

This folder compares PGlite and the official SQLite WASM package without connecting either candidate to the CODE QUEST production application.

- Both engines are development-only dependencies and are not imported by the application entry point.
- Each candidate runs in a dedicated browser Web Worker.
- The harness uses in-memory databases; it does not require COOP/COEP headers or OPFS.
- CI runs desktop Chromium and a Pixel 7 mobile viewport and uploads JSON measurements.

## Workload

Small dataset: 20 machines, 50 production rows, 20 interventions and 40 quality checks.
Medium dataset: 20 machines, 1,000 production rows, 200 interventions and 800 quality checks.

Each dataset checks SELECT/WHERE/ORDER BY, GROUP BY/HAVING, INNER JOIN, LEFT JOIN, COUNT(DISTINCT), CASE/COALESCE/NULL, parameterized queries and deterministic reset. Timings include worker startup, database initialization, seed, first query, median repeated-query latency and reset.

## Explicitly not decided by this phase

This first browser benchmark does not yet establish gzip transfer size, Android System WebView/Capacitor behavior on a real device or emulator, persistent storage, cancellation, execution-time or memory ceilings, or hostile-query isolation. Those remain gates in ADR-001. A green run is not approval to add either candidate to production.
