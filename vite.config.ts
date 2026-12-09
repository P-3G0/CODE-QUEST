import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function pyodideAssets(): Plugin {
  const source = resolve("node_modules/pyodide");
  const destination = resolve("public/pyodide");
  const copyAssets = () => {
    if (!existsSync(source)) {
      throw new Error("Pyodide package not found. Run npm install before starting CODE-QUEST.");
    }
    mkdirSync(resolve("public"), { recursive: true });
    rmSync(destination, { recursive: true, force: true });
    cpSync(source, destination, { recursive: true });
  };

  return {
    name: "code-quest-pyodide-assets",
    configureServer() {
      copyAssets();
    },
    buildStart() {
      copyAssets();
    },
  };
}

export default defineConfig({
  plugins: [react(), pyodideAssets()],
  worker: { format: "es" },
});
