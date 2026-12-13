import { useEffect, useRef, useState } from "react";

type WorkerMessage =
  | { type: "loading" }
  | { type: "result" | "error"; output: string };

type WorkerRequest = { code: string };

const INITIAL_OUTPUT = "Il risultato del tuo programma apparirà qui.";
const INITIAL_STATUS = "Runtime Python non ancora avviato";

/**
 * Owns the browser worker lifecycle and UI state for Python execution.
 * The lesson/editor screens only provide source code and render the result.
 */
export function usePythonRuntime() {
  const workerRef = useRef<Worker | null>(null);
  const [output, setOutput] = useState(INITIAL_OUTPUT);
  const [runtimeStatus, setRuntimeStatus] = useState(INITIAL_STATUS);
  const [running, setRunning] = useState(false);

  useEffect(() => () => {
    workerRef.current?.terminate();
    workerRef.current = null;
  }, []);

  function resetPythonRuntime(message = INITIAL_OUTPUT) {
    setRunning(false);
    setOutput(message);
    setRuntimeStatus(INITIAL_STATUS);
  }

  function runPython(code: string) {
    setRunning(true);
    setOutput("Avvio di Python… al primo utilizzo può richiedere qualche secondo.");
    setRuntimeStatus("Caricamento del runtime Python…");

    if (!workerRef.current) {
      const worker = new Worker(
        new URL("../../python.worker.ts", import.meta.url),
        { type: "module" },
      );
      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        const message = event.data;
        if (message.type === "loading") {
          setRuntimeStatus("Python in avvio…");
          return;
        }
        setRunning(false);
        setOutput(message.output);
        setRuntimeStatus(message.type === "result" ? "Python pronto" : "Esecuzione con errore");
      };
      worker.onerror = (event) => {
        setRunning(false);
        setRuntimeStatus("Errore del motore Python");
        setOutput(event.message || "Impossibile avviare il runtime Python.");
      };
      workerRef.current = worker;
    }

    const request: WorkerRequest = { code };
    workerRef.current.postMessage(request);
  }

  return { output, runtimeStatus, running, runPython, resetPythonRuntime };
}
