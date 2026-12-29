// Complete a real playthrough with fresh storage; no pre-seeded progress or mocked Python.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
const output="responsive-artifacts";
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
const url=process.env.SMOKE_URL||"http://127.0.0.1:4173/";
const page=await browser.newPage({viewport:{width:1366,height:850},deviceScaleFactor:1});
page.setDefaultTimeout(45000);
const click=async name=>page.getByRole("button",{name,exact:true}).click();
const stage=async label=>{await page.locator(".mission-stage").filter({hasText:label}).waitFor();await page.locator(".route-status").waitFor({state:"hidden"});};
const progress=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("code-quest:variables-mission:v3")||"null"));
const shot=async(name)=>page.screenshot({path:output+"/playthrough-"+name+".png"});
try{
  await page.goto(url);
  await page.getByRole("button",{name:/NUOVA MISSIONE/}).click();
  await page.getByRole("button",{name:/Il Nerd/}).click();
  await click("Inizia senza test →");
  await stage("0/5");
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),"supermarket");
  await click("Ho capito, iniziamo");
  await click("Vai alla lezione");
  await stage("1/5");
  await click("Ho imparato la lezione");
  await page.getByRole("button",{name:"✓ Lezione imparata!",exact:true}).waitFor();
  await shot("01-approval");
  await click("Vai alla verifica");
  await stage("2/5");
  const questions=await page.evaluate(async()=>{const {questionsForTopic}=await import("/src/learning/questionBank.ts");return questionsForTopic("variables",0,0);});
  for(let i=0;i<20;i++){
    // The question bank rotates the correct answer by index. Intentionally miss
    // question 1, check both feedback outcomes and still meet the 90% threshold.
    const expected=questions[i].correctIndex;
    await page.locator(".quiz-option").nth(i===0?(expected+1)%4:expected).click();
    await page.getByText(i===0?"RISPOSTA ERRATA":"RISPOSTA CORRETTA",{exact:true}).waitFor();
    await page.locator(".quiz-next").click();
  }
  await page.getByText("19 / 20 risposte corrette",{exact:false}).or(page.getByText("19/20 risposte corrette",{exact:false})).first().waitFor();
  assert.equal((await progress()).quizScore,19);
  await click("Vai al laboratorio");
  await stage("3/5");
  await click("▶ Esegui e verifica codice");
  await page.getByRole("button",{name:"Ho imparato il codice →",exact:true}).waitFor();
  assert.equal((await page.locator(".python-output").innerText()).trim(),"5.0");
  assert.equal((await progress()).guidedLabDone,true);
  assert.match(await page.locator(".mission-stage").innerText(),/3\/5/);
  await shot("02-laboratory");
  await click("Ho imparato il codice →");
  await page.getByRole("button",{name:"✓ Codice imparato!",exact:true}).waitFor();
  await shot("03-code-approval");
  await stage("4/5");
  const editor=page.getByRole("textbox",{name:"Scrivi autonomamente il programma Python"});
  assert.equal(await editor.inputValue(),"");
  // A real wrong program: previous guided variables must not survive.
  await editor.fill("a = 1\nb = 2\nc = a * b\nprint(totale)");
  await click("▶ Esegui e verifica");
  await page.getByText(/NameError/).first().waitFor();
  assert.equal((await progress()).autonomousCodePassed,false);
  await editor.fill("prezzo = 1.80\nquantita = 4\ntotale = prezzo * quantita\nprint(totale)");
  await click("▶ Esegui e verifica");
  await click("Vai al Mini-Boss");
  assert.equal((await progress()).autonomousCodePassed,true);
  await stage("5/5");
  await page.getByRole("textbox",{name:"Codice Python per il mini-Boss"}).fill("prezzo1 = 2.50\nquantita1 = 3\nprezzo2 = 1.75\nquantita2 = 2\nparziale1 = prezzo1 * quantita1\nparziale2 = prezzo2 * quantita2\ntotale = parziale1 + parziale2\nprint(totale)");
  await click("▶ Esegui mini-Boss");
  await page.getByRole("heading",{name:"VITTORIA!",exact:true}).waitFor();
  const trophy=page.getByRole("region",{name:"Ricompensa missione"});
  assert.match(await trophy.innerText(),/Chip delle variabili/);
  assert.match(await trophy.innerText(),/100 XP/);
  assert.equal((await progress()).bossDone,true);
  assert.equal((await progress()).xp,100);
  await shot("04-reward");
  await page.getByRole("button",{name:/Prossima missione: Condizioni/}).click();
  await stage("0/5");
  await page.getByText("BRIEFING · CENTRO ESTETICO X MANICHINI",{exact:true}).waitFor();
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),"centro-estetico-x-manichini");
  await shot("05-new-environment");
  await click("Menu corsi");
  await page.getByRole("region",{name:"Progressi e inventario"}).getByText("Chip delle variabili",{exact:true}).waitFor();
  await page.reload();
  await page.getByRole("button",{name:/^CONTINUA/}).click();
  await page.getByRole("region",{name:"Punto del percorso"}).getByRole("heading",{name:/Centro estetico/i}).waitFor();assert.equal(await page.locator(".dashboard-management").getAttribute("open"),null);assert.ok(!(await page.locator(".dashboard-world").getAttribute("src")).includes("supermarket"));await page.locator(".dashboard-resume").click();
  await stage("0/5");
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),"centro-estetico-x-manichini");
  await click("Menu corsi");
  const inv=page.getByRole("region",{name:"Progressi e inventario"});
  await inv.getByText("Chip delle variabili",{exact:true}).waitFor();
  assert.equal(await inv.getByText("Chip delle variabili",{exact:true}).count(),1);
  assert.match(await inv.innerText(),/100 XP/);
  await shot("06-saved-inventory");
  console.log("PASS full playthrough: fresh start, 19/20, actual Python success/error, six scenes, reward, different world and persisted inventory.");
}catch(error){
  await shot("failure").catch(()=>{});
  console.error("Playthrough state:",await progress().catch(()=>null));
  throw error;
}finally{await browser.close();}
