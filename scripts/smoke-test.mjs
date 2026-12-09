import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

const requiredFiles = [
  "dist/index.html",
  "dist/manifest.webmanifest",
  "dist/sw.js",
  "dist/icon.svg",
  "dist/pyodide/pyodide.js",
  "dist/pyodide/pyodide.asm.wasm",
  "dist/pyodide/stdlib.zip",
];

for (const file of requiredFiles) {
  assert.ok(existsSync(file), `Build asset missing: ${file}`);
  assert.ok(statSync(file).size > 0, `Build asset is empty: ${file}`);
}

const html = readFileSync("dist/index.html", "utf8");
assert.match(html, /manifest\.webmanifest/, "PWA manifest must be linked from HTML");
assert.match(html, /assets\/.+\.js/, "Production JavaScript bundle must be referenced");

const manifest = JSON.parse(readFileSync("dist/manifest.webmanifest", "utf8"));
assert.equal(manifest.name, "CODE-QUEST");
assert.equal(manifest.display, "standalone");
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);

const course = JSON.parse(readFileSync("courses/python/course.json", "utf8"));
assert.equal(course.id, "python");
assert.ok(Array.isArray(course.missions) && course.missions.length >= 3);
assert.ok(course.missions.some((mission) => /operaz|calcol/i.test(JSON.stringify(mission))));

console.log("CODE-QUEST smoke test: build assets, PWA manifest, Pyodide runtime and Python course data OK.");
