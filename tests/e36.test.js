import test from 'node:test';
import assert from 'node:assert/strict';
import { Car } from '../src/physics.js';
import { strike } from '../src/damage.js';
import { coupe } from '../src/e36.js';
import { dimensions } from '../src/dimensions.js';

test('E36 uses the regular driving, damage and upgrade paths', () => {
  for (const [engine,hp] of [192,207,227,253].entries()) {
    const car = new Car({model:4,engine,springs:engine,rack:engine,tires:engine});
    assert.equal(car.spec.id,'E36');
    assert.equal(car.spec.hp,hp);
    assert.equal(car.spec.trim,engine);
    for(let i=0;i<600;i++) car.step({gas:1});
    const speed = car.u;
    assert.ok(speed>5);
    for(let i=0;i<90;i++) car.step({steer:.6,brake:1,hand:1});
    assert.ok(car.u<speed && Math.abs(car.steer)>0 && car.hand>.9);
    strike(car,19,.6,1);
    assert.ok(car.dents>0);
    car.reset({x:0,z:0,yaw:0});
    for(let i=0;i<240;i++) car.step({brake:1});
    assert.ok(car.gear<0 && car.u<0);
  }
});

test('coupe panels build at both detail levels with valid triangles and workshop joints', () => {
  for(const low of [false,true]) for(const vinyl of [0,1,2,3]) {
    const joints=new Set();
    const b={low,cfg:{vinyl,lights:vinyl%3},size:dimensions(4),piece(id){joints.add(id);return b;}};
    const keys=['paint','glass','trim','metal','brakes','reversing','emissive','decals'];
    for(const k of keys) b[k]={p:[],n:[],col:[],idx:[],uv:[],face(points){
      assert.ok(points.flat().every(Number.isFinite));
    },quad(...args){this.face(args.slice(0,4));},pipe(){},box(){}};
    coupe(b,()=>[0,0]);
    assert.deepEqual([...joints].sort(),[1,2,3,6]);
    assert.equal(b.decals.p.length>0,vinyl!==2);
    for(const k of keys){
      const {p,n,col,idx,uv}=b[k];
      assert.ok([...p,...n,...uv,...col].every(Number.isFinite));
      assert.equal(p.length,n.length);
      assert.equal(p.length,col.length);
      assert.equal(uv.length*3,p.length*2);
      assert.ok(idx.every(i=>i>=0 && i<p.length/3));
    }
  }
});
