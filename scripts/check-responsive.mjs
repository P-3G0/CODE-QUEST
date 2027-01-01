// Run against npm run dev -- --host 127.0.0.1 --port 4173.
// Chromium, via Playwright installed only in the CI smoke-test job.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const output = "responsive-artifacts";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless:true, executablePath:process.env.CQ_CHROMIUM_PATH||undefined, args:["--enable-unsafe-swiftshader"] });
const url = process.env.SMOKE_URL || "http://127.0.0.1:4173/";
const rect = (el) => {const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height};};
async function visibleIn(loc, panel) {
  const box=await loc.boundingBox(), bounds=await panel.boundingBox();
  assert.ok(box && bounds && box.y >= bounds.y-2 && box.y+box.height <= bounds.y+bounds.height+2,
    "Expected visible within the activity viewport: "+(await loc.innerText()));
}
try {
  for (const [width,height] of [[390,720],[360,640],[1366,850]]) {
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1, isMobile:width<600,hasTouch:width<600});
    await page.addInitScript(()=>{
      localStorage.setItem("code-quest:variables-mission:v3",JSON.stringify({run:0,briefingDone:true,lessonDone:true,xp:25}));
      localStorage.setItem("code-quest:supermarket:active-scene:v3","2");
    });
    try {
      await page.goto(url);
      await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-resume").click();
      const panel=page.locator(".scene-activity");
      const scene=page.locator(".scene-visual");
      const question=page.locator(".quiz-question");
      await question.waitFor({timeout:30000});
      assert.equal(await page.locator(".scene-route").count(),0);
      assert.equal(await page.locator(".scene-total").count(),0);
      assert.equal(await page.locator(".mission-footer").count(),0);
      const before=await scene.evaluate(rect);
      const activity=await panel.evaluate(rect);
      assert.ok(before.height>100 && before.bottom<=height+1,"Scene must fit viewport");
      if(width<600)assert.ok(before.bottom<=activity.top+1,"Scene above activity");
      else assert.ok(before.right<=activity.left+1,"Scene to the left of activity");
      assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=window.innerHeight+2),"No document scrolling");
      await visibleIn(question,panel);
      for(const option of await page.locator(".quiz-option").all())await visibleIn(option,panel);
      await page.screenshot({path:output+"/"+width+"-question.png"});
      // First variable question: choose a wrong answer, then review and return.
      const correct=await page.evaluate(async()=>{const {questionsForTopic}=await import("/src/learning/questionBank.ts");return questionsForTopic("variables",0,0)[0].correctIndex;});
      await page.locator(".quiz-option").nth((correct+1)%4).click();
      await page.getByText("RISPOSTA ERRATA",{exact:true}).waitFor();
      await visibleIn(page.locator(".quiz-status"),panel);
      await panel.evaluate(el=>{el.scrollTop=el.scrollHeight;});
      const after=await scene.evaluate(rect);
      assert.ok(Math.abs(before.top-after.top)<2 && Math.abs(before.bottom-after.bottom)<2,"Scene must not move during feedback scroll");
      assert.equal(await page.evaluate(()=>window.scrollY),0);
      await visibleIn(question,panel);
      await visibleIn(page.getByRole("button",{name:"Prossimo esercizio"}),panel);
      await page.screenshot({path:output+"/"+width+"-feedback.png"});
      await page.getByRole("button",{name:"Prossimo esercizio"}).click();
      await visibleIn(question,panel);
      await page.locator(".quiz-review-menu summary").click();
      await page.getByRole("button",{name:"Ripassa Variabili"}).click();
      const typeCards=page.locator(".data-type-card");
      await typeCards.first().waitFor();
      assert.equal(await typeCards.count(),4);
      for(const type of ["str","int","float","bool"])assert.ok((await typeCards.allTextContents()).some(t=>t.includes(type)));
      await typeCards.first().scrollIntoViewIfNeeded();
      await page.screenshot({path:output+"/"+width+"-lesson-types.png"});
      await typeCards.last().scrollIntoViewIfNeeded();
      const lessonScene=await scene.evaluate(rect);
      assert.ok(Math.abs(before.top-lessonScene.top)<2 && Math.abs(before.bottom-lessonScene.bottom)<2,"Scene fixed while reviewing lesson");
      await page.getByRole("button",{name:"← Torna alla sfida"}).click();
      await question.waitFor();
      assert.match(await page.locator(".quiz-progress-header").innerText(),/ESERCIZIO 2\s*\/\s*20/);
      console.log("PASS responsive mission "+width+"×"+height+" (scene fixed, options, feedback, review)");
      // Diagnostic assessment uses the same fixed stage and compact question.
      await page.getByRole("button",{name:"Menu corsi"}).click();
      await page.getByRole("button",{name:"Fai il test di livello"}).click();
      const assessment=page.locator(".placement-activity");
      await page.getByRole("button",{name:"B 10"}).click();
      await page.getByText("RISPOSTA CORRETTA",{exact:true}).waitFor();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=window.innerHeight+2),"No document scrolling in test");
      await visibleIn(page.locator(".quiz-status"),assessment);
      await assessment.evaluate(el=>{el.scrollTop=el.scrollHeight;});
      await visibleIn(page.getByRole("button",{name:"Prossima domanda"}),assessment);
      await page.screenshot({path:output+"/"+width+"-placement.png"});
      // Finish with a correct last answer but an insufficient overall score.
      const placement=await page.evaluate(async()=>{const {PLACEMENT_QUESTIONS}=await import("/src/learning/placement.ts");return PLACEMENT_QUESTIONS;});
      await page.locator(".quiz-next").click();
      for(const [i,q] of placement.medium.entries()){
        if(i===0)continue;
        await page.locator(".quiz-option").nth(i<=3?(q.correct+1)%3:q.correct).click();
        await page.locator(".quiz-next").click();
      }
      await page.getByRole("heading",{name:"7/10 · Valutiamo le basi"}).waitFor();
      await page.locator('.placement-character canvas[data-reaction="loss"]').waitFor();
      await page.getByRole("button",{name:"Continua con Spegni e riavvia"}).click();
      for(const [i,q] of placement.basic.entries()){
        await page.locator(".quiz-option").nth(i<2?(q.correct+1)%3:q.correct).click();
        await page.locator(".quiz-next").click();
      }
      await page.getByText("TEST NON SUPERATO · 8/10",{exact:true}).waitFor();
      await page.locator('.placement-character canvas[data-reaction="loss"]').waitFor();
      await page.screenshot({path:output+"/"+width+"-placement-defeat.png"});
      await page.getByRole("button",{name:"Torna al menu corsi",exact:true}).click();
      console.log("PASS responsive placement "+width+"×"+height);
    } catch(error) {
      await page.screenshot({path:output+"/"+width+"-failure.png"}).catch(()=>{});
      throw error;
    } finally {await page.close();}
  }
  for(const [width,height] of [[390,720],[360,640],[1366,850]]) {
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:width<600,hasTouch:width<600});
    await page.addInitScript(()=>{
      localStorage.setItem("code-quest:variables-mission:v3",JSON.stringify({run:0,briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,xp:65}));
      localStorage.setItem("code-quest:supermarket:active-scene:v3","4");
    });
    try {
      await page.goto(url);
      await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-resume").click();
      const brief=page.locator(".exercise-brief");
      await brief.waitFor({timeout:30000});
      for(const title of ["Dati disponibili","Cosa devi fare","Output richiesto","Verifica e vincoli"])assert.ok((await brief.innerText()).includes(title));
      const scene=page.locator(".scene-visual");
      const before=await scene.evaluate(rect);
      const reviewNav=page.getByRole("navigation",{name:"Consulta le lezioni"});
      assert.equal(await reviewNav.getByRole("button").count(),3);
      if(width<600){
        const nav=await reviewNav.evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth,buttons:[...el.querySelectorAll("button")].map(b=>{const r=b.getBoundingClientRect();return {top:r.top,height:r.height,text:b.innerText};})}));
        assert.ok(nav.scrollWidth<=nav.width+1,"Review shortcuts fit the viewport");
        assert.ok(nav.buttons.every(b=>Math.abs(b.top-nav.buttons[0].top)<2&&b.height>=44),"Review shortcuts on one touch-friendly row");
        assert.deepEqual(nav.buttons.map(b=>b.text),["Briefing","Ripassa","Metodo"]);
        const positions=await brief.evaluate(el=>{const guide=el.querySelector(".variable-guide").getBoundingClientRect(),editor=el.parentElement.querySelector(".python-editor-shell").getBoundingClientRect(),checks=el.querySelector(".teaching-check").getBoundingClientRect();return {guideTop:guide.top,guideBottom:guide.bottom,editorTop:editor.top,checksBottom:checks.bottom};});
        assert.ok(positions.guideTop>=positions.checksBottom-1,"Variables follow all the instructions on mobile");
        assert.ok(positions.editorTop>=positions.guideBottom-1&&positions.editorTop-positions.guideBottom<=32,"Variables immediately before the writing tools");
      } else {
        const labels=await reviewNav.getByRole("button").allTextContents();
        assert.ok(labels[1].includes("Ripassa Variabili")&&labels[2].includes("Dal problema al codice"),"Desktop retains complete labels");
      }
      await page.screenshot({path:output+"/"+width+"-writing-brief.png"});
      const editor=page.getByRole("textbox",{name:"Scrivi autonomamente il programma Python"});
      await editor.scrollIntoViewIfNeeded();
      await visibleIn(editor,page.locator(".scene-activity"));
      assert.equal(await editor.inputValue(),"");
      await editor.fill("if quantita < 4:");
      await editor.evaluate(el=>el.setSelectionRange(el.value.length,el.value.length));
      await page.getByRole("button",{name:"Nuova riga con rientro automatico"}).click();
      assert.equal(await editor.inputValue(),"if quantita < 4:\n    ");
      await page.getByRole("button",{name:"Riduci rientro di 4 spazi"}).click();
      assert.equal(await editor.inputValue(),"if quantita < 4:\n");
      await page.getByRole("button",{name:"Aumenta rientro di 4 spazi"}).click();
      assert.equal(await editor.inputValue(),"if quantita < 4:\n    ");
      if(width>=600){
        await editor.press("Shift+Tab");
        assert.equal(await editor.inputValue(),"if quantita < 4:\n");
        await editor.press("Tab");
        assert.equal(await editor.inputValue(),"if quantita < 4:\n    ");
      }
      await editor.fill("bozza = 42");
      await page.reload();await page.getByRole("button",{name:/^CONTINUA/}).click();await page.locator(".dashboard-resume").click();
      await editor.waitFor();assert.equal(await editor.inputValue(),"bozza = 42");
      const after=await scene.evaluate(rect);
      assert.ok(Math.abs(before.top-after.top)<2 && Math.abs(before.bottom-after.bottom)<2,"Scene fixed beside editor");
      await page.screenshot({path:output+"/"+width+"-writing-editor.png"});
      console.log("PASS structured writing brief "+width+"×"+height);
    } catch(error) {
      await page.screenshot({path:output+"/"+width+"-writing-failure.png"}).catch(()=>{});
      throw error;
    } finally {await page.close();}
  }
  // Lord Python: real sprites, all five art files, and a touch-safe arena.
  for(const [width,height] of [[390,720],[1366,850]]){
    const lordPage=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:width<600,hasTouch:width<600});
    try{
      await lordPage.goto(url);
      await lordPage.evaluate(async()=>{
        const {missionStorageKey}=await import("/src/learning/VariablesMission.tsx");
        const {ALL_TOPIC_ORDER}=await import("/src/learning/pythonModules.ts");
        const {saveDestination}=await import("/src/game/navigation.ts");
        for(const topic of ALL_TOPIC_ORDER.slice(0,5))localStorage.setItem(missionStorageKey("nerd",topic),JSON.stringify({run:0,briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,autonomousDone:true,bossDone:true,xp:100}));
        saveDestination({character:"nerd",kind:"lord-python",encounter:1});
      });
      await lordPage.reload();
      await lordPage.getByRole("button",{name:/^CONTINUA/}).click();await lordPage.locator(".dashboard-resume").click();
      const sprite=lordPage.locator(".lord-sprite");
      await sprite.waitFor();
      assert.equal(await sprite.getAttribute("data-form"),"1");
      assert.equal(await sprite.getAttribute("data-pose"),"idle");
      const dims=await lordPage.evaluate(async()=>{
        const {lordAtlasFile,lordArenaFile}=await import("/src/game/lordPythonArt.ts");
        return await Promise.all([1,2,3,4,5].map(lordAtlasFile).concat(lordArenaFile).map(path=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve([img.naturalWidth,img.naturalHeight]);img.onerror=reject;img.src="/"+path;})));
      });
      assert.deepEqual(dims,[[1280,320],[1280,320],[1280,320],[1280,320],[1280,320],[1280,720]]);
      const correct=await lordPage.evaluate(async()=>{const {lordQuestions}=await import("/src/learning/lordPythonQuiz.ts");return lordQuestions(1,0)[0].correctIndex;});
      await lordPage.locator(".quiz-option").nth((correct+1)%4).click();
      assert.equal(await sprite.getAttribute("data-pose"),"triumph");
      await lordPage.locator(".quiz-next").click();
      assert.equal(await sprite.getAttribute("data-pose"),"idle");
      await lordPage.locator(".lord-arena .scene-dialogue").waitFor();
      assert.equal(await lordPage.locator(".dialogue-header strong").innerText(),"Lord Python");
      await lordPage.getByRole("button",{name:"Nascondi dialogo"}).click();
      await lordPage.getByRole("button",{name:/Riapri dialogo/}).click();
      const hero=await lordPage.locator(".lord-hero").boundingBox(),boss=await sprite.boundingBox();
      assert.ok(hero&&boss&&Math.abs(hero.y+hero.height-boss.y-boss.height)<2,"Characters stand on the same floor baseline");
      assert.ok(await lordPage.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),"No horizontal overflow in Lord Python arena");
      await lordPage.screenshot({path:output+"/"+width+"-lord-python.png"});
      console.log("PASS Lord Python sprites and responsive arena "+width+"×"+height);
    }finally{await lordPage.close();}
  }
  // A legacy Python quiz keeps the question and feedback above the optional restart.
  for(const [width,height] of [[390,720],[1366,850]]) {
    const legacy=await browser.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600,reducedMotion:"reduce"});
    try {
      await legacy.addInitScript(()=>{
        localStorage.setItem("code-quest:variables-mission:v3",JSON.stringify({run:0,briefingDone:true,lessonDone:true,xp:25}));
        localStorage.setItem("code-quest:supermarket:active-scene:v3","2");
        localStorage.setItem("code-quest:variables-mission:v3:draft",JSON.stringify({run:0,guidedCode:"",autonomousCode:"",bossCode:"",quizAttempt:0,quizVersion:2,quizIndex:0,answers:[0],feedback:true,quizScore:null}));
      });
      await legacy.goto(url);
      await legacy.getByRole("button",{name:/^CONTINUA/}).click();await legacy.locator(".dashboard-resume").click();
      const notice=legacy.locator(".quiz-bank-notice");
      await notice.waitFor();
      assert.equal(await legacy.locator(".quiz-next").evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector(".quiz-bank-notice"))&Node.DOCUMENT_POSITION_FOLLOWING)),true,"Optional update notice follows feedback and next button");
      await visibleIn(legacy.locator(".quiz-question"),legacy.locator(".scene-activity"));
      await legacy.getByRole("button",{name:"Prossimo esercizio"}).click();
      assert.match(await legacy.locator(".quiz-progress-header").innerText(),/ESERCIZIO 2\s*\/\s*20/);
      assert.equal(await notice.count(),1,"Continuing preserves the old quiz");
      await notice.getByRole("button",{name:"Ricomincia solo la verifica"}).click();
      await notice.waitFor({state:"detached"});
      assert.match(await legacy.locator(".quiz-progress-header").innerText(),/ESERCIZIO 1\s*\/\s*20/);
      const saved=await legacy.evaluate(()=>JSON.parse(localStorage.getItem("code-quest:variables-mission:v3")));
      assert.equal(saved.lessonDone,true);assert.equal(saved.run,0);assert.equal(saved.xp,25);
      console.log("PASS legacy Python quiz notice footer",width);
    } finally {await legacy.close();}
  }
  // The new official catalogue includes 47 worlds, including 12 SQL and 4 unassigned worlds.
  const page=await browser.newPage({viewport:{width:390,height:720},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  try {
    await page.goto(url);
    await page.getByRole("button",{name:/PERSONAGGI/}).click();
    await page.getByRole("button",{name:/Il Nerd/}).click();
    await page.getByRole("button",{name:"ESPLORA LE AMBIENTAZIONI"}).click();
    const catalogue=page.getByRole("combobox",{name:"Ambiente"});
    assert.equal(await catalogue.locator("option").count(),47);
    await page.locator(".world-stage img").waitFor();
    assert.equal(await catalogue.inputValue(),"supermarket");
    assert.equal(await page.locator(".world-card.is-unassigned").count(),4);
    assert.equal(await page.locator(".world-card.is-sql").count(),12);
    assert.equal(await page.locator(".world-card.is-ready").count(),31);
    await catalogue.selectOption("base-militare");
    await page.locator(".future-banner").waitFor();
    assert.match(await page.locator(".game-heading h2").innerText(),/Base Militare/);
    await page.getByRole("img",{name:"Iris · Addetta alla logistica",exact:true}).waitFor();
    assert.equal(await page.getByRole("button",{name:"Entra nella missione →"}).count(),0);
    await page.getByRole("button",{name:"Mini-Boss",exact:true}).click();
    await page.getByRole("img",{name:"Il Generale Timbro",exact:true}).waitFor();
    await catalogue.selectOption("laboratorio-di-dentiere");
    await page.getByRole("img",{name:"Nora · Odontotecnica",exact:true}).waitFor();
    await page.getByRole("button",{name:"Mini-Boss",exact:true}).click();
    await page.getByRole("img",{name:"Il Dentierone",exact:true}).waitFor();
    assert.match(await page.locator(".game-heading h2").innerText(),/Laboratorio Di Dentiere/);
    assert.match(await page.locator(".world-encounter").getAttribute("style"),/testing\/boss-v2.webp/);
    await catalogue.selectOption("outlet-natale-estivo");
    await page.getByRole("button",{name:"Mini-Boss",exact:true}).click();
    await page.getByRole("img",{name:"Babbo Natale Meccanico",exact:true}).waitFor();
    assert.equal(await page.locator(".world-encounter").count(),1);
    await catalogue.selectOption("supermarket");
    await page.locator(".world-stage img").waitFor();
    await page.screenshot({path:output+"/new-world-catalog.png"});
    console.log("PASS official 47-world roadmap, unassigned art preview, and no new playable mission.");
  } finally {await page.close();}
} finally {await browser.close();}

// The unassigned scene pack must remain preview-only and keep all 32 actors distinct.
await import("./check-future-worlds.mjs");


