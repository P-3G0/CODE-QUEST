type RunRequest = { code: string };
type RunResponse = { ready: true } | { ok: true; output: string } | { ok: false; error: string };

type PyodideRuntime = {
  runPythonAsync(code: string): Promise<unknown>;
};
type PyProxyValue = { toJs?: () => unknown; destroy?: () => void };

let runtimePromise: Promise<PyodideRuntime> | undefined;

async function getRuntime(): Promise<PyodideRuntime> {
  if (!runtimePromise) {
    runtimePromise = (async () => {
      const moduleUrl = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.mjs";
      const pyodideModule = await import(/* @vite-ignore */ moduleUrl) as {
        loadPyodide(options: { indexURL: string }): Promise<PyodideRuntime>;
      };
      return pyodideModule.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
      });
    })();
  }
  return runtimePromise;
}

const workerScope = self as unknown as {
  onmessage: ((event: MessageEvent<RunRequest>) => void) | null;
  postMessage(message: RunResponse): void;
};

workerScope.onmessage = async (event: MessageEvent<RunRequest>) => {
  try {
    const pyodide = await getRuntime();
    workerScope.postMessage({ ready: true });
    const wrappedCode = [
      "import io, sys",
      "__cq_output = io.StringIO()",
      "sys.stdout = __cq_output",
      event.data.code,
      "__cq_output.getvalue()"
    ].join("\n");
    const result = await pyodide.runPythonAsync(wrappedCode);
    const proxy = result as PyProxyValue | null;
    const converted = typeof result === "string" ? result : proxy?.toJs?.();
    const output = typeof converted === "string" ? converted : String(converted ?? "");
    if (typeof result !== "string") proxy?.destroy?.();
    workerScope.postMessage({ ok: true, output } satisfies RunResponse);
  } catch (error) {
    workerScope.postMessage({
      ok: false,
      error: error instanceof Error ? error.message : String(error)
    } satisfies RunResponse);
  }
};

export {};
