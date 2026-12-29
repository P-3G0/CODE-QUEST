import {chooseQuizAnswer} from "./answer-quiz.mjs";
// Smoke test of a new, actual-code mission. Seed earlier awards only to enter the expansion.
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";
import {PYTHON_MODULES,ALL_TOPIC_ORDER} from "../src/learning/pythonModules.ts";
const dir="responsive-artifacts";await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
for(const [width,height] of [[1366,850],[390,720]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:width<600,hasTouch:width<600});
 page.setDefaultTimeout(45000);
 await page.addInitScript(()=>{
  const won=JSON.stringify({run:0,briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,autonomousCodePassed:true,bossDone:true,xp:100});
  for(const key of ["code-quest:variables-mission:v3","code-quest:conditions-mission:v1","code-quest:cycles-mission:v1"])localStorage.setItem(key,won);
  localStorage.setItem("code-quest:level-boss:supermarket:v1:nerd","won");
 });
 const click=async name=>page.getByRole("button",{name,exact:true}).click();
 const stage=async label=>{await page.locator(".mission-stage").filter({hasText:label}).waitFor();await page.locator(".route-status").waitFor({state:"hidden"});};
 const shot=name=>page.screenshot({path:dir+"/python-"+width+"-"+name+".png"});
 try{
  await page.goto(process.env.SMOKE_URL||"http://127.0.0.1:4173/");
  await page.getByRole("button",{name:/ESPLORA IL MONDO/}).click();
  const route=page.locator(".world-route-path");
  assert.equal(await route.locator(".route-location").count(),ALL_TOPIC_ORDER.length);
  assert.equal(await route.locator(".route-complete").count(),3);
  assert.equal(await route.locator(".route-open").count(),1);
  assert.equal(await route.locator(".route-locked").count(),ALL_TOPIC_ORDER.length-4);
  await shot("map");
  await route.getByRole("button",{name:/4 · Input, output e tipi/}).click();
  await page.locator(".world-stage img").waitFor();
  await page.waitForFunction(()=>{const img=document.querySelector(".world-stage img");return img?.complete&&img.naturalWidth>0;});
  await click("Entra nella missione →");
  await stage("0/5");
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),"ufficio");
  await click("Ho capito, iniziamo");await click("Vai alla lezione");await stage("1/5");
  await click("Ho imparato la lezione");await click("Vai alla verifica");await stage("2/5");
  const questions=await page.evaluate(async()=>{const {questionsForTopic}=await import("/src/learning/questionBank.ts");return questionsForTopic("io",0,0);});
  for(const q of questions){
   await chooseQuizAnswer(page,q);
   await page.getByText("RISPOSTA CORRETTA",{exact:true}).waitFor();
   await page.locator(".quiz-next").click();
  }
  await click("Vai al laboratorio");await stage("3/5");
  const puzzle=page.getByRole("region",{name:"Ricomponi il codice"});await puzzle.waitFor();
  const blockCount=await puzzle.locator("[data-block-id]").count();
  for(let i=0;i<blockCount-1;i++)await puzzle.locator('[data-block-id="'+i+'"]').click();
  await click("Porta nell’editor →");
  await click("▶ Esegui e verifica codice");
  await page.getByRole("button",{name:"Ho imparato il codice →",exact:true}).waitFor();
  assert.equal((await page.locator(".code-result .python-output").innerText()).trim(),"3");
  await click("Ho imparato il codice →");await stage("4/5");
  const practices=PYTHON_MODULES.io.practices(0);
  const editor=page.getByRole("textbox",{name:"Scrivi autonomamente il programma Python"});
  assert.equal(await editor.inputValue(),"");
  await editor.fill(practices.autonomous.solution);await click("▶ Esegui e verifica");
  await click("Vai al Mini-Boss");await stage("5/5");
  await page.getByRole("textbox",{name:"Codice Python per il mini-Boss"}).fill(practices.boss.solution);
  await click("▶ Esegui mini-Boss");await page.getByRole("heading",{name:"VITTORIA!",exact:true}).waitFor();
  assert.match(await page.getByRole("region",{name:"Ricompensa missione"}).innerText(),/Timbro interattivo/);
  await shot("reward");
  await page.getByRole("button",{name:/Prossima missione: Operatori e calcoli/}).click();
  await stage("0/5");
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),"banca");
  await shot("next-world");
  console.log("PASS Python expansion map, full IO mission, reward and next world",width,height);
 }catch(e){await shot("failure").catch(()=>{});throw e;}finally{await page.close();}
}
await browser.close();
