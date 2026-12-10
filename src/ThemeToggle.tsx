import { useEffect, useState } from "react";
type Theme = "modern" | "8bit";
function readTheme(): Theme { try { return localStorage.getItem("codequest.theme") === "8bit" ? "8bit" : "modern"; } catch { return "modern"; } }
export default function ThemeToggle() {
 const [theme,setTheme]=useState<Theme>(readTheme);
 useEffect(()=>{document.documentElement.dataset.theme=theme;},[theme]);
 function toggle(){const next=theme==="modern"?"8bit":"modern";setTheme(next);try{localStorage.setItem("codequest.theme",next);}catch{/* Session-only fallback. */}}
 return <button className="theme-toggle" onClick={toggle} type="button" aria-label={theme==="modern"?"Attiva grafica 8-bit":"Attiva grafica moderna"} title="Cambia stile grafico"><span aria-hidden="true">{theme==="modern"?"▦":"◈"}</span>{theme==="modern"?"MODALITÀ 8-BIT":"MODALITÀ MODERNA"}</button>;
}