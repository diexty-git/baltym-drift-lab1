import { KEY, newProfile } from '../src/profile.js';
import assert from 'node:assert/strict';

export async function checkResult(browser, url) {
  const page = await browser.newPage({viewport:{width:440,height:751},hasTouch:true,isMobile:true});
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); console.error(e.stack); });
  try {
    await page.addInitScript(([key,p]) => localStorage.setItem(key,JSON.stringify(p)),
      [KEY,{...newProfile(),track:2,enrolled:true,lapLimit:0}]);
    await page.goto(url+'?lite=1');
    await page.waitForSelector('#loading',{state:'hidden',timeout:60000});
    const tap = selector => page.locator(selector+':visible').first().tap();
    await tap('.homeButtons [data-action=start]');
    const cdp = await page.context().newCDPSession(page);
    for (const action of ['restart','garage','home']) {
      console.log('Checking result action',action);
      const gas = page.locator('[data-pad=gas]');
      await gas.waitFor();
      const rect = await gas.boundingBox();
      await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[
        {id:1,x:rect.x+rect.width/2,y:rect.y+rect.height/2}
      ]});
      await page.waitForFunction(()=>+document.querySelector('#kmh').textContent>=15);
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await tap('[data-action=pause]');
      await page.locator('[data-action=resume]').waitFor();
      await tap('[data-action=finish]');
      await page.locator('.result').waitFor();
      assert.match(await page.locator('.result').innerText(),/Северная петля/i);
      const balance = await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).credits, KEY);
      await tap('.result [data-action="'+action+'"]');
      await page.locator('body[data-screen="'+(action==='restart'?'drive':action)+'"]').waitFor();
      assert.equal(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).credits, KEY),balance);
      if(action==='garage') await tap('.garage [data-action=start]');
    }
    assert.deepEqual(errors,[]);
    console.log('Mobile result: gas, pause, finish, restart, garage, home and balance passed');
  } catch (e) { console.log('Mobile UI', await page.locator('body').innerText().then(s=>s.slice(0,350))); throw e; } finally { await page.close(); }
}
