import { loadPyodide } from "pyodide";

type WorkerRequest = { code: string };
type WorkerResponse =
  | { type: "loading" }
  | { type: "result"; output: string }
  | { type: "error"; output: string };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (message: WorkerResponse) => void;
};

let runtimePromise: ReturnType<typeof loadPyodide> | undefined;

scope.onmessage = async (event) => {
  scope.postMessage({ type: "loading" });
  try {
    runtimePromise ??= loadPyodide({ indexURL: "/pyodide/" });
    const pyodide = await runtimePromise;
    const output: string[] = [];
    pyodide.setStdout({ batched: (text) => output.push(text) });
    pyodide.setStderr({ batched: (text) => output.push(text) });
    await pyodide.runPythonAsync(event.data.code);
    scope.postMessage({
      type: "result",
      output: output.join("\n") || "(Esecuzione completata: nessun output.)",
    });
  } catch (error) {
    scope.postMessage({
      type: "error",
      output: error instanceof Error ? error.message : String(error),
    });
  }
};
