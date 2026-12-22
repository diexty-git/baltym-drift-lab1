// Capture the same panel grids used by the game without a WebGL context.
import { coupe } from '../../src/e36.js';
import { dimensions } from '../../src/dimensions.js';
const batches={};
for(const name of ['paint','trim','metal','glass','emissive','brakes','reversing','decals']){
  const batch=batches[name]={p:[],n:[],idx:[],col:[],uv:[],primitives:[],
    face(points,color){this.primitives.push(['face',points,color]);},
    quad(a,b,c,d,color){this.face([a,b,c,d],color);},
    box(...args){this.primitives.push(['box',...args]);},
    pipe(...args){this.primitives.push(['pipe',...args]);}
  };
}
coupe({...batches,cfg:{vinyl:2,lights:0},size:dimensions(4)},()=>[0,0]);
console.log(JSON.stringify(batches));
