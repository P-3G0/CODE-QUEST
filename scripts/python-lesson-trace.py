"""Generate deterministic, read-only lesson traces from trusted course examples."""
import contextlib
import io
import json
import os
import sys
import tempfile

def value(v, depth=0):
    if depth > 3:
        return "…"
    if type(v) in (str, int, float, bool, type(None)):
        return repr(v)[:160]
    if type(v) in (list, tuple, set, frozenset):
        parts = [value(x, depth+1) for x in v]
        if isinstance(v, (set, frozenset)):
            parts.sort()
        left,right = ("[","]") if isinstance(v,list) else ("(",")") if isinstance(v,tuple) else ("{","}")
        return left+", ".join(parts[:12])+(", …" if len(parts)>12 else "")+("," if isinstance(v,tuple) and len(parts)==1 else "")+right
    if type(v) is dict:
        return "{"+", ".join(value(k,depth+1)+": "+value(x,depth+1) for k,x in list(v.items())[:12])+"}"
    # Exclude addresses, imported modules and implementation-specific repr.
    if type(v).__module__=="builtins":
        return None
    if type(v).__module__=="__lesson__" and hasattr(v,"__dict__"):
        fields = {k:x for k,x in vars(v).items() if not k.startswith("_") and type(x) in (str,int,float,bool,type(None),list,tuple,dict)}
        return type(v).__name__+"("+", ".join(k+"="+value(x,depth+1) for k,x in fields.items())+")"
    return None

def visible(frame):
    result=[]
    for k,v in frame.f_locals.items():
        if k.startswith("_"):
            continue
        rendered=value(v)
        if rendered is not None:
            result.append({"name":k,"value":rendered,"type":type(v).__name__})
    return result[:12]

def trace_demo(demo):
    code=demo["code"]
    name="<cq-lesson>"
    stdout=io.StringIO()
    steps=[]
    def record(frame,event,arg):
        if frame.f_code.co_filename!=name:
            return None
        if event not in ("line","return","exception"):
            return record
        scope=frame.f_code.co_name
        line=frame.f_lineno
        if event=="return" and scope=="<module>":
            kind="finish"
        else:
            kind=event
        item={"line":line,"event":kind,"scope":scope,"variables":visible(frame),"output":stdout.getvalue().rstrip("\n")}
        if event=="exception":
            item["detail"]=arg[0].__name__
        elif event=="return" and kind!="finish":
            # A generator yields using the return trace event; avoid asserting it terminated.
            item["detail"]=value(arg)
        if not steps or steps[-1]!=item:
            steps.append(item)
        return record
    env={"__name__":"__lesson__"}
    stdin=sys.stdin
    oldtrace=sys.gettrace()
    try:
        # Some examples use dataclasses, which look up the class module.
        import types
        module=types.ModuleType("__lesson__")
        sys.modules["__lesson__"]=module
        env=module.__dict__
        sys.stdin=io.StringIO(demo.get("input",""))
        with tempfile.TemporaryDirectory() as td, contextlib.redirect_stdout(stdout):
            cwd=os.getcwd()
            try:
                os.chdir(td)
                sys.settrace(record)
                exec(compile(code,name,"exec"),env)
            finally:
                sys.settrace(oldtrace)
                os.chdir(cwd)
    finally:
        sys.stdin=stdin
        sys.modules.pop("__lesson__",None)
    actual=stdout.getvalue().strip()
    assert actual==demo["expected"].strip(),(demo["title"],actual,demo["expected"])
    assert steps and steps[-1]["event"]=="finish",demo["title"]
    assert len(steps)<150,(demo["title"],len(steps))
    return {**demo,"steps":steps}

if __name__=="__main__":
    data=json.load(sys.stdin)
    result={k:[trace_demo(demo) for demo in demos] for k,demos in data.items()}
    json.dump(result,sys.stdout,ensure_ascii=False,separators=(",",":"))
