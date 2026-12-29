import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,executablePath:process.env.CQ_CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']});
const url=process.env.SMOKE_URL||'http://127.0.0.1:4173/';
try{for(const viewport of [{width:1280,height:800},{width:390,height:720}]){
  const page=await browser.newPage({viewport,deviceScaleFactor:1,isMobile:viewport.width<600,hasTouch:viewport.width<600});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url);await page.getByRole('button',{name:/PERSONAGGI/}).click();await page.getByRole('button',{name:/Il Nerd/}).click();await page.getByRole('button',{name:'ESPLORA LE AMBIENTAZIONI'}).click();
  const cards=page.locator('.world-card.is-unassigned,.world-card.is-sql'),select=page.getByRole('combobox',{name:'Ambiente'});assert.equal(await select.locator('option').count(),47);assert.equal(await page.locator('.world-card.is-ready').count(),31);assert.equal(await cards.count(),16);assert.equal(await page.locator('.world-card.is-sql').count(),12);
  const names=await cards.locator('span').allTextContents(); const saved=await page.evaluate(()=>JSON.stringify(localStorage));const actorUrls=new Set(),roomUrls=new Set(),extraUrls=new Set();
  for(const name of names){await select.selectOption({label:name});await page.locator('.future-banner').waitFor();assert.equal(await page.getByRole('button',{name:'Entra nella missione →'}).count(),0);
    for(const step of ['Briefing','Verifica','Laboratorio','Scrittura codice','Mini-Boss']){
      await page.getByRole('button',{name:step,exact:true}).click();const img=page.locator('.world-stage img');await img.waitFor();const src=await img.getAttribute('src');await img.evaluate(el=>el.decode());assert.equal(await img.evaluate(el=>el.naturalWidth),1280);roomUrls.add(src);
      if(step==='Briefing'||step==='Mini-Boss'){const actor=page.locator('.world-encounter');await actor.waitFor();const atlas=page.locator('.future-poses img');const path=await atlas.getAttribute('src');actorUrls.add(path);await page.locator('.future-poses summary').click();await atlas.evaluate(el=>el.decode());assert.equal(await atlas.evaluate(el=>el.naturalWidth),1280);await page.locator('.future-poses summary').click();assert.ok((await page.locator('.world-encounter-name').innerText()).length>35);}
    }
    if(name==="Medio-Dario"){
      const extra=page.locator(".future-extra-room");await extra.locator("summary").click();
      const img=extra.locator("img");await img.evaluate(el=>el.decode());
      assert.equal(await img.evaluate(el=>el.naturalWidth),1280);extraUrls.add(await img.getAttribute("src"));
      await extra.locator("summary").click();
    }else assert.equal(await page.locator(".future-extra-room").count(),0);
  }
  assert.equal(extraUrls.size,1);assert.equal(actorUrls.size,32);assert.equal(roomUrls.size,80);assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),saved);assert.deepEqual(errors,[]);await page.close();console.log('PASS',viewport.width,'16 existing worlds (12 assigned to SQL), 80 unique standard rooms + 1 extra, 32 unique atlases, save unchanged');
}}finally{await browser.close()}

