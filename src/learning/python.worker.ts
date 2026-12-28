type RunRequest = { code: string; programs?: string[] };
type CaseExecution = {ok:true;output:string}|{ok:false;error:string};
type RunResponse = { ready: true } | { ok: true; output: string; caseResults?: CaseExecution[] } | { ok: false; error: string };

type PyodideRuntime = {
  runPythonAsync(code: string): Promise<unknown>;
  loadPackage(name:string):Promise<void>;
};
type PyProxyValue = { toJs?: () => unknown; destroy?: () => void };

let runtimePromise: Promise<PyodideRuntime> | undefined;

async function getRuntime(): Promise<PyodideRuntime> {
  if (!runtimePromise) {
    runtimePromise = (async () => {
      const indexURL = new URL(import.meta.env.VITE_PYODIDE_BASE || "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/", self.location.href).href;
      const moduleUrl = indexURL + "pyodide.mjs";
      const pyodideModule = await import(/* @vite-ignore */ moduleUrl) as {
        loadPyodide(options: { indexURL: string }): Promise<PyodideRuntime>;
      };
      return pyodideModule.loadPyodide({
        indexURL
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
    if(/\bsqlite3\b/.test([event.data.code,...(event.data.programs??[])].join("\n")))await pyodide.loadPackage('sqlite3');
    workerScope.postMessage({ ready: true });
    const execute=async(code:string):Promise<string>=>{
    const wrappedCode = [
      "import io, contextlib, ast, inspect",
      "__cq_output = io.StringIO()",
      "with contextlib.redirect_stdout(__cq_output):",
      "    __cq_compiled = compile("+JSON.stringify(code)+", '<esercizio>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)",
      "    __cq_value = eval(__cq_compiled, {'__name__': '__main__'})",
      "    if inspect.isawaitable(__cq_value): await __cq_value",
      "__cq_output.getvalue()"
    ].join("\n");
    const result = await pyodide.runPythonAsync(wrappedCode);
    const proxy = result as PyProxyValue | null;
    const converted = typeof result === "string" ? result : proxy?.toJs?.();
    const output = typeof converted === "string" ? converted : String(converted ?? "");
    if (typeof result !== "string") proxy?.destroy?.();
    return output;
    };
    if(event.data.programs){
      const caseResults:CaseExecution[]=[];
      for(const program of event.data.programs){
        try{caseResults.push({ok:true,output:await execute(program)});}
        catch(error){caseResults.push({ok:false,error:error instanceof Error?error.message:String(error)});}
      }
      workerScope.postMessage({ok:true,output:caseResults.map(r=>r.ok?r.output:"").join(""),caseResults});
    }else{
      workerScope.postMessage({ ok: true, output:await execute(event.data.code) } satisfies RunResponse);
    }
  } catch (error) {
    workerScope.postMessage({
      ok: false,
      error: error instanceof Error ? error.message : String(error)
    } satisfies RunResponse);
  }
};

export {};

