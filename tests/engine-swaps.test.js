import test from 'node:test';
import assert from 'node:assert/strict';
import { current, newProfile, readProfile, saveProfile, swapEngine, swapPrice } from '../src/profile.js';
import { Car } from '../src/physics.js';
import { CARS } from '../src/specs.js';

test('one purchase per engine across cars, even after returning to stock and reloading', () => {
  let data;
  const store = {getItem: () => data, setItem: (_, value) => { data = value; }};
  const p = newProfile();
  p.model = 3;
  p.credits = 9700;
  for (const index of [1, 2]) {
    assert.equal(swapPrice(p, index), index === 1 ? 5000 : 4700);
    assert.ok(swapEngine(p, index));
    assert.equal(p.credits, index === 1 ? 4700 : 0);
    assert.ok(!swapEngine(p, index));
    assert.ok(swapEngine(p, 0));
    assert.equal(p.credits, index === 1 ? 4700 : 0);
  }
  assert.ok(saveProfile(p, store));
  const loaded = readProfile(store);
  for (const model of CARS.keys()) {
    loaded.model = model;
    assert.equal(current(loaded).engineSwap, 0);
    for (const index of [1, 2, 0, 1]) {
      assert.equal(swapPrice(loaded, index), 0);
      assert.ok(swapEngine(loaded, index));
      assert.equal(loaded.credits, 0);
    }
  }
  assert.equal(loaded.owned.length, 2);
});

test('legacy installed swap survives removal and insufficient funds do not mutate the garage', () => {
  const p = readProfile({getItem: () => JSON.stringify({
    credits: 0, model: 3, garage: [{},{},{},{engineSwap: 2,engine: 3}]
  })});
  assert.ok(swapEngine(p, 0));
  assert.ok(swapEngine(p, 2));
  for (const n of [1, 2, -1, 1.5, 3]) assert.ok(!swapEngine(p, n));
  assert.equal(current(p).engineSwap, 2);
  assert.equal(current(p).engine, 3);
  assert.equal(p.credits, 0);
});

test('each car keeps its stock engine and drives with both swaps at every stage', () => {
  for (const [model, car] of CARS.entries()) {
    assert.equal(new Car({model}).spec.hp, car.hp);
    for (const [engineSwap, hp, torque, ratios] of [
      [1,[286,320,358,400],580,4.17], [2,[280,330,400,501],451,3.724]
    ]) for (const [engine, power] of hp.entries()) {
      const c = new Car({model, engineSwap, engine});
      assert.equal(c.spec.hp, power);
      assert.equal(c.spec.gearbox.ratios[0], ratios);
      if (!engine) assert.equal(c.spec.engine.peakTorqueNm, torque);
      for (let i=0;i<600;i++) c.step({gas:1});
      assert.ok(c.u > 5 && Number.isFinite(c.u));
    }
  }
});

import { upgrade } from '../src/profile.js';
import { pack, unpack } from '../src/saves.js';

test('independent levels survive swaps, car changes and file backup', () => {
  let p = newProfile();
  p.enrolled = true;
  p.credits = 30000;
  for (let i=0; i<3; i++) assert.ok(upgrade(p,'engine'));
  assert.ok(swapEngine(p,1));
  assert.equal(current(p).engine,0);
  assert.ok(upgrade(p,'engine'));
  assert.ok(swapEngine(p,2));
  assert.equal(current(p).engine,0);
  p = unpack(pack(p));
  assert.ok(swapEngine(p,0));
  assert.equal(current(p).engine,3);
  assert.ok(swapEngine(p,1));
  assert.equal(current(p).engine,1);
  p.model = 1;
  assert.ok(swapEngine(p,1));
  assert.equal(current(p).engine,0);
  assert.throws(() => unpack('{}'));
  assert.throws(() => unpack(pack({...p,credits:-1})));
});
