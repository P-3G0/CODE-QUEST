// Fresh storage. All 15 missions, actual quizzes and code, intermediate boss,
// final theory failure/retry, final practice failure/success and persisted award.
// Reduced motion eliminates walk/gesture wait in this marathon; ordinary responsive
// smoke tests exercise the normal animation path separately.
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";
const mobile=process.env.CQ_DEVICE==="mobile";
const width=mobile?390:1366,height=mobile?720:850;
const dir="full-course-artifacts";await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:"reduce"});
page.setDefaultTimeout(45000);
const errors=[];page.on("pageerror",error=>errors.push(String(error)));
const click=async name=>page.getByRole("button",{name,exact:true}).click();
const assemble=async()=>{
 const puzzle=page.getByRole("region",{name:"Ricomponi il codice"});await puzzle.waitFor();
 const count=await puzzle.locator("[data-block-id]").count();
 assert.ok(count>=3);
 await puzzle.locator('[data-block-id="0"]').click();
 await puzzle.getByRole("button",{name:"Rimuovi il blocco 1"}).click();
 for(let i=0;i<count-1;i++)await puzzle.locator('[data-block-id="'+i+'"]').click();
 await click("Porta nell’editor →");
 assert.ok((await page.getByRole("textbox",{name:"Laboratorio guidato Python"}).inputValue()).trim());
};
const stage=async label=>{await page.locator(".mission-stage").filter({hasText:label}).waitFor();await page.locator(".route-status").waitFor({state:"hidden"});};
const shot=async label=>page.screenshot({path:dir+"/"+(mobile?"mobile":"desktop")+"-"+label+".png"});
const legacy={
 variables:{autonomous:"prezzo=1.80\nquantita=4\ntotale=prezzo*quantita\nprint(totale)",boss:"prezzo1=2.50\nquantita1=3\nprezzo2=1.75\nquantita2=2\nparziale1=prezzo1*quantita1\nparziale2=prezzo2*quantita2\ntotale=parziale1+parziale2\nprint(totale)"},
 conditions:{autonomous:"if quantita < 4:\n    print('RIORDINA')\nelse:\n    print('OK')",boss:"if totale < 0:\n    print('ERRORE')\nelif totale >= 20 and tessera:\n    print('SCONTO')\nelse:\n    print('NORMALE')"},
 cycles:{autonomous:"totale=0\nfor i in range(1, lotto+1):\n    totale+=i\nprint(totale)",boss:"conta=0\nfor i in range(1, lotto+1):\n    if i % passo == 0:\n        conta+=1\nprint(conta)"}
};
const terminal="if prezzo < 0 or quantita <= 0:\n    print('ERRORE')\nelse:\n    totale=prezzo*quantita\n    if totale>=20 and tessera:\n        totale-=3\n    else:\n        totale=totale\n    print(totale)";
try{
 await page.goto(process.env.SMOKE_URL||"http://127.0.0.1:4173/");
 await page.getByRole("button",{name:/PERSONAGGI/}).click();await page.getByRole("button",{name:/Il Nerd/}).click();
 await page.locator(".dashboard-management>summary").click();assert.match(await page.locator(".exam-entry").innerText(),/Completa tutte le 15/);await page.locator(".dashboard-management>summary").click();
 const data=await page.evaluate(async()=>{
  const {TOPIC_ORDER,PYTHON_MODULES}=await import("/src/learning/pythonModules.ts");
  const {MISSION_SCENARIOS}=await import("/src/learning/missionContract.ts");
  const {questionsForTopic}=await import("/src/learning/questionBank.ts");
  const {EXTRA_TOPIC_IDS}=await import("/src/learning/pythonModules.ts");
  return TOPIC_ORDER.map(topic=>({topic,world:MISSION_SCENARIOS[topic].worldId,questions:questionsForTopic(topic,0,0),practice:EXTRA_TOPIC_IDS.includes(topic)?PYTHON_MODULES[topic].practices(0):null}));
 });
 await click("Inizia senza test →");
 for(const [index,m] of data.entries()){
  await stage("0/5");
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),m.world);
  await click("Ho capito, iniziamo");await click("Vai alla lezione");await stage("1/5");
  await click("Ho imparato la lezione");await click("Vai alla verifica");await stage("2/5");
  if(index===0){
   // A correct last answer must still trigger a loss at the failed overall score.
   for(const [i,q] of m.questions.entries()){
    await page.locator(".quiz-option").nth(i<3?(q.correctIndex+1)%4:q.correctIndex).click();
    await page.locator(".quiz-next").click();
   }
   await page.getByText("VERIFICA NON SUPERATA · 17/20",{exact:true}).waitFor();
   await page.locator('.game-host canvas[data-reaction="loss"]').waitFor();
   await shot("failed-quiz");
   await click("Ripeti con 20 esercizi differenti");
   m.questions=await page.evaluate(async()=>{const {questionsForTopic}=await import("/src/learning/questionBank.ts");return questionsForTopic("variables",0,1);});
  }
  for(const q of m.questions){
   await page.locator(".quiz-option").nth(q.correctIndex).click();
   await page.getByText("RISPOSTA CORRETTA",{exact:true}).waitFor();
   await page.locator(".quiz-next").click();
  }
  await click("Vai al laboratorio");await stage("3/5");
  await assemble();await click("▶ Esegui e verifica codice");
  await page.getByRole("button",{name:"Ho imparato il codice →",exact:true}).waitFor();
  await click("Ho imparato il codice →");await stage("4/5");
  const editor=page.getByRole("textbox",{name:"Scrivi autonomamente il programma Python"});
  assert.equal(await editor.inputValue(),"");
  if(m.topic==="conditions"){
   await editor.fill("soglia = 4\nif soglia < 4:\n    print('RIORDINA')\nelse:\n    print('OK')");
   await click("▶ Esegui e verifica");
   await page.getByText("Test eseguiti: 2/4 superati",{exact:true}).waitFor();
   await page.getByText("Caso 1 · Non superato",{exact:false}).waitFor();
   await editor.fill("if quantita < 4:\n    print('RIORDINA'\nelse:\n    print('OK')");
   await click("▶ Esegui e verifica");
   await page.getByText("Test eseguiti: 0/4 superati",{exact:true}).waitFor();
   await page.getByText("SyntaxError",{exact:false}).first().waitFor();
   await editor.fill(legacy.conditions.autonomous);
   await click("▶ Esegui e verifica");
   await page.getByText("Test eseguiti: 4/4 superati",{exact:true}).waitFor();
  }else await editor.fill(m.practice?m.practice.autonomous.solution:legacy[m.topic].autonomous);
  if(m.topic!=="conditions")await click("▶ Esegui e verifica");await click("Vai al Mini-Boss");await stage("5/5");
  await page.getByRole("textbox",{name:"Codice Python per il mini-Boss"}).fill(m.practice?m.practice.boss.solution:legacy[m.topic].boss);
  await click("▶ Esegui mini-Boss");
  if(index===2){
   const evo=page.getByRole("dialog",{name:"Evoluzione personaggio"});await evo.waitFor();
   assert.equal(await evo.getAttribute("data-from"),"1");assert.equal(await evo.getAttribute("data-to"),"2");
   assert.equal(await page.locator(".game-host canvas").getAttribute("data-evolution"),"2");
   await evo.waitFor({state:"hidden"});
  }
  await page.getByRole("heading",{name:"VITTORIA!",exact:true}).waitFor();
  assert.match(await page.getByRole("region",{name:"Ricompensa missione"}).innerText(),/100 XP/);
  const mark=await page.evaluate(topic=>JSON.parse(localStorage.getItem(topic==="variables"?"code-quest:variables-mission:v3":"code-quest:"+topic+"-mission:v1")),m.topic);
  assert.equal(mark.bossDone,true);assert.equal(mark.quizScore,20);
  await shot(String(index+1).padStart(2,"0")+"-"+m.topic);
  console.log("PASS full mission",index+1,m.topic,m.world,"20/20, lab, autonomous code, mini-Boss, saved reward");
  if(m.topic==="conditions"){
   await click("Prossima missione: Cicli →");
  }else if(m.topic==="project")await click("Affronta l’esame finale →");
  else await page.locator(".reward-next").click();
 }
 await click("Inizia esame finale →");
 let first;
 for(const attempt of [0,1]){
  const questions=await page.evaluate(async n=>{const {examQuestions}=await import("/src/learning/finalExamLogic.ts");return examQuestions(n);},attempt);
  if(attempt===0)first=questions;else assert.notDeepEqual(questions,first);
  for(const [i,q] of questions.entries()){
   const wrong=attempt===0&&i<4;
   await page.locator(".exam-question-card .quiz-option").nth(wrong?(q.correctIndex+1)%4:q.correctIndex).click();
  }
  if(attempt===0){
   await page.getByText("TEORIA DA RIPETERE · 26/30",{exact:true}).waitFor();
   await page.locator('.failure-character canvas[data-reaction="loss"]').waitFor();
   await shot("failed-theory");
   assert.equal(await page.getByRole("textbox",{name:"Codice per l’esame finale"}).count(),0);
   await click("Consulta correzioni e spiegazioni");
   assert.equal(await page.locator(".exam-review .teaching-block").count(),30);
   await click("Riprova l'esame con nuove domande →");
  }
 }
 await page.getByText("TEORIA SUPERATA · 30/30",{exact:true}).waitFor();
 const finalEditor=page.getByRole("textbox",{name:"Codice per l’esame finale"});
 // Deliberately fail code once, then submit actual solution against ten CSV cases.
 await finalEditor.fill("print('ERRATO')");await click("▶ Verifica esame finale");
 await page.getByRole("alert").filter({hasText:"Controlla il codice"}).waitFor();
 await page.locator('.failure-character canvas[data-reaction="loss"]').waitFor();
 await shot("failed-practice");
 assert.equal(await page.evaluate(()=>localStorage.getItem("code-quest:python-final:v1:nerd")),null);
 const solution=await page.evaluate(async()=>{const {finalPractice}=await import("/src/learning/finalExamLogic.ts");return finalPractice(1).solution;});
 await finalEditor.fill(solution);await click("▶ Verifica esame finale");
 await page.getByRole("heading",{name:"ESAME SUPERATO!",exact:true}).waitFor();
 await shot("certificate");
 await click("Torna al menu corsi");
 const inv=page.getByRole("region",{name:"Progressi e inventario"});
 assert.match(await inv.innerText(),/1750 XP/);assert.match(await inv.innerText(),/5\/5/);assert.match(await inv.innerText(),/16 oggetti/);
 await page.reload();await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-last").click();await page.getByRole("heading",{name:"ESAME SUPERATO!",exact:true}).waitFor();await click("Torna al menu corsi");
 assert.match(await page.getByRole("region",{name:"Progressi e inventario"}).innerText(),/1750 XP/);
 await page.locator(".dashboard-management>summary").click();await click("Rivedi attestato");await page.getByRole("heading",{name:"ESAME SUPERATO!",exact:true}).waitFor();

 await click("Torna al menu corsi");
 const extension=await page.evaluate(async()=>{
  const {ADVANCED_TOPIC_IDS,ADVANCED_MODULES}=await import("/src/learning/advancedModules.ts");
  const {questionsForTopic}=await import("/src/learning/questionBank.ts");
  const {tierForCompletion}=await import("/src/learning/tierExamRules.ts");
  return ADVANCED_TOPIC_IDS.map(topic=>({topic,name:ADVANCED_MODULES[topic].name,world:ADVANCED_MODULES[topic].worldId,questions:questionsForTopic(topic,0,0),practice:ADVANCED_MODULES[topic].practices(0),tier:tierForCompletion(topic)??null}));
 });
 async function passTier(tier){
  await click("Inizia esame finale →");
  const exam=await page.evaluate(async t=>{
   const {tierQuestions,tierPractice}=await import("/src/learning/tierExamLogic.ts");
   return {questions:tierQuestions(t,0),solution:tierPractice(t,0).solution};
  },tier);
  for(const q of exam.questions)await page.locator(".exam-question-card .quiz-option").nth(q.correctIndex).click();
  await page.getByText("TEORIA SUPERATA · "+exam.questions.length+"/"+exam.questions.length,{exact:true}).waitFor();
  await page.getByRole("textbox",{name:"Codice per l’esame finale"}).fill(exam.solution);
  await click("▶ Verifica esame finale");
  await page.getByRole("heading",{name:"ESAME SUPERATO!",exact:true}).waitFor();
  await shot("tier-"+tier);
  assert.ok(await page.evaluate(t=>localStorage.getItem("code-quest:python-tier:v1:"+t+":nerd"),tier));
  await click("Torna al menu corsi");
  console.log("PASS tier",tier);
 }
 for(const [index,m] of extension.entries()){
  if(index===0||extension[index-1].tier){
   await page.locator(".dashboard-management>summary").click();await page.locator(".course-mission-row").filter({has:page.getByText(m.name,{exact:true})}).getByRole("button",{name:"Inizia →",exact:true}).click();
  }
  await stage("0/5");
  assert.equal(await page.locator(".game-host").getAttribute("data-world"),m.world);
  await click("Ho capito, iniziamo");await click("Vai alla lezione");await stage("1/5");
  await click("Ho imparato la lezione");await click("Vai alla verifica");await stage("2/5");
  for(const q of m.questions){
   await page.locator(".quiz-option").nth(q.correctIndex).click();
   await page.getByText("RISPOSTA CORRETTA",{exact:true}).waitFor();
   await page.locator(".quiz-next").click();
  }
  await click("Vai al laboratorio");await stage("3/5");
  await assemble();await click("▶ Esegui e verifica codice");
  await click("Ho imparato il codice →");await stage("4/5");
  await page.getByRole("textbox",{name:"Scrivi autonomamente il programma Python"}).fill(m.practice.autonomous.solution);
  await click("▶ Esegui e verifica");await click("Vai al Mini-Boss");await stage("5/5");
  await page.getByRole("textbox",{name:"Codice Python per il mini-Boss"}).fill(m.practice.boss.solution);
  await click("▶ Esegui mini-Boss");await page.getByRole("heading",{name:"VITTORIA!",exact:true}).waitFor();
  assert.match(await page.getByRole("region",{name:"Ricompensa missione"}).innerText(),/100 XP/);
  const mark=await page.evaluate(topic=>JSON.parse(localStorage.getItem("code-quest:"+topic+"-mission:v1")),m.topic);
  assert.equal(mark.bossDone,true);assert.equal(mark.quizScore,20);
  await shot("extension-"+m.topic);
  console.log("PASS extension mission",m.topic);
  await page.locator(".reward-next").click();
  if(m.tier)await passTier(m.tier);
 }
 await page.locator(".dashboard-management>summary").click();await page.locator(".tier-exam-entry").filter({hasText:"Esame generale Python"}).getByRole("button",{name:"Inizia esame →"}).click();
 await passTier("general");
 assert.match(await page.getByRole("region",{name:"Progressi e inventario"}).innerText(),/Maestro Matrix/);
 await page.locator(".dashboard-resume").click();
 await page.getByRole("textbox",{name:"Codice per il Boss finale"}).fill(terminal);
 await page.reload();await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-resume").click();
 assert.equal(await page.getByRole("textbox",{name:"Codice per il Boss finale"}).inputValue(),terminal);
 await click("▶ Affronta il Boss finale");
 await page.getByRole("heading",{name:"BOSS SCONFITTO!",exact:true}).waitFor();
 await page.reload();await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-last").click();
 await page.getByRole("heading",{name:"BOSS SCONFITTO!",exact:true}).waitFor();
 assert.equal(errors.length,0,errors.join("\n"));
 console.log("PASS COMPLETE PYTHON",mobile?"mobile":"desktop","31/31 missions, five exams, real practical code, cumulative rewards and saved certificates.");
}catch(error){await shot("failure").catch(()=>{});console.error("Page errors:",errors);throw error;}
finally{await browser.close();}



