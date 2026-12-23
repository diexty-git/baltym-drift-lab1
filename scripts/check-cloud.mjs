import { newProfile } from '../src/profile.js';
import { unpack } from '../src/saves.js';
import assert from 'node:assert/strict';

export async function checkCloud(browser, base) {
  const pageFor = async credits => {
    const page = await browser.newPage({viewport:{width:844,height:390}});
    await page.addInitScript(p => {
      if (!localStorage.getItem('baltym-drift-v1')) localStorage.setItem('baltym-drift-v1', JSON.stringify(p));
    }, {...newProfile(),enrolled:true,name:'CloudQA831043',credits});
    await page.goto(base + '?lite=1');
    await page.waitForSelector('#loading',{state:'hidden',timeout:45000});
    for (const action of ['settings','saves']) await page.locator('[data-action="'+action+'"]').first().click();
    return page;
  };
  const first = await pageFor(1234);
  const second = await pageFor(650);
  let snapshot, credential;
  const live = process.env.BALTYM_LIVE_TEST === '1';
  const mock = async route => {
    const {secret,snapshot:body} = route.request().postDataJSON();
    if (body) { snapshot = body; credential = secret; }
    assert.equal(credential,secret);
    if (live) {
      const result = await route.fetch({headers:{'Content-Type':'application/json',Origin:'https://diexty-git.github.io'}});
      assert.equal(result.status(),200);
      const json = await result.json();
      assert.equal(json.snapshot,snapshot);
      await route.fulfill({json});
    } else await route.fulfill({json:{snapshot,revision:1,time:new Date().toISOString()}});
  };
  for (const page of [first,second]) await page.route('**/functions/v1/garage',mock);
  first.on('dialog', async d => d.accept());
  await first.locator('[data-action="cloud-save"]').click();
  await first.locator('#cloudStatus').filter({hasText:'Сохранено'}).waitFor({timeout:15000});
  assert.equal(unpack(snapshot).credits,1234);
  second.on('dialog', async d => d.type()==='prompt' ? d.accept(credential) : d.accept());
  await second.locator('[data-action="cloud-recover"]').click();
  await second.waitForFunction(()=>JSON.parse(localStorage.getItem('baltym-drift-v1')).credits===1234);
  await second.waitForSelector('#loading',{state:'hidden',timeout:45000});
  await second.unrouteAll({behavior:'wait'});
  await first.unrouteAll({behavior:'wait'});
  await first.close();
  await second.close();
  console.log(live ? 'Live cloud transfer passed' : 'Cloud UI transfer passed with test storage');
  if (!live) return;
  // Probe the public entry point with a fresh, nonexistent capability.
  const url = 'https://ynrowixxynmcccnaraev.supabase.co/functions/v1/garage';
  const response = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://diexty-git.github.io'},
    body:JSON.stringify({secret:crypto.randomUUID().replaceAll('-',''),expected:0,snapshot:null}),signal:AbortSignal.timeout(15000)});
  assert.equal(response.status,200);
  assert.equal(response.headers.get('access-control-allow-origin'),'https://diexty-git.github.io');
  assert.equal((await response.json()).error,'missing');
  console.log('Live cloud endpoint passed');
}
