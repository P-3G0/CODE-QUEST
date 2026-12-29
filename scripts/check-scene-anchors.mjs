import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
const url=process.env.SMOKE_URL||'http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true,executablePath:process.env.CQ_CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader','--no-sandbox','--disable-dev-shm-usage']});
const out='scene-anchor-artifacts';await mkdir(out,{recursive:true});
function grounded(s){assert.ok(Math.abs(s.hero.y-s.placement.floorY)<.01);assert.ok(Math.abs(s.hero.x-s.placement.x)<.01);for(const n of [s.boss,s.customer]){assert.ok(Math.abs(n.y-s.placement.floorY)<.01);assert.ok(Math.abs(n.x-s.placement.targetX)<.01);}}
try{
 for(const [device,width,height] of [['desktop',1366,850],['mobile',390,720]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:device==='mobile',hasTouch:device==='mobile',deviceScaleFactor:1,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url+'scripts/scene-anchor-harness.html');await page.waitForFunction(()=>window.qa);
  const topics=await page.evaluate(()=>qa.topics);assert.equal(topics.length,31);
  // Check decoded idle-frame pixels as well as file paths, so renaming a reused
  // sprite cannot bypass the unique character regression.
  const unique=await page.evaluate(async()=>{
   const {MISSION_SCENARIOS}=await import('/src/learning/missionContract.ts');
   const actors=Object.values(MISSION_SCENARIOS).flatMap(s=>[s.presenter,s.miniBoss]);
   const paths=new Set(),hashes=new Set(),idleHashes=new Set();
   const hex=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');
   for(const a of actors){
    paths.add(a.atlas);const response=await fetch('/assets/characters/'+a.atlas);if(!response.ok)throw Error('Missing '+a.atlas);const data=await response.arrayBuffer();hashes.add(await hex(data));
    const im=await createImageBitmap(new Blob([data]));if(im.width*im.height!==4*a.frameSize*a.frameSize)throw Error('Invalid atlas '+a.atlas);
    const canvas=document.createElement('canvas');canvas.width=canvas.height=a.frameSize;const c=canvas.getContext('2d');c.drawImage(im,0,0,a.frameSize,a.frameSize,0,0,a.frameSize,a.frameSize);idleHashes.add(await hex(c.getImageData(0,0,a.frameSize,a.frameSize).data));im.close();
   }return [actors.length,paths.size,hashes.size,idleHashes.size];
  });assert.deepEqual(unique,[62,62,62,62]);console.log(`PASS ${device}: 62 unique character files and decoded idle poses`);
  for(const topic of topics){
   await page.evaluate(topic=>qa.open(topic),topic);
   for(let step=0;step<6;step++){
    if(step>0)await page.evaluate(()=>qa.move(1));
    const s=await page.evaluate(()=>qa.read());grounded(s);assert.equal(s.customer.visible,step===0);assert.equal(s.boss.visible,step===5);
    if(step===5){assert.equal(s.boss.frame,0);assert.equal(s.boss.playing,false);
      await page.evaluate(()=>qa.answer('loss'));assert.equal((await page.evaluate(()=>qa.read())).boss.frame,2);
      await page.evaluate(()=>qa.encounter(true));const defeated=await page.evaluate(()=>qa.read());assert.equal(defeated.boss.frame,3);assert.equal(defeated.boss.playing,false);
      if(topic==='decorators')assert.ok(Math.abs(defeated.boss.originY-296/320)<.0001);
     }
    if((['testing','variables','http-api','regex','async','decorators','objects','files'].includes(topic))&&(step===0||step===5))await page.screenshot({path:`${out}/${device}-${topic}-${step}.png`});
   }
  }
  await page.evaluate(()=>qa.open('variables',5));
  await page.waitForTimeout(1400);assert.equal((await page.evaluate(()=>qa.read())).boss.frame,0);
  await page.evaluate(()=>qa.answer('loss'));assert.equal((await page.evaluate(()=>qa.read())).boss.frame,2);
  await page.waitForTimeout(1000);assert.equal((await page.evaluate(()=>qa.read())).boss.frame,0);
  await page.evaluate(()=>qa.encounter(true));await page.waitForTimeout(1100);assert.equal((await page.evaluate(()=>qa.read())).boss.frame,3);
  await page.evaluate(()=>qa.move(-1));assert.equal((await page.evaluate(()=>qa.read())).boss.visible,false);
  await page.evaluate(()=>qa.move(1));assert.equal((await page.evaluate(()=>qa.read())).boss.frame,3);
  await page.evaluate(()=>qa.open('variables',5));await page.evaluate(()=>qa.encounter(true));assert.equal((await page.evaluate(()=>qa.read())).boss.frame,3);
  assert.deepEqual(errors,[]);await page.close();console.log(`PASS ${device}: 31 worlds, 186 steps, boss idle/challenge/defeated/re-entry with reduced motion`);
 }
 // Verify actual walking and reaction restoration with motion enabled, in both directions.
 const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'no-preference'});
 await page.goto(url+'scripts/scene-anchor-harness.html');await page.waitForFunction(()=>window.qa);
 await page.evaluate(()=>qa.open('testing',0,'hacker',3));await page.evaluate(()=>qa.move(1));await page.evaluate(()=>qa.move(1));grounded(await page.evaluate(()=>qa.read()));await page.evaluate(()=>qa.move(-1));grounded(await page.evaluate(()=>qa.read()));
 await page.evaluate(()=>qa.open('variables',5));await page.waitForTimeout(1500);assert.equal((await page.evaluate(()=>qa.read())).boss.frame,0);
 await page.evaluate(()=>qa.answer('loss'));assert.equal((await page.evaluate(()=>qa.read())).boss.frame,2);await page.waitForTimeout(2500);let s=await page.evaluate(()=>qa.read());assert.equal(s.boss.frame,0);grounded(s);
 await page.evaluate(()=>qa.encounter(true));await page.evaluate(()=>qa.answer('win'));await page.waitForTimeout(2500);s=await page.evaluate(()=>qa.read());assert.equal(s.boss.frame,3);grounded(s);
 console.log('PASS normal animation: walking both directions, grounded reaction restoration, boss idle/loss/win');await page.close();
 // Test the production React/Pyodide route rather than only synthetic scene events.
 for(const [device,width,height] of [['desktop',1366,850],['mobile',390,720]]){
  const ui=await browser.newPage({viewport:{width,height},isMobile:device==='mobile',hasTouch:device==='mobile',deviceScaleFactor:1,reducedMotion:'reduce'});
  ui.setDefaultTimeout(45000);
  await ui.addInitScript(()=>{
   if(!localStorage.getItem('code-quest:variables-mission:v3')){
    localStorage.setItem('code-quest:variables-mission:v3',JSON.stringify({run:0,briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,autonomousCodePassed:true,xp:80}));
    localStorage.setItem('code-quest:supermarket:active-scene:v3','5');
   }
  });
  await ui.goto(url);await ui.getByRole('button',{name:/^CONTINUA/}).click();await ui.locator(".dashboard-resume").click();
  const editor=ui.getByRole('textbox',{name:'Codice Python per il mini-Boss'});
  await editor.waitFor();const canvas=ui.locator('.game-host canvas');await canvas.waitFor();
  await ui.waitForTimeout(1000);const idle=await canvas.screenshot();await ui.waitForTimeout(1400);assert.deepEqual(await canvas.screenshot(),idle,'Idle must stay still');
  const wrong='prezzo1 = 2.50\nquantita1 = 3\nprezzo2 = 1.75\nquantita2 = 2\nparziale1 = prezzo1 * quantita1\nparziale2 = prezzo2 * quantita2\ntotale = parziale1 + parziale2\nprint(totale + 100)';
  await editor.fill(wrong);await ui.getByRole('button',{name:'▶ Esegui mini-Boss',exact:true}).click();await ui.getByText('Il totale della spesa non è corretto.',{exact:false}).first().waitFor();
  await ui.waitForTimeout(2500);assert.deepEqual(await canvas.screenshot(),idle,'Boss must return to the same idle');
  await editor.fill(wrong.replace('print(totale + 100)','print(totale)'));await ui.getByRole('button',{name:'▶ Esegui mini-Boss',exact:true}).click();await ui.getByRole('heading',{name:'VITTORIA!',exact:true}).waitFor();
  await ui.waitForTimeout(2500);const defeated=await canvas.screenshot();assert.notDeepEqual(defeated,idle,'Defeated pose must differ');await ui.waitForTimeout(1400);assert.deepEqual(await canvas.screenshot(),defeated,'Defeated pose must stay still');
  await ui.screenshot({path:`${out}/${device}-supermarket-boss-victory.png`});
  await ui.reload();await ui.getByRole('button',{name:/^CONTINUA/}).click();await ui.locator(".dashboard-last").click();await ui.getByRole('heading',{name:'VITTORIA!',exact:true}).waitFor();await ui.waitForTimeout(1500);assert.deepEqual(await canvas.screenshot(),defeated,'Saved victory must restore defeated pose');
  console.log(`PASS ${device}: real incorrect/correct Python boss code, stable idle/defeated frames and saved victory`);await ui.close();
 }
}finally{await browser.close()}
