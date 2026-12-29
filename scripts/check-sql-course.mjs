import assert from "node:assert/strict";
import {chromium} from "playwright";
import {mkdir} from "node:fs/promises";
await mkdir("responsive-artifacts",{recursive:true});
const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
try{for(const viewport of [{width:390,height:720},{width:1366,height:850}]){
 const page=await browser.newPage({viewport,isMobile:viewport.width<600,hasTouch:viewport.width<600,reducedMotion:"reduce"});page.setDefaultTimeout(60000);
 const click=name=>page.getByRole("button",{name,exact:true}).click();
 await page.goto(process.env.SMOKE_URL||"http://127.0.0.1:4173/");
 await page.getByRole("button",{name:/I MIEI CORSI/}).click();await click("SQL · Inizia corso");await click("Inizia SQL →");
 await page.getByRole("heading",{name:"Museo Dei Fossili Non Del Tutto Morti"}).waitFor();
 await page.locator(".sql-visual .scene-dialogue.dialogue-presenter").waitFor();
 assert.equal(await page.locator(".sql-visual .placement-character strong").count(),0,"No redundant label below hero");
 assert.equal(await page.locator(".sql-npc").evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a),-1,"Presenter faces left toward the hero");
 assert.equal(await page.locator(".dialogue-header strong").innerText(),"Ambra · Paleontologa");
 const bubble=await page.locator(".scene-dialogue").boundingBox(),scene=await page.locator(".sql-visual").boundingBox();assert.ok(bubble&&scene&&bubble.y>=scene.y&&bubble.y+bubble.height<=scene.y+scene.height);
 await page.getByRole("button",{name:"Nascondi dialogo"}).click();await page.getByRole("button",{name:/Riapri dialogo/}).click();
 await click("Ho capito, iniziamo →");await click("Ho imparato la lezione →");
 const first=await page.locator(".quiz-question").innerText();await page.locator(".quiz-option").first().click();await page.locator(".quiz-next").click();
 await click("RICOMINCIA MISSIONE");await click("Annulla");await page.locator(".quiz-question").waitFor();
 await click("RICOMINCIA MISSIONE");await click("Conferma riavvio");await click("Ho capito, iniziamo →");await click("Ho imparato la lezione →");assert.notEqual(await page.locator(".quiz-question").innerText(),first);
 const questions=await page.evaluate(async()=>{const {SQL_MISSIONS,sqlQuestions}=await import("/src/learning/sqlCurriculum.ts");return sqlQuestions(SQL_MISSIONS[0],1);});
 for(const q of questions){await page.locator(".quiz-option").nth(q.correctIndex).click();await page.locator(".quiz-next").click();}
 await page.getByText("VERIFICA SUPERATA · 20/20",{exact:true}).waitFor();await click("Vai al laboratorio →");
 const puzzle=page.getByRole("region",{name:"Ricomponi il codice"});
 await puzzle.waitFor();assert.equal(await page.locator("#sql-editor").count(),0);
 await puzzle.getByRole("button",{name:"Porta nell’editor →"}).isDisabled().then(v=>assert.equal(v,true));
 await puzzle.locator('[data-block-id="1"]').click();await puzzle.locator('[data-block-id="2"]').click();
 await puzzle.getByRole("button",{name:"Rimuovi il blocco 2"}).click();
 await page.reload();await page.getByRole("button",{name:/^CONTINUA/}).click();await click("Prosegui il percorso →");
 assert.equal(await puzzle.locator(".puzzle-selected li").count(),1);
 await puzzle.locator('[data-block-id="0"]').click();
 await puzzle.getByRole("button",{name:"Sposta su il blocco 2"}).click();
 await click("Porta nell’editor →");assert.equal(await page.locator("#sql-editor").inputValue(),"SELECT id, nome\nFROM reperti");
 await click("▶ Esegui e verifica query");await page.getByText("QUERY CORRETTA",{exact:true}).waitFor();await click("Ho imparato la query →");
 const editor=page.getByRole("textbox",{name:"Query SQL"});assert.equal(await editor.inputValue(),"");await editor.fill("SELECT id FROM reperti");await click("▶ Esegui e verifica query");await page.getByText("0/4 casi superati",{exact:true}).waitFor();
 await editor.fill("SELECT nome,quantita FROM reperti");await click("▶ Esegui e verifica query");await page.getByText("QUERY CORRETTA",{exact:true}).waitFor();await click("Vai al Mini-Boss →");await page.locator(".sql-visual .scene-dialogue.dialogue-boss").waitFor();assert.equal(await page.locator(".sql-npc").evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a),-1);
 await editor.fill("SELECT id,nome,valore FROM reperti");await page.reload();await page.getByRole("button",{name:/^CONTINUA/}).click();await click("Prosegui il percorso →");
 assert.equal(await editor.inputValue(),"SELECT id,nome,valore FROM reperti");await click("▶ Esegui e verifica query");await page.getByRole("heading",{name:"VITTORIA!"}).waitFor();await page.locator(".victory-banner [data-reward-art=\"sql:select\"]").waitFor();
 const atlasSize=await page.locator(".victory-banner [data-reward-art=\"sql:select\"]").evaluate(el=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve([img.naturalWidth,img.naturalHeight]);img.onerror=reject;img.src=getComputedStyle(el).backgroundImage.slice(5,-2);}));assert.deepEqual(atlasSize,[256,224]);assert.equal(await page.locator(".scene-dialogue").count(),0);
 await click("Prossima missione →");await page.getByText("1/12 missioni · 100 XP SQL",{exact:true}).waitFor();await page.screenshot({path:"responsive-artifacts/sql-"+viewport.width+".png"});
 await page.getByText("Gestisci missioni",{exact:true}).click();await click("ALLENATI");await page.getByText(/ALLENAMENTO/).waitFor();await click("Ho capito, iniziamo →");await click("Torna al percorso");await page.getByText("1/12 missioni · 100 XP SQL",{exact:true}).waitFor();
 await click("I miei corsi");await click("Python · Inizia corso");await page.getByRole("heading",{name:"Il tuo percorso"}).waitFor();assert.match(await page.getByRole("region",{name:"Progressi e inventario"}).innerText(),/100 XP/);
 await page.evaluate(()=>{localStorage.setItem("code-quest:variables-mission:v3",JSON.stringify({run:0,briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,autonomousCodePassed:true,bossDone:true,xp:100}));localStorage.setItem("code-quest:supermarket:active-scene:v3","5");});await page.reload();await page.getByRole("button",{name:/I MIEI CORSI/}).click();await click("Python · Prosegui corso");
 await page.getByText("Gestisci missioni",{exact:true}).click();const saved=await page.evaluate(()=>localStorage.getItem("code-quest:variables-mission:v3"));await click("ALLENATI");await page.getByText(/PYTHON · ALLENAMENTO/).waitFor();await page.getByRole("button",{name:"Ho capito, iniziamo",exact:true}).waitFor();await click("RICOMINCIA MISSIONE");await click("Conferma riavvio");await page.getByRole("button",{name:"Ho capito, iniziamo",exact:true}).waitFor();await click("Torna al percorso");assert.equal(await page.evaluate(()=>localStorage.getItem("code-quest:variables-mission:v3")),saved);
 await click("I miei corsi");await click("SQL · Prosegui corso");await page.getByText("1/12 missioni · 100 XP SQL",{exact:true}).waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.close();
 console.log("PASS SQL real SQLite, incorrect/retry, exact draft, global XP and independent course",viewport.width);
}}finally{await browser.close();}

