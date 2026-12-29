import assert from "node:assert/strict";
import {chromium} from "playwright";
import {mkdir} from "node:fs/promises";
await mkdir("responsive-artifacts",{recursive:true});
const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
for(const [width,height] of [[360,640],[1366,850]]){
 const page=await browser.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600,reducedMotion:"reduce"});
 page.setDefaultTimeout(45000);
 const click=name=>page.getByRole("button",{name,exact:typeof name==="string"}).click();
 const stage=label=>page.locator(".mission-stage").filter({hasText:label}).waitFor();
 try{
  await page.goto(process.env.SMOKE_URL||"http://127.0.0.1:4173/");
  const home=page.getByRole("main",{name:"Menu principale"});
  await home.waitFor();
  assert.equal(await page.locator(".intro-screen img").getAttribute("alt"),"LUCIDEAS Solutions");
  assert.ok(await page.getByRole("button",{name:/^CONTINUA/}).isDisabled());
  await page.waitForFunction(()=>!document.querySelector(".intro-screen").classList.contains("is-visible"));
  await page.screenshot({path:"responsive-artifacts/menu-"+width+".png"});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await click(/IMPOSTAZIONI/);
  const control=page.getByRole("checkbox");
  await control.check();assert.equal(await page.evaluate(()=>localStorage.getItem("code-quest:reduced-motion:v1")),"true");
  await click("← Menu principale");
  await click(/ESPLORA IL MONDO/);await page.getByRole("heading",{name:"MAPPA PYTHON"}).waitFor();await click("← Menu principale");
  await click(/I MIEI CORSI/);await page.getByRole("main",{name:"I miei corsi"}).waitFor();assert.equal(await page.locator(".academy-course").count(),7);assert.equal(await page.locator(".academy-playable").count(),2);assert.equal(await page.locator(".academy-locked").count(),5);await page.getByRole("button",{name:"Python · Inizia corso"}).click();await page.getByRole("heading",{name:"Il tuo percorso"}).waitFor();await click("← Menu principale");
  await click(/I TUOI TRAGUARDI/);await page.getByRole("region",{name:"Progressi e inventario"}).waitFor();await click("← Menu principale");
  await click(/PERSONAGGI/);await page.getByRole("button",{name:/La Hacker/}).click();
  await page.getByRole("heading",{name:"Il tuo percorso"}).waitFor();assert.equal(await page.locator(".dashboard-management").getAttribute("open"),null);assert.ok(!(await page.getByRole("button",{name:"Conferma e continua →"}).count()));await click("Fai il test di livello");await click("B 10");await page.getByText("RISPOSTA CORRETTA",{exact:true}).waitFor();
  await page.reload();await click(/^CONTINUA/);await page.getByText("RISPOSTA CORRETTA",{exact:true}).waitFor();
  await click("← Menu corsi");await click("Inizia senza test →");await stage("0/5");
  await click("Ho capito, iniziamo");await click("Vai alla lezione");await stage("1/5");
  await click("Ho imparato la lezione");await click("Vai alla verifica");await stage("2/5");
  await page.locator(".quiz-option").nth(0).click();await page.locator(".quiz-next").waitFor();
  const question=await page.locator(".quiz-question").innerText();
  await page.reload();await click(/^CONTINUA/);await page.locator(".dashboard-resume").click();await stage("2/5");await page.locator(".quiz-next").waitFor();
  assert.equal(await page.locator(".quiz-question").innerText(),question);
  await click("Prossimo esercizio");assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("code-quest:course:v1:hacker:python:checkpoint")).course),"python");
  await click("Menu corsi");await click("I miei corsi");await page.getByRole("main",{name:"I miei corsi"}).waitFor();assert.match(await page.getByRole("button",{name:"Python · Prosegui corso"}).innerText(),/Verifica/);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.screenshot({path:"responsive-artifacts/academy-"+width+".png"});await page.getByRole("button",{name:"Python · Prosegui corso"}).click();await click("← Menu principale");await click(/PERSONAGGI/);await page.getByRole("button",{name:/Il Nerd/}).click();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("code-quest:variables-mission:v3:hacker")).lessonDone),true);
  assert.equal(await page.evaluate(()=>localStorage.getItem("code-quest:variables-mission:v3")),null);
  await click("← Menu principale");await click(/^CONTINUA/);await page.locator(".dashboard-resume").click();await stage("2/5");assert.match(await page.locator(".quiz-progress-header").innerText(),/ESERCIZIO 2\s*\/\s*20/);
  console.log("PASS startup, menu, settings, character selection, test resume, quiz feedback resume and non-destructive new mission",width,height);
 }catch(e){await page.screenshot({path:"responsive-artifacts/menu-failure-"+width+".png"}).catch(()=>{});throw e;}finally{await page.close();}
}
await browser.close();
