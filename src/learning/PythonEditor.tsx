import {useLayoutEffect,useRef,type KeyboardEvent,type ChangeEvent} from "react";
import {editPython,mobileNewline,type EditorCommand,type Edit} from "./pythonIndentation";

type Props={value:string;onChange:(value:string)=>void;disabled?:boolean;label:string;placeholder?:string};
export default function PythonEditor({value,onChange,disabled=false,label,placeholder}:Props){
 const input=useRef<HTMLTextAreaElement>(null);
 const pending=useRef<Edit|null>(null);
 const escapeTab=useRef(false);
 useLayoutEffect(()=>{
   const el=input.current,edit=pending.current;
   if(!el||!edit)return;
   pending.current=null;
   if(el.value===edit.value)el.setSelectionRange(edit.start,edit.end);
 },[value]);
 function apply(edit:Edit){
   const el=input.current;
   if(!el||disabled)return;
   el.focus({preventScroll:true});
   if(edit.value===value){el.setSelectionRange(edit.start,edit.end);return;}
   pending.current=edit;
   onChange(edit.value);
 }
 function command(c:EditorCommand){
   const el=input.current;
   if(el)apply(editPython(el.value,el.selectionStart,el.selectionEnd,c));
 }
 function keyDown(event:KeyboardEvent<HTMLTextAreaElement>){
   if(event.nativeEvent.isComposing)return;
   if(event.key==="Escape"){escapeTab.current=true;return;}
   if(event.key==="Tab"&&escapeTab.current){escapeTab.current=false;return;}
   escapeTab.current=false;
   if(event.key==="Tab"){event.preventDefault();command(event.shiftKey?"outdent":"indent");}
   else if(event.key==="Enter"&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();command("newline");}
 }
 function changed(event:ChangeEvent<HTMLTextAreaElement>){
   const el=event.currentTarget;
   const type=(event.nativeEvent as InputEvent).inputType;
   if((!type||type==="insertLineBreak"||type==="insertParagraph")&&el.selectionStart===el.selectionEnd){
     const edit=mobileNewline(value,el.value,el.selectionStart);
     if(edit&&edit.value!==el.value){apply(edit);return;}
   }
   pending.current=null;onChange(el.value);
 }
 return <div className="python-editor-shell">
   <div className="python-editor-toolbar" role="group" aria-label="Comandi di scrittura Python">
    <button type="button" disabled={disabled} onPointerDown={e=>e.preventDefault()} onClick={()=>command("indent")} aria-label="Aumenta rientro di 4 spazi">TAB +4</button>
    <button type="button" disabled={disabled} onPointerDown={e=>e.preventDefault()} onClick={()=>command("outdent")} aria-label="Riduci rientro di 4 spazi">−4 spazi</button>
    <button type="button" disabled={disabled} onPointerDown={e=>e.preventDefault()} onClick={()=>command("newline")} aria-label="Nuova riga con rientro automatico">↵ A capo</button>
   </div>
   <textarea ref={input} className="python-editor" value={value} onChange={changed} onKeyDown={keyDown} disabled={disabled} aria-label={label} placeholder={placeholder} spellCheck={false} autoCorrect="off" autoCapitalize="off" autoComplete="off"/>
   <span className="python-editor-help">Rientro automatico dopo i due punti. TAB / Maiusc+TAB sul PC. Esc, poi TAB per uscire dall'editor.</span>
 </div>;
}
