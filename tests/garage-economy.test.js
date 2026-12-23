import test from 'node:test';
import assert from 'node:assert/strict';
import { engineOrder, engineSetup, ENGINE_SWAPS_21004 } from '../src/vehicle-configs.js';
import { Car, torqueAtRpm } from '../src/physics.js';
import { CARS } from '../src/specs.js';
import { newProfile, swapEngine, swapPrice, upgrade, reward } from '../src/profile.js';
import { pack, unpack } from '../src/saves.js';
import { Run, lapCredits } from '../src/session.js';

test('torque curves reproduce peak metric power at all stages', () => {
  for (const [model,slot] of [[3,0],[4,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6]]) {
    for(let stage=0; stage<=3; stage++) {
      const e=engineSetup(model,slot,stage);
      let peak=0;
      for(let rpm=e.idleRpm; rpm<=e.revLimit; rpm+=5)
        peak=Math.max(peak,torqueAtRpm(e,rpm)*rpm/7023.495);
      assert.equal(Math.round(peak),e.hp,e.name+' '+stage+' '+peak);
      assert.equal(Math.round(torqueAtRpm(e,e.torqueRpm)),e.peakTorqueNm);
      assert.equal(Math.round(torqueAtRpm(e,e.powerRpm)*e.powerRpm/7023.495),e.hp);
    }
  }
});

test('all chassis and engine levels launch and have correct specs', () => {
  for(const [model,car] of CARS.entries()) {
    for(const [slot,motor] of ENGINE_SWAPS_21004.entries()) for(let engine=0;engine<4;engine++) {
      const c=new Car({model,engine,engineSwap:slot});
      assert.equal(c.spec.motor,slot ? motor.litres : car.motor);
      if(slot) assert.equal(c.spec.engine.id,motor.id);
      for(let i=0;i<600;i++) c.step({gas:1});
      assert.ok(c.u>5 && Number.isFinite(c.rpm),car.name+' '+motor.id);
    }
  }
});

test('three-slot cloud saves migrate, upgrades reorder without changing IDs or prices', () => {
  let p=newProfile();
  p.enrolled=true;
  p.credits=50000;
  p.engineStages=p.engineStages.map(()=>[0,2,1]);
  p.owned=['eng:m57-biturbo','eng:2jz-gte'];
  p=unpack(pack(p));
  assert.deepEqual(p.engineStages[0],[0,2,1,0,0,0,0]);
  assert.equal(swapPrice(p,1),0);
  assert.deepEqual(engineOrder(0,[0,0,0,0,0,0,0]),[0,5,4,2,1,3,6]);
  for(const [id,price] of [[5,3200],[4,4200],[3,6200],[6,7800]]) {
    assert.equal(swapPrice(p,id),price);
    assert.ok(swapEngine(p,id));
    for(let i=0;i<3;i++) assert.ok(upgrade(p,'engine'));
    assert.ok(swapEngine(p,0));
    p=unpack(pack(p));
    assert.equal(swapPrice(p,id),0);
    assert.equal(p.engineStages[0][id],3);
  }
  assert.deepEqual(engineOrder(0,p.engineStages[0]),[0,2,1,5,4,3,6]);
});

test('lap, early exit, arena and practice payouts are incremental', () => {
  const track={id:0,goals:[1100,2700,4600],at:()=>({x:0,z:0,yaw:0}),nearest:()=>({})};
  const p=newProfile(),run=new Run(track,{},0,'solo',false,2);
  run.score=4600;
  run.time=60;
  run.completeLap();
  assert.equal(run.lastLap.credits,1110);
  assert.equal(reward(p,run),1110);
  assert.equal(reward(p,run),0);
  run.score+=1000;
  run.finishSession();
  assert.equal(reward(p,run),100);
  assert.equal(reward(p,run),0);
  assert.equal(lapCredits(0,0),350);
  const arena=new Run({...track,arena:true,spawn:track.at});
  arena.score=1004;
  arena.earned=arena.reward;
  assert.equal(reward(p,arena),100);
  arena.finishSession();
  assert.equal(reward(p,arena),0);
  run.mode='practice';
  run.score+=1000;
  assert.equal(reward(p,run),0);
});
