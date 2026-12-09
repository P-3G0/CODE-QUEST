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

function explainPythonError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  const syntaxMatch = raw.match(/SyntaxError:\s*([^\n]+)/);
  const lineMatch = raw.match(/File "<exec>", line (\d+)/);
  const line = lineMatch ? ` (riga ${lineMatch[1]})` : "";

  if (syntaxMatch) {
    const detail = syntaxMatch[1].trim();
    if (detail.includes("never closed") || detail.includes("was never closed")) {
      return `Errore di sintassi${line}: sembra che manchi una parentesi o una virgoletta di chiusura. Controlla che ogni parentesi aperta abbia la sua chiusura.\n\nDettaglio Python: ${detail}`;
    }
    if (detail.includes("unterminated string")) {
      return `Errore di sintassi${line}: una stringa è iniziata ma non è stata chiusa. Controlla le virgolette.\n\nDettaglio Python: ${detail}`;
    }
    return `Errore di sintassi${line}: ${detail}. Controlla la scrittura dell'istruzione.\n\nSuggerimento: verifica parentesi, virgolette e due punti.`;
  }

  const exceptionMatch = raw.match(/(?:^|\n)([A-Za-z]+Error):\s*([^\n]+)/);
  if (exceptionMatch) {
    return `Errore durante l'esecuzione${line}: ${exceptionMatch[1]} — ${exceptionMatch[2]}.\n\nRileggi l'istruzione indicata e verifica i valori utilizzati.`;
  }

  return `Python ha segnalato un problema durante l'esecuzione.\n\nDettaglio: ${raw.slice(-700)}`;
}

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
      output: explainPythonError(error),
    });
  }
};
