import { chromium } from '@playwright/test';
import { preview } from 'vite';
import { KEY, newProfile } from '../src/profile.js';
import assert from 'node:assert/strict';

const server = await preview({ preview: { host: '127.0.0.1', port: 4175 } });
let browser;
try {
  browser = await chromium.launch({channel: 'chrome', args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page = await browser.newPage({viewport: {width: 844, height: 390}});
  page.on('pageerror', e => console.error(e.stack));
  await page.addInitScript(([key,profile]) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(profile));
  }, [KEY, {...newProfile(), enrolled:true, credits:5000, model:4}]);
  const click = action => page.locator('[data-action="'+action+'"]').first().click();
  const fit = async index => {
    await page.locator('[data-action="engine-swap"][data-value="'+index+'"]').click();
    const p = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
    assert.equal(p.credits, 0);
    assert.equal(p.garage[p.model].engineSwap, index);
  };
  await page.goto(server.resolvedUrls.local[0]);
  for (const sequence of [[1,0],[1,0]]) {
    await page.waitForSelector('#loading', {state:'hidden',timeout:60000});
    await click('garage');
    await click('open-swap');
    for (const index of sequence) await fit(index);
    await page.locator('.swapMenu .secondary').click();
    await page.reload();
  }
  console.log('Engine purchase, stock and free reinstall passed in Chrome');
} finally {
  await browser?.close();
  await server.close();
}
