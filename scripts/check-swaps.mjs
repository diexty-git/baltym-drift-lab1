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
  }, [KEY, {...newProfile(), enrolled:true, credits:5000, model:4, garage:newProfile().garage.map(c => ({...c,engine:3}))}]);
  const click = action => page.locator('[data-action="'+action+'"]').first().click();
  const fit = async index => {
    await page.locator('[data-action="engine-swap"][data-value="'+index+'"]').click();
    const p = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
    assert.equal(p.credits, 0);
    assert.equal(p.garage[p.model].engineSwap, index);
    assert.equal(p.garage[p.model].engine, index ? 0 : 3);
  };
  await page.goto(server.resolvedUrls.local[0]);
  for (const sequence of [[1,0],[1,0]]) {
    await page.waitForSelector('#loading', {state:'hidden',timeout:60000});
    await click('garage');
    await click('open-swap');
    const order = await page.locator('[data-action="engine-swap"]').evaluateAll(rows => rows.map(row => Number(row.dataset.value)));
    assert.deepEqual(order,[0,5,4,2,1,3,6]);
    for (const index of sequence) await fit(index);
    await page.locator('.swapMenu .secondary').click();
    await page.reload();
  }
  await page.waitForSelector('#loading', {state:'hidden',timeout:60000});
  await click('settings');
  let prompted = false;
  page.once('dialog', async d => { prompted = true; await d.accept('wrong'); });
  await page.locator('.mainSettings header h2').click({clickCount:5});
  assert.ok(prompted);
  await click('saves');
  await click('slot-save');
  await page.locator('#saveResult').getByText('Копия сохранена').waitFor();
  assert.equal(await page.locator('#saveFile, [data-action="file-save"], [data-action="file-load"], .swapMenu input[type=file]').count(), 0);
  const confirm = page.waitForEvent('dialog', {timeout: 20000}).then(async d => { await d.accept(); return d.type(); });
  await click("slot-load");
  const type = await confirm;
  assert.equal(type, 'confirm');
  await page.waitForSelector('#loading', {state:'hidden',timeout:60000});
  console.log('Save slot, no file controls and key prompt passed');
  console.log('Engine purchase, stock and free reinstall passed in Chrome');
  await page.close();
  await (await import('./check-cloud.mjs')).checkCloud(browser, server.resolvedUrls.local[0]);
  await (await import('./check-result.mjs')).checkResult(browser, server.resolvedUrls.local[0]);
} finally {
  await browser?.close();
  await server.close();
}

// A service outage should be visible in CI without blocking unrelated releases.
if (process.env.GITHUB_ACTIONS) {
  try {
    const origin = 'https://diexty-git.github.io';
    const res = await fetch('https://ynrowixxynmcccnaraev.supabase.co/functions/v1/rooms?kind=all&after=', {
      headers: { Origin: origin }, signal: AbortSignal.timeout(10000)
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), origin);
    assert.ok(Array.isArray((await res.json()).rooms));
    console.log('Room directory probe OK');
  } catch (e) {
    console.warn('::warning::Room directory probe failed: ' + e.message);
  }
}
