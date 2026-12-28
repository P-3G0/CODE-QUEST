import {describe,expect,it} from "vitest";
import {editPython,mobileNewline} from "./pythonIndentation";
describe("Python editor indentation",()=>{
 it("adds four spaces after if, for, else and nested block headers",()=>{
  for(const header of ["if quantita < 4:","for i in range(3):","else:","    if x: # comment"]){
   const edit=editPython(header,header.length,header.length,"newline");
   expect(edit.value).toBe(header+"\n"+(header.startsWith(" ")?"        ":"    "));
   expect(edit.start).toBe(edit.value.length);
  }
 });
 it("preserves indentation on ordinary lines, not dictionary/string colons",()=>{
  const text="    print('OK')";
  expect(editPython(text,text.length,text.length,"newline").value).toBe(text+"\n    ");
  const comment="# esempio:";
  expect(editPython(comment,comment.length,comment.length,"newline").value).toBe(comment+"\n");
 });
 it("adds and removes four spaces on the selected lines without editing other code",()=>{
  const text="if x:\nprint(1)\nprint(2)\nelse:";
  const start=text.indexOf("print(1)"),end=text.indexOf("else:");
  const edit=editPython(text,start,end,"indent");
  expect(edit.value).toBe("if x:\n    print(1)\n    print(2)\nelse:");
  expect(editPython(edit.value,edit.start,edit.end,"outdent").value).toBe(text);
  expect(editPython("",0,0,"indent")).toEqual({value:"    ",start:4,end:4});
  expect(editPython("    ",4,4,"outdent")).toEqual({value:"",start:0,end:0});
 });
 it("handles Enter delivered without keydown and preserves caret on mobile",()=>{
  const previous="if x:";
  expect(mobileNewline(previous,previous+"\n",previous.length+1)).toEqual({value:"if x:\n    ",start:10,end:10});
  expect(mobileNewline("x","xy",2)).toBeNull();
 });
});
