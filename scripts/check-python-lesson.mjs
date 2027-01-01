import assert from "node:assert/strict";
import {chromium} from "playwright";
import {mkdir} from "node:fs/promises";
await mkdir("responsive-artifacts",{recursive:true});
const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
try{
 for(const viewport of [{width:390,height:720},{width:1366,height:850}]){
  const page=await browser.newPage({viewport,isMobile:viewport.width<600,hasTouch:viewport.width<600,reducedMotion:"reduce"});page.setDefaultTimeout(60000);
  await page.addInitScript(()=>{
   if(!localStorage.getItem("cq-lesson-smoke")){
    localStorage.setItem("code-quest:variables-mission:v3",JSON.stringify({run:0,briefingDone:true,lessonDone:false,xp:10}));
    localStorage.setItem("code-quest:supermarket:active-scene:v3","1");
    localStorage.setItem("cq-lesson-smoke","1");
   }
  });
  const resume=async()=>{await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-resume").click();};
  await page.goto(process.env.SMOKE_URL||"http://127.0.0.1:4173/");await resume();
  const player=page.getByRole("region",{name:"Lezione Python interattiva"});
  await player.waitFor();
  assert.equal(await page.locator(".python-lesson-focus").count(),1);
  assert.equal(await page.locator(".lesson-review-nav").count(),0,"No duplicate briefing navigation during study");
  assert.equal(await player.getByRole("combobox",{name:"Indice degli esempi Python"}).count(),0,"No index during study");
  const scene=await page.locator(".scene-visual").boundingBox(),body=await player.boundingBox();
  assert.ok(body&&await page.locator(".scene-visual").evaluate(el=>getComputedStyle(el).visibility==="hidden"),"Scene hidden in study mode");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"No horizontal overflow");
  const head=player.locator(".python-lesson-progress strong");
  assert.match(await head.innerText(),/Passaggio 1 di/);
  const buttons=player.locator(".python-lesson-buttons button");const boxes=await Promise.all((await buttons.all()).map(b=>b.boundingBox()));
  assert.ok(boxes.every(b=>b&&b.height>=44&&Math.abs(b.y-boxes[0].y)<2),"Three manual controls on one row");
  await player.getByRole("button",{name:"Avanti →",exact:true}).click();
  assert.match(await head.innerText(),/Passaggio 2 di/);
  assert.match(await player.locator(".python-var-list").innerText(),/prezzo/);
  assert.match(await player.locator(".python-trace-line.is-current").innerText(),/print/);
  await player.getByRole("button",{name:"▶ Riproduci",exact:true}).click();
  await player.getByRole("button",{name:"❚❚ Pausa",exact:true}).click();
  await player.getByRole("button",{name:"← Indietro",exact:true}).click();
  assert.match(await head.innerText(),/Passaggio 1 di/);
  await player.getByRole("button",{name:"Avanti →",exact:true}).click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem("code-quest:variables-mission:v3:draft"))?.lessonPosition?.step===1);
  await page.reload();await resume();await player.waitFor();
  assert.match(await head.innerText(),/Passaggio 2 di/);
  while(await player.getByRole("button",{name:"Avanti →",exact:true}).isVisible())await player.getByRole("button",{name:"Avanti →",exact:true}).click();
  await player.getByRole("button",{name:"Esercitati →",exact:true}).click();
  assert.equal(await player.locator(".python-trace-code").count(),0,"Checkpoint replaces the demonstration");
  const checkpoint=player.getByRole("region",{name:"Checkpoint di comprensione"});await checkpoint.waitFor();
  await checkpoint.getByRole("button",{name:"quantita",exact:true}).click();assert.match(await checkpoint.getByRole("status").innerText(),/Non ancora/);
  await checkpoint.getByRole("button",{name:"Riprova",exact:true}).click();
  await checkpoint.getByRole("button",{name:"7",exact:true}).click();assert.match(await checkpoint.getByRole("status").innerText(),/Esatto/);
  await checkpoint.getByRole("button",{name:"Esercizio 2 →"}).click();await checkpoint.locator(".study-option").first().click();
  await player.getByRole("button",{name:"↻ Ripeti microlezione"}).click();assert.match(await head.innerText(),/Passaggio 1 di/);
  while(await player.getByRole("button",{name:"Avanti →",exact:true}).isVisible())await player.getByRole("button",{name:"Avanti →",exact:true}).click();
  await player.getByRole("button",{name:"Esercitati →",exact:true}).click();
  await player.getByRole("button",{name:"Prossimo esempio →",exact:true}).click();
  assert.match(await player.locator("h3").innerText(),/Aggiornare la scorta/);
  await player.getByText("Prova tu · Laboratorio libero",{exact:true}).click();
  const free=player.locator(".lesson-playground"),editor=free.getByRole("textbox",{name:"Codice del laboratorio libero"});
  await editor.fill("print(7 * 3)");
  await free.getByRole("button",{name:"▶ Esegui esperimento"}).click();
  await free.getByText("21",{exact:true}).waitFor();
  await editor.fill("print(1 / 0)");
  await free.getByRole("button",{name:"▶ Esegui esperimento"}).click();
  await free.getByText("Da correggere",{exact:true}).waitFor();
  await free.getByRole("button",{name:"Ripristina esempio"}).click();
  assert.match(await editor.inputValue(),/pezzi = 4/);
  assert.equal(await free.locator(".playground-result").count(),0);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Playground fits viewport");
  await player.getByText("Prova tu · Laboratorio libero",{exact:true}).click();
  await page.screenshot({path:"responsive-artifacts/python-interactive-"+viewport.width+".png"});
  await page.getByRole("button",{name:"Ho imparato la lezione",exact:true}).click();
  await page.getByRole("button",{name:"Vai alla verifica",exact:true}).click();
  await page.locator(".quiz-question").waitFor();
  assert.equal(await page.locator(".python-lesson-focus").count(),0);
  await page.close();
 }
 console.log("PASS Python interactive lesson, manual controls, persisted position, and mobile/desktop layout");
}finally{await browser.close();}
