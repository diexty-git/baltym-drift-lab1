import { AXLES } from './dimensions.js';
import { skin, bead, inset, frame, black, rubber, satin, white, amber } from './panels.js';

const steps = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
const mix = (a,b,t) => a+(b-a)*t;
const sq = x => x*x;
const crown = z => .866 + .024*z - .032*sq(Math.min(0,z+.64)) - .084*sq(Math.max(0,z-1.6));
const waist = z => .843 - .052*Math.max(0,(-z-.98)/.87)**5 - .055*Math.max(0,(z-1.43)/.74)**5;
const bow = x => .037*sq(x)+.103*x**8;
const endZ = (dir,x) => (dir<0 ? -1.856 : 2.163) - dir*bow(x/(dir<0 ? .791:.788));
const top = (u,z) => [u*waist(z),crown(z)-.024*u*u-.055*u**10,
  z + (Math.max(0,(-z-.91)/.946)**5-Math.max(0,(z-1.57)/.593)**5)*bow(u)];

export function coupe(b, sideUV) {
  const part=(i,n)=>b.piece?.(i,n) ?? b;
  const {paint,trim,low,cfg}=b;
  const N=low?8:16;
  const hood=part(1,'Bonnet'), boot=part(6,'Boot lid');
  const deck=(dst,z0,z1)=>{
    const rows=steps(10,t=>steps(2*N,v=>top(1-2*v,mix(z0,z1,t))));
    skin(dst.paint,rows);
    for(const s of [-1,1]) {
      const seam=steps(12,t=>top(s*mix(.69,.83,z0<0?t:1-t),mix(z0,z1,t)));
      bead(dst.trim,seam,.0035,black,4);
    }
  };
  deck(hood,-1.856,-.723);
  deck(boot,1.623,2.163);
  for(const s of [-1,1]) {
    const door=part(s<0?2:3,'Coupe door');
    const flank=(z,t,extra=0)=>{
      const [x,h,d]=top(s,z);
      return [x+s*(extra+.009*Math.sin(t*Math.PI)-.038*t**5),h-(h-.147)*t,d];
    };
    const bands=[[-1.856,-.64,b],[-.64,.558,door],[.558,2.163,b]];
    for(const [a,c,dst] of bands) {
      const zs=[a,c];
      for(const axle of AXLES) {
        for(const z of steps(N*2,t=>axle-.367*Math.cos(t*Math.PI)))
          if(z>a && z<c) zs.push(z);
      }
      for(const z of steps(14,t=>mix(a,c,t)).slice(1,-1))
        if(AXLES.every(x=>Math.abs(x-z)>.367)) zs.push(z);
      zs.sort((p,q)=>s*(p-q));
      const cols=zs.map(z=>{
        const gap=Math.min(...AXLES.map(x=>Math.abs(z-x)));
        const y=gap <= .367001 ? .298+.363*Math.sqrt(Math.max(0,1-sq(gap/.367))):.147;
        const t=(flank(z,0)[1]-y)/(flank(z,0)[1]-.147);
        return [0,.025,.065,.09,.13,.32,.49,.68,.86,.96,1].map(r=>flank(z,r<.1?r:.09+(r-.09)*(t-.09)/.91));
      });
      const rows=cols[0].map((_,i)=>cols.map(col=>col[i]));
      skin(dst.paint,rows);
      if(cfg.vinyl!==2) skin(dst.decals,rows.map(row=>row.map(([x,y,z])=>[x+s*.002,y,z])),
        {uv:([,y,z])=>sideUV(s,z,y)});
      bead(dst.paint,rows[2],.006,white,5);
      if(dst===door) for(const col of [cols[0],cols.at(-1)]) bead(dst.trim,col,.003,black,4);
      for(const [l,r] of [[-1.856,AXLES[0]-.325],[AXLES[0]+.325,AXLES[1]-.325],[AXLES[1]+.325,2.163]]) {
        const start=Math.max(a,l), stop=Math.min(c,r);
        if(stop<=start) continue;
        const strip=[.445,.451,.49,.495].map((y,i)=>steps(8,t=>{
          const z=mix(start,stop,s>0?t:1-t), h=flank(z,0)[1];
          return flank(z,(h-y)/(h-.147),i===0||i===3 ? .002:.014);
        }));
        skin(dst.trim,strip.reverse(),{tint:()=>.012});
      }
    }
    for(const axle of AXLES) {
      const lip=steps(N*2,t=>[s*.851,.298+.363*Math.sin(t*Math.PI),axle-.367*Math.cos(t*Math.PI)]);
      lip.unshift([s*.809,.147,axle-.38]);
      lip.push([s*.809,.147,axle+.38]);
      bead(paint,lip,.013,white);
      skin(trim,[lip,lip.map(([,y,z])=>[s*.53,y,z])],{tint:()=>.009});
    }
    paint.box(s*.812,.164,.084,.069,.081,1.689,white,null,.018);
    door.trim.box(s*.858,.68,.391,.021,.045,.153,black,null,.009);
    door.trim.pipe([s*.72,.911,-.507],[s*.921,.934,-.457],.025,black);
    door.paint.box(s*.929,.953,-.445,.185,.127*.7,.127,white,[0,-s*.2,0],.037);
    door.trim.box(s*.923,.953,-.382,.149,.061,.012,rubber,[0,-s*.2,0],.005);

    // Roll the shoulder into the base of the glazing.
    const sill=z=>[s*(.746-.021*sq(z-.34)),.866+.022*z,z];
    skin(paint,[0,.25,.6,1].map(t=>steps(N,v=>{
      const z=mix(-.723,1.623,s>0?1-v:v);
      const p=top(s,z),q=sill(z);
      return [mix(p[0],q[0],t)+s*.014*Math.sin(t*Math.PI),mix(p[1],q[1],Math.sqrt(t)),z];
    })));
    const pane=(z,t)=>[s*(mix(Math.abs(sill(z)[0]),.613,t)+.014*Math.sin(Math.PI*t)),
      mix(sill(z)[1],1.272-.119*sq(z-.36),t),z];
    const front=t=>mix(-.723,-.142,t), back=t=>mix(1.623,1.013,t);
    const zone=(dst,mat,l,r,a=0,c=1)=>{
      const rows=steps(8,v=>{
        const t=mix(a,c,v);
        return steps(8,u=>pane(mix(l(t),r(t),s>0?1-u:u),t));
      });
      skin(dst[mat],rows);
      if(mat==='glass') for(const edge of [rows[0],rows.at(-1),rows.map(r=>r[0]),rows.map(r=>r.at(-1))])
        bead(dst.trim,edge,.012,black,5);
    };
    const left=t=>front(t)+.071, right=t=>back(t)-.188-.14*Math.max(0,1-t*6)**2;
    zone(b,'paint',front,left);
    zone(door,'glass',left,()=>.533);
    zone(b,'glass',()=>.533,()=>.605);
    bead(trim,steps(8,t=>pane(.569,t)),.038,black);
    zone(b,'glass',()=>.605,right);
    zone(b,'paint',right,back);
    bead(trim,steps(16,t=>sill(mix(-.723,1.623,t))),.013,black);
    bead(paint,steps(N,t=>pane(mix(-.142,1.013,t),1)),.021,white);
  }
  const roof=(u,t)=>{
    const z=mix(-.142,1.013,t);
    return [.613*u,1.272-.119*sq(z-.36)+.051*(1-u*u),z+.066*(2*t-1)*(1-u*u)];
  };
  skin(paint,steps(N,t=>steps(N,u=>roof(1-2*u,t))));
  for(const dir of [-1,1]) {
    const z=dir<0?-.723:1.623;
    const screen=steps(10,t=>steps(N,i=>{
      const u=dir*(2*i-1), q=roof(u,dir>0?1:0);
      return [mix(u*(.746-.021*sq(z-.34)),q[0],t)+u*.014*Math.sin(Math.PI*t),
        mix(.866+.022*z+.009*(1-u*u),q[1],t),mix(z,q[2],t)+dir*.023*Math.sin(Math.PI*t)*(1-u*u)];
    }));
    skin(b.glass,screen);
    skin(paint,[steps(N,i=>top(dir*(2*i-1),z)),screen[0]]);
    for(const row of [screen[0],screen.at(-1)]) bead(trim,row,.012,black);
    for(const i of [0,N]) bead(paint,screen.map(r=>r[i]),.022,white);
    const end=dir<0?-1.856:2.163;
    const cap=steps(N*2,t=>top(dir*(2*t-1),end));
    skin(paint,[cap.map(([x,,z])=>[x,.39,z]),cap]);
    const bumper=[[.128,.066],[.15,.087],[.185,.071],[.31,.079],[.37,.093],[.414,.102],[.493,.1],[.514,.077],[.52,.005]];
    const rows=bumper.map(([h,d])=>steps(2*N,t=>{
      const u=dir*(2*t-1);
      return [u*(.838-.022*sq((h-.35)/.23)),h,end+dir*(d-.048*u*u-.285*u**10)];
    }));
    skin(paint,rows);
    skin(trim,rows.slice(5,7).map(row=>row.map(([x,y,z])=>[x,y,z+dir*.005])),{tint:()=>.009});
    skin(trim,rows.slice(0,2).map(row=>row.map(([x,y,z])=>[x,y,z+dir*.004])),{tint:()=>.012});
  }
  for(const s of [-1,1]) {
    const lamp=(u,v,d=0)=>{const x=s*.48-u;return [x,.624+v,endZ(-1,x)-.012-d];};
    inset(trim,lamp,.43,.157,.021,black);
    frame(trim,lamp,.431,.158,.021,.009,.006,rubber);
    for(const x of [s*.383,s*.567]) {
      
      const loc=(u,v,d=0)=>[x-u,.624+v,endZ(-1,x-u)-.026-d];
      inset(b.metal,loc,.13,.13,.064,satin,0,low?3:6);
      inset(trim,loc,.11,.11,.054,black,.002,5);
      inset(b.emissive,loc,.092,.092,.045,cfg.lights===1?0xd2eeff:0xffdfa0,.004,5);
      frame(b.metal,loc,.114,.114,.056,.005,.003,white,4,.006);
    }
    const indicator=(u,v,d=0)=>[s*.739-u,.625+v,endZ(-1,s*.739-u)-.015-d];
    inset(trim,indicator,.088,.137,.013,amber);
    const kidney=(u,v,d=0)=>[s*.126-u,.621+v,-1.868-d];
    inset(trim,kidney,.216,.135,.037,black);
    frame(b.metal,kidney,.224,.142,.037,.012,.008,white);
    for(let i=-3;i<=3;i++) trim.box(s*.126+i*.025,.621,-1.878,.008,.111,.008,0x35383b);
    const rear=(u,v,d=0)=>[s*.58+u,.689+v,endZ(1,s*.58+u)+.025+d];
    // Wrap each lens around the quarter in short strips. A single fan cuts through the corner.
    const strip=(mat,x,y,w,h,d,color)=>{
      for(let j=0;j<12;j++){
        const a=x+w*(j/12-.5), c=a+w/12;
        mat.quad(rear(a,y-h/2,d),rear(c,y-h/2,d),rear(c,y+h/2,d),rear(a,y+h/2,d),color);
      }
    };
    strip(trim,0,0,.395,.186,0,black);
    strip(b.brakes,0,-.038,.374,.079,.006,white);
    strip(trim,0,.047,.374,.079,.006,amber);
    strip(b.reversing,-s*.127,.047,.103,.069,.013,white);
    const fog=(u,v)=>[s*.589-u,.269+v,-1.947+.048*sq((s*.589-u)/.838)+.27*((s*.589-u)/.838)**10];
    inset(trim,fog,.194,.085,.014,black);
    inset(b.metal,(u,v)=>{const [x,y,z]=fog(u,v);return [x,y,z-.006];},.153,.057,.006,satin);
  }
  for(const dir of [-1,1]) {
    const z=dir<0?-1.862:2.17;
    const badge=(u,v,d=0)=>[dir*u,(dir<0 ? .741:.799)+v,z+dir*d];
    inset(b.metal,badge,.07,.07,.034,white);
    inset(trim,badge,.058,.058,.028,black,.002);
    for(let i=0;i<4;i++){
      const points=steps(5,t=>badge(.022*Math.cos((i+t)*Math.PI/2),.022*Math.sin((i+t)*Math.PI/2),.004));
      trim.face([badge(0,0,.004),...points],i%2?white:0x168eda);
    }
  }
  const vent=(u,v,d=0)=>[-u,.239+v,-1.944+.061*u*u-d];
  inset(trim,vent,.825,.117,.027,black);
  for(const y of [.21,.24,.27]) trim.box(0,y,-1.947,.765,.008,.011,0x303338);
}
