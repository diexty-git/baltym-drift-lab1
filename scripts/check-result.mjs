import { build, preview } from 'vite';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { KEY, newProfile } from '../src/profile.js';
import assert from 'node:assert/strict';

export async function checkResult(browser) {
  // Instrument only a temporary build, never the deployed dist directory.
  const outDir = await mkdtemp(join(tmpdir(),'result-check-'));
  await build({logLevel:'error',build:{outDir},plugins:[{
    name:'result-fixture',enforce:'pre',
    transform(code,id) {
      if (id.endsWith('/src/main.js')) return code.replace('if (import.meta.env.DEV)', 'if (true)');
    }
  }]});
  const dev = await preview({build:{outDir},preview:{host:'127.0.0.1',port:5193}});
  const page = await browser.newPage({viewport:{width:440,height:751},hasTouch:true,isMobile:true});
  page.setDefaultTimeout(25000);
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); console.error(e.stack); });
  try {

    await page.addInitScript(([key,p]) => localStorage.setItem(key,JSON.stringify(p)),
      [KEY,{...newProfile(),track:2,enrolled:true,lapLimit:1}]);
    await page.goto(dev.resolvedUrls.local[0]);
    await page.waitForFunction(()=>!!window.baltym?.world);
    await page.locator('.homeButtons [data-action=start]').tap();
    const cdp = await page.context().newCDPSession(page);
    const tap = id => page.locator('.result [data-action="'+id+'"]').first().tap();
    for (const action of ['restart','garage','home']) {
      const gas = page.locator('[data-pad=gas]');
      await gas.waitFor();
      const rect = await gas.boundingBox();
      await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[
        {x:rect.x+rect.width/2,y:rect.y+rect.height/2}
      ]});
      await page.waitForFunction(()=>window.baltym.controls.touches.size && window.baltym.run.time>0.8);
      await page.evaluate(()=>{
        const r=window.baltym.run;
        r.score=17467;
        r.pending=0;
        r.time=74.6;
        r.completeLap();
      });
      await page.locator('.result').waitFor();
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      assert.equal(await page.evaluate(()=>window.baltym.controls.touches.size),0);
      if (action==='restart') {
        assert.match(await page.locator('.result').innerText(),/Северная петля/);
        await tap('replay');
        await page.locator('[data-action=replay-close]:visible').first().tap();
      }
      await tap(action);
      await page.locator('body[data-screen="'+(action==='restart'?'drive':action)+'"]').waitFor();
      if(action==='garage') await page.locator('.garage [data-action=start]').tap();
    }
    assert.equal(await page.evaluate(()=>window.baltym.p.credits),650+2396*3);
    assert.deepEqual(errors,[]);
    console.log('Mobile result: held gas, replay, restart, garage, home and single payouts passed');
  } finally {
    await page.close();
    await dev.close();
    await rm(outDir,{recursive:true,force:true});
  }
}
