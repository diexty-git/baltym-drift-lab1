const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./service-CRN2DYsG.js","./three-B6bvZCH6.js","./index-Bwu1sHhc.js","./index-C_diSjoY.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";import{A as t,B as n,C as r,D as i,E as a,F as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,_ as g,a as _,b as v,c as y,d as b,f as x,g as S,h as C,i as w,j as T,k as E,l as D,m as O,n as k,o as ee,p as te,r as ne,s as re,t as ie,u as ae,v as oe,w as A,x as se,y as ce,z as le}from"./index-Bwu1sHhc.js";import{$ as ue,A as de,B as fe,C as pe,D as me,E as he,F as ge,G as _e,H as et,I as tt,J as nt,K as rt,L as it,M as at,N as ot,O as st,P as ct,Q as lt,R as ut,S as dt,T as j,U as ft,V as pt,W as mt,X as ht,Y as gt,Z as _t,_ as en,a as tn,at as M,b as nn,c as rn,d as an,et as on,f as N,g as sn,h as cn,i as ln,it as un,j as dn,k as fn,l as pn,m as mn,n as hn,o as gn,ot as _n,p as er,q as tr,r as nr,rt as rr,s as ir,st as ar,t as or,tt as sr,v as cr,w as lr,x as ur,y as dr,z as fr}from"./three-B6bvZCH6.js";function P(e,t,n,{srgb:r=!0,repeat:i=!1}={}){let a=document.createElement(`canvas`);a.width=e,a.height=t,n(a.getContext(`2d`),e,t);let o=new pn(a);return r&&(o.colorSpace=nt),i&&(o.wrapS=o.wrapT=tr),o.anisotropy=4,o}var pr=[[0,0],[1,0],[1,1],[0,1]],mr=new N,hr=new M,gr=new M,_r=new ot,ei=new M(0,1,0),ti=new M(1,1,1),F=class{constructor(e){this.mat=e,this.p=[],this.n=[],this.col=[],this.uv=[],this.idx=[]}face(e,t=0xffffff,n=pr){let r=this.p.length/3,i=e[0],a=e[1],o=e[2];hr.set(a[0]-i[0],a[1]-i[1],a[2]-i[2]),gr.set(o[0]-i[0],o[1]-i[1],o[2]-i[2]).cross(hr).normalize().negate();for(let r=0;r<e.length;r++)this.p.push(...e[r]),mr.set(Array.isArray(t)?t[r]:t),this.col.push(mr.r,mr.g,mr.b),this.n.push(gr.x,gr.y,gr.z),this.uv.push(...n[r]||pr[0]);for(let t=1;t<e.length-1;t++)this.idx.push(r,r+t,r+t+1);return this}quad(e,t,n,r,i,a){return this.face([e,t,n,r],i,a)}tri(e,t,n,r,i){return this.face([e,t,n],r,i)}add(e,t,n=0,r=0,i=0,a=null,o=ti){let s=this.p.length/3,c=e.attributes,l=a?.isQuaternion?a:new _e().setFromEuler(new dr(...a||[0,0,0])),u=new ct().compose(new M(n,r,i),l,o);_r.getNormalMatrix(u),mr.set(t);for(let e=0;e<c.position.count;e++)hr.fromBufferAttribute(c.position,e).applyMatrix4(u),gr.fromBufferAttribute(c.normal,e).applyMatrix3(_r).normalize(),this.p.push(hr.x,hr.y,hr.z),this.n.push(gr.x,gr.y,gr.z),this.col.push(mr.r,mr.g,mr.b),this.uv.push(c.uv.getX(e),c.uv.getY(e));if(e.index)for(let t of e.index.array)this.idx.push(s+t);else for(let e=0;e<c.position.count;e++)this.idx.push(s+e);return this}box(e,t,n,r,i,a,o,s=null,c=0){return c>0?this.add(new or(r,i,a,1,c),o,e,t,n,s):this.add(ni,o,e,t,n,s,new M(r,i,a))}pipe(e,t,n,r,i=7,a=n,o=!1){let s=new M(...e),c=new M(...t),l=c.clone().sub(s),u=s.lerp(c,.5),d=new mn(a,n,l.length(),i,1,o);return this.add(d,r,u.x,u.y,u.z,new _e().setFromUnitVectors(ei,l.normalize()))}ring(e,t,n,r,i,a=24,o=6){return this.add(new sr(n,r,o,a),i,...e,new _e().setFromUnitVectors(new M(0,0,1),new M(...t).normalize()))}make(){let e=new rn;for(let[t,n,r]of[[`position`,this.p,3],[`normal`,this.n,3],[`color`,this.col,3],[`uv`,this.uv,2]])e.setAttribute(t,new ur(n,r));return e.setIndex(this.idx),e.computeBoundingSphere(),e}finish(e,t={}){if(!this.p.length)return;let n=new ge(this.make(),this.mat);return Object.assign(n,t),e.add(n),n}},ni=new gn(1,1,1);function I(e={}){return new tt({side:2,vertexColors:!0,...e})}function ri(e={}){return new ut({side:2,vertexColors:!0,...e})}function ii(){return P(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.045,.88],[.16,.52],[.42,.2],[.68,.07],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,128,128)})}function ai(e){let t=new Set,n=new Set,r=new Set;e.traverse(e=>{e.geometry&&!e.isSprite&&t.add(e.geometry),e.material&&n.add(e.material),e.material?.map&&!e.material.map.userData.shared&&r.add(e.material.map),e.isInstancedMesh&&e.dispose()});for(let e of[...t,...n,...r])e.dispose();e.removeFromParent(),e.clear()}var L=`#fff9e8`,oi=`#101a28`,si=`#ff381a`,ci=(e,t,...n)=>{e.beginPath(),e.moveTo(...n[0]);for(let t=1;t<n.length;t++)e.lineTo(...n[t]);e.closePath(),e.fillStyle=t,e.fill()},li=(e,t,n,r,i,a=L,o=1200,s=!1)=>{e.save(),e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=i+`px "Russo One", Arial, sans-serif`,e.translate(n,r),s&&e.transform(1,0,-.17,1,0,0),e.fillText(t,0,0,o),e.restore()};function ui(e,t,n,r,i){e.save(),e.translate(t,n),e.scale(r,r);for(let t=0;t<3;t++){let n=34*t;ci(e,i,[n,40],[n+26,0],[n+51,0],[n+25,40])}e.restore()}function di(e,t=!1){let n=t===`far`?.25:t?.5:1;return P(2048*n,1024*n,t=>{t.scale(n,n);let r=String(e.number).padStart(2,`0`),i=e.paint===1||e.paint===4,a=i?si:L,s=e.paint===7||e.paint===5;for(let n=0;n<2;n++){t.save(),t.translate(0,384*n),t.beginPath(),t.rect(0,0,2048,384),t.clip(),n&&(t.translate(2048,0),t.scale(-1,1));let c=(e,r,i,a,o,s,c=!0)=>{t.save(),t.translate(r,i),n&&t.scale(-1,1),li(t,e,0,0,a,o,s,c),t.restore()};if(e.vinyl===0)ci(t,oi,[-30,303],[950,296],[1390,-5],[2050,-5],[2050,103],[1810,106],[1410,362],[-30,350]),ci(t,a,[-20,265],[916,258],[1295,-20],[1467,-20],[1008,310],[-20,320]),ci(t,a,[1050,309],[1488,-3],[1545,-3],[1097,309]),ci(t,i?L:`#ff9b26`,[1124,310],[1575,-8],[1631,-8],[1176,310]),ci(t,a,[1198,310],[1434,147],[1388,239],[1306,310]),c(`URAL`,1588,64,67,L,228),c(`ICE SERIES`,1616,113,21,L,132),c(`БАЛТЫМ`,1044,314,28,L,266),c(`DRIFT`,1240,314,28,`#ffb52d`,160),ui(t,148,82,.61,a),c(`RACING`,183,125,19,a,82);else if(e.vinyl===1){ci(t,oi,[0,157],[2048,123],[2048,225],[0,258]);for(let e of[0,111])ci(t,a,[0,143+e],[2048,109+e],[2048,119+e],[0,153+e]);c(`ЖИГУЛИ`,1186,183,59,L,333)}else if(e.vinyl===3){let e=o(2026);for(let n=0;n<68;n++){let r=1880*e(),i=430*e();ci(t,[`#020e2b`,`#6812dd`,`#00dedb`,`#d4ee51`,L,`#1b1741`][n%6],[r,i],[r+20+250*e(),i-25],[r+390,i-370*e()])}c(`СЕВЕР`,1180,191,76,L,260)}e.vinyl!==2&&(t.fillStyle=oi,t.beginPath(),t.roundRect?t.roundRect(655,79,246,208,10):t.rect(655,79,246,208),t.fill(),t.fillStyle=L,t.fillRect(661,111,234,170),c(`ICE DRIFT`,777,97,24,L,192),c(r,775,211,174,oi,211),c(`SPORT`,555,119,36,s?L:a,115),c(`BALTYM`,570,157,23,s?L:a,106),t.fillStyle=a,t.fillRect(519,139,104,3),c(`LADA`,394,60,32,a,120),c(`URAL    •    66`,646,314,22,L,172));let l=o(300+n);for(let e=0;e<3500;e++){let e=l()*2048,n=384-255*l()**4;t.fillStyle=`rgba(217,227,235,`+(.12+l()*.33)+`)`,t.fillRect(e,n,.6+l()*3,1+l()*4)}t.restore()}t.fillStyle=`#12151b`,t.fillRect(0,768,560,122),t.fillStyle=`#f6f6ee`,t.fillRect(5,773,550,112),t.fillStyle=oi,t.fillRect(420,773,5,112),li(t,`Т`,49,839,74,oi),li(t,`0`+r,177,835,108,oi,194),li(t,`ВТ`,345,839,74,oi,125),li(t,`196`,485,814,64,oi,108),li(t,`RUS`,461,863,23,oi,55);for(let[e,n]of[`white`,`#214f9b`,`#d12d2d`].entries())t.fillStyle=n,t.fillRect(497,850+e*8,42,8);t.fillStyle=oi,t.fillRect(575,768,1465,124),ui(t,754,790,1.87,si),li(t,`БАЛТЫМ`,1254,841,103,L,536,!0),li(t,`ДРИФТ`,1700,841,103,`#ff5730`,400,!0),t.fillStyle=oi,t.fillRect(575,904,1465,119),li(t,`URAL`,1001,972,102,L,338,!0),li(t,`ICE`,1334,972,102,`#ff5b34`,235,!0),li(t,`SERIES`,1720,972,102,L,493,!0),li(t,r,135,982,117,`#fff2a8`,203,!0),t.fillStyle=`#14181f`,t.fillRect(262,901,208,48),li(t,[`ЖИГУЛИ  2105`,`LADA  1600`,`ЛАДА  2104`][e.model],365,927,32,`#d6d6ce`,194),t.fillStyle=e.model===1?`#90221f`:`#192232`,t.fillRect(477,901,88,122),t.strokeStyle=`#ece8dc`,t.lineWidth=5,t.beginPath(),t.moveTo(513,922),t.lineTo(513,978),t.lineTo(493,989),t.lineTo(547,989),t.lineTo(554,973),t.stroke(),ci(t,`#fbf8ed`,[519,919],[548,955],[519,967])})}function fi(e,t,n,r){return[[e/2048,1-(t+r)/1024],[(e+n)/2048,1-(t+r)/1024],[(e+n)/2048,1-t/1024],[e/2048,1-t/1024]]}function pi(e,t,n){let r=(t+1.715)/4.01;return e>0&&(r=1-r),[Math.min(.999,Math.max(.001,r)),1-((e>0?384:0)+Math.max(2,Math.min(382,384*(.895-n)/.755)))/1024]}function R(e,t,{tint:n=null,uv:r=null,columns:i=null}={}){let a=e.p.length/3,o=t.length,s=t[0].length,c=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l;for(let u=0;u<o;u++){let d=i?.(u),f=[];for(let l=0;l<(d?.length??s);l++){let p=d?d[l]:l;i&&f.push([p,e.p.length/3]);let m=t[u][p],h=c(t[u][Math.min(p+1,s-1)],t[u][Math.max(0,p-1)]),g=c(t[Math.min(u+1,o-1)][p],t[Math.max(0,u-1)][p]),_=h[1]*g[2]-h[2]*g[1],v=h[2]*g[0]-h[0]*g[2],y=h[0]*g[1]-h[1]*g[0],b=Math.hypot(_,v,y)||1,x=n?n(m,p,u):1;if(e.p.push(...m),e.n.push(_/b,v/b,y/b),e.col.push(x,x,x),e.uv.push(...r?r(m,p,u):[p/(s-1),u/(o-1)]),p&&u&&!i){let t=a+u*s+p,n=t-1,r=n-s,i=r+1;e.idx.push(r,i,n,i,t,n)}}if(i&&l){let t=0,n=0;for(;t+1<l.length||n+1<f.length;){let r=l[t][1],i=f[n][1];n+1===f.length||t+1<l.length&&l[t+1][0]<=f[n+1][0]?e.idx.push(r,l[++t][1],i):e.idx.push(r,f[++n][1],i)}}l=f}}var z=0xffffff,B=856601,V=1777702,mi=3159611,H=0xc3cbd0,U=8621461,hi=0xe6791b,gi=0xa91314;function W(e,t,n,r=z,i=6){for(let a=1;a<t.length;a++)e.pipe(t[a-1],t[a],n,r,i,n,!0)}function _i(e,t,n,r=3){let i=[];for(let a=0;a<4;a++){let o=(a===0||a===3?1:-1)*(e*.5-n),s=(a<2?1:-1)*(t*.5-n);for(let e=0;e<=r;e++){let t=(a+e/r)*Math.PI*.5;i.push([o+Math.cos(t)*n,s+Math.sin(t)*n])}}return i}function G(e,t,n,r,i,a=z,o=0,s=3){let c=_i(n,r,i,s),l=c.map(([e,t])=>[.5+e/n,.5+t/r]);e.face(c.map(([e,n])=>t(e,n,o)),a,l)}function K(e,t,n,r,i,a,o,s,c=3,l=0){let u=e=>_i(n-2*e,r-2*e,Math.max(4e-4,i-e),c).map(([n,r])=>t(n,r,l+o*e/a)),d=u(0),f=u(a);for(let t=0;t<d.length;t++){let n=(t+1)%d.length;e.quad(d[t],d[n],f[n],f[t],s)}}var ea=(e,t)=>2+Number(e>0)+2*Number(t),q=(e,t,n)=>e.piece?.(t,n)??e,ta=e=>e<0?`L`:`R`,na=.346,ra=.00335,ia=e=>-.567-.022*s(.63,.48,e),aa=[[.224,.812],[.251,.812],[.264,.847],[.296,.867],[.368,.888],[.467,.926],[.553,.975],[.604,1.026],[.633,1.077],[.655,1.142],[.669,1.2],[.693,1.223],[.737,1.231],[.784,1.24],[.844,1.245],[.882,1.245]];function oa(e,t){let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return f(i,o,l((t-r)/(a-r)))}var sa=e=>oa(aa,e),ca=(e,t)=>e?[.34935,sa(t)-ra]:[ia(t)+ra,.34264999999999995],la=(e,t,n)=>[t[0]+e*n,t[1],t[2]],ua=(e,t)=>e.map(e=>e[t<0?e.length+t:t]);function da(e,t,n,r,i){let a=([,e])=>f(.41,1,s(.205,.484,e)),o=([,e,t])=>pi(n,t,e),c=e.cfg.vinyl!==2;e.printOnSteel&&c?R(t.paint,r,{tint:a,columns:i,uv:e=>{let[t,n]=o(e);return[2+t,n]}}):(R(t.paint,r,{tint:a,columns:i}),c&&R(t.decals,r,{uv:o,columns:i}))}function fa(e,t,n,r=.013){R(e.paint,[n,n.map(e=>la(t,e,-r))],{tint:(e,t,n)=>n?.22:.74})}function pa(e,t,n,r,i){if(!e.classic)return;let a=(e,t,a)=>{R(e,t.map(([e,t])=>i.map(i=>n.sideAt(r,n.crease(i)+t,i,e))),{tint:(e,t,n)=>a[n]})};a(t.trim,[[-.001,-.014],[.009,-.012],[.01,.011],[-.001,.014]],[.004,.01,.016,.006]),a(t.metal,[[.007,-.009],[.016,-.006],[.018,.004],[.008,.008]],[.14,.55,.95,.36])}function ma(e,t,n,r,i){let a=q(e,ea(n,r),(r?`Rear`:`Front`)+` door · `+ta(n)),o=r?1.101:.222,c=i.map(e=>{let[i,a]=ca(r,e),c=s(.7,.757,e),l=[i,i+.0048,i+.024,f(i,a,.34),f(i,a,.56),...[-.106,-.079,-.043,0,.044,.079,.102].map((e,t)=>f(f(i,a,.64+t*.05),o+e,c)),a-.013,a-.0048,a];return l.map((r,c)=>{let u=(r-i)/(a-i),d=.0232*u*(1-u)*s(.251,.46,e)*s(.875,.715,e),f=.0116*s(1,.62,Math.hypot((r-o)/.105,(e-.802)/.052)),p=c===0||c===l.length-1?.0036:c===1||c===l.length-2?6e-4:0;return t.sideAt(n,e,r,d-f-p-.004*s(.272,.252,e))})});da(e,a,n,c,e=>i[e]<.751?[0,1,2,4,12,13,14]:null);for(let e of[ua(c,0),ua(c,-1),c[0]])fa(a,n,e);let[l,u]=ca(r,t.crease(.1));pa(e,a,t,n,[l+.004,f(l,u,.52),u-.004]);let d=c[c.length-1];R(a.paint,[d,d.map(([e,t,r])=>[e-n*.008,t+.009,r]),d.map(([,e,t])=>[n*.745,e+.011,t])])}function ha(e,t,n,r,i){let{sideAt:a,crease:o,height:s}=n,c=[0,.139,.157,.225,.266,.52,.88,.965,1].map(e=>i.map(([t,n])=>a(r,f(n,o(t),e),t))),l=[0,.095,.38,.683,.904,1].map(e=>i.map(([t])=>a(r,f(o(t),s(t),e),t)));return da(e,t,r,c),da(e,t,r,l),[...c,...l.slice(1)]}var ga=e=>[.252,.258,.264,.276,.296,.306,.323,.336,.346,.365,.384,.467,.553,.604,.633,.655,.669,.693,e-.016,e,e+.013,.753,.768,.788,.809,.828,.844,.86,.875];function _a(e,t,n,r){let{classic:i,size:a}=e,o=` · `+ta(n),s=q(e,0,`Front wing`+o),c=q(e,0,`Rear quarter`+o),u=q(e,0,`Sill`+o),d=ga(t.crease(0)),p=ha(e,s,t,n,r.slice(0,24)),m=ha(e,c,t,n,r.slice(42)),h=(e,r,i=0)=>t.sideAt(n,r,e,i),g=(e,t)=>{let n=1;for(;n<e.length-1&&e[n][1]<t;)n++;let r=e[n-1],i=e[n],a=l((t-r[1])/(i[1]-r[1]));return r.map((e,t)=>f(e,i[t],a))},_=ua(p,-1),v=ua(m,0),y=(e,t)=>[...new Set([...e,...t.map(e=>e[1])])].sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>31e-5),b=y([.224,.246,...d],_).map(e=>{let t=ia(e)-ra;return[g(_,e),h(t-.019,e),h(t-.0048,e,-5e-4),h(t,e,-.0036)]});da(e,s,n,b),fa(s,n,ua(b,-1));let x=r.slice(32,43).map(([e,t])=>[t,e]),S=y([.224,.246,...d,...x.map(([e])=>e)],v),C=r.slice(32,43).map(([e,t])=>h(e,t)),w=S.map(e=>{let t=sa(e)+ra,n=oa(x,e);return[h(t,e,-.0036),h(t+.0048,e,-5e-4),h(f(t,n,.47),e),e<v[0][1]?g(C,e):g(v,e)]});da(e,c,n,w),fa(c,n,ua(w,0)),ma(e,t,n,!1,d),ma(e,t,n,!0,d);let T=[p[0].slice(0,4),[b[0][0],b[0][b[0].length-1],w[0][0],w[0][w[0].length-1]],m[0].slice(-7)];for(let e of T)R(u.trim,[e,e.map(([,e,t])=>[n*.526,e+.008,t])],{tint:()=>.012});let E=[.224,.237,.244,.247].map(e=>[h(ia(e)-ra,e),h(sa(e)+ra,e)]);R(u.paint,E,{tint:()=>.54}),u.trim.box(.759*n,.218,.083,.053,.028,1.616,B),u.metal.box(.782*n,i?.238:.244,.084,.013,i?.021:.009,1.616,i?H:U);let D=[.246,...d];for(let e of[ia,()=>na,sa])R(u.trim,[-.012,.012].map(t=>D.map(n=>h(e(n)+t,n,-.009))),{tint:()=>.004});R(u.trim,[.238,.27].map(e=>[h(ia(e),e,-.008),h(sa(e),e,-.008)]),{tint:()=>.004}),pa(e,s,t,n,[a.front+.101,-1.435,-1.28,-1.075,-.825,-.576]);let O=n>0?[[1.238,1.54,1.77,1.81],[1.822,1.96],[1.978,2.015,a.rear-.084]]:[[1.238,1.54,1.77,2.015,a.rear-.084]];for(let r of O)pa(e,c,t,n,r);let k=(e,t,n)=>h(-1.515+e,.642+t,n);return G(s.trim,k,i?.121:.113,.046,.008,B,.004,2),G(s.metal,k,.106,.036,.007,i?H:U,.007,2),G(s.emissive,k,.092,.028,.006,hi,.011,2),n>0&&eo(e,t),{front:ua(p,0),rear:ua(m,-1)}}function eo(e,t){let n=q(e,0,`Fuel filler · R`),r=e.wagon?1.829:1.894,i=e.wagon?.718:.724,a=(e,n,a)=>t.sideAt(1,i+n,r+e,a),o=[[-.061,.056],[.061,.056],[.072,.052],[.076,.042],[.076,.021],[.076,.01],[.076,0],[.076,-.014],[.076,-.042],[.073,-.052]],s=o.concat(o.map(([e,t])=>[-e,-t]),[o[0]]),c=(e,t)=>s.map(([n,r])=>a(n*e,r*e,t));R(n.trim,[c(1.04,.0025),c(.936,.0036)],{tint:()=>.005}),R(n.paint,[c(.961,.003),c(.917,.0054)]),da(e,n,1,[.049,.038,.024,.012,.001,-.012,-.023,-.039,-.049].map(e=>[-1,0,1].map(t=>a(t*(Math.abs(e)>.045?.06:.069),e,.005)))),n.trim.box(...a(-.064,-.021,.008),.005,.02,.006,V)}var to=(e,t,n,r=0)=>[e*(.762-(t-.89)*.213+r),t,n];function no(e,t){return e.flatMap(([n,r],i)=>{let a=([e,a])=>{let o=t[i]/Math.hypot(e-n,a-r);return[f(n,e,o),f(r,a,o)]},[o,s]=a(e[(i+e.length-1)%e.length]),[c,l]=a(e[(i+1)%e.length]);return[0,.333,.667,1].map(e=>[n+(o-n)*(1-e)**2+(c-n)*e*e,r+(s-r)*(1-e)**2+(l-r)*e*e])})}function ro(e,t,n,r,i,a=!1){let o=no(i,[.019,.017,a?.038:.058,a?.072:.038]),s=no(r,[.006,.006,.026,a?.048:.022]),c=o.map(([e,t],n)=>{let r=([n,r],i)=>{let a=i/Math.hypot(n-e,r-t);return[(r-t)*a,(e-n)*a]},i=r(o[(n+o.length-1)%o.length],-1),a=r(o[(n+1)%o.length],1),s=Math.max(.76,1+i[0]*a[0]+i[1]*a[1]);return[(i[0]+a[0])/s,(i[1]+a[1])/s]}),l=e=>[...e,e[0]],u=(e,t)=>l(o.map(([r,i],a)=>to(n,r+c[a][0]*e,i+c[a][1]*e,t))),d=e=>l(s.map(([t,r])=>to(n,t,r,e))),f=d(.006);R(t.paint,[d(e.workshop?-.027:-.008),f,u(-.012,.009),u(-.003,.003)]),R(t.trim,[u(-.015,.005),u(-.011,.014),u(.004,.015),u(.011,-.003)],{tint:(e,t,n)=>[.005,.018,.009,.003][n]}),e.classic&&R(t.metal,[u(-.009,.014),u(-.004,.018),u(0,.014)],{tint:(e,t,n)=>[.22,.92,.42][n]}),t.glass.face(o.map(([e,t])=>to(n,e,t,-.003)),z),e.workshop&&(R(t.trim,[d(-.027),u(-.014,-.021),u(.01,-.01),u(.011,-.003)],{tint:(e,t,n)=>[.012,.019,.01,.004][n]}),R(t.trim,[d(-.028),d(-.032).map(([e,t,n])=>[e,t+.003,n])],{tint:()=>.003}))}function io(e,t,n){let r=q(e,ea(t,n),`Window `+(n?`Rear`:`Front`)+` · `+ta(t)),[i,a]=ca(n,.875);ro(e,r,t,[[.882,i],[.882,a],[1.297,n?e.wagon?1.095:1.051:a],[1.297,n?i:-.262]],n?[[.906,.381],[.906,1.202],[1.27,e.wagon?1.069:1.024],[1.277,.381]]:[[.905,-.517],[.905,.307],[1.277,.307],[1.271,-.217]],!n);let o=(e,n,r,i,a,o,s,c)=>e.pipe(to(t,i,n,s),to(t,a,r,s),o,c,6,o,!0);if(n&&!e.wagon||!n&&e.classic){let i=n?.933:-.223;o(r.trim,i,i-.006,.901,1.277,.009,.004,B),e.classic&&o(r.metal,i,i-.006,.901,1.277,.0047,.014,H),n||(r.metal.box(...to(t,.95,i-.017,.007),.016,.014,.044,U),r.trim.box(...to(t,.95,i-.038,.011),.017,.016,.017,B))}else n||r.trim.quad(...[[.902,-.531],[.902,-.419],[1.008,-.419],[1.008,-.442]].map(([e,n])=>to(t,e,n,.012)),B);let s=(e,n)=>[i+.006,a-.006].map(r=>to(t,e,r,n));if(R(r.trim,[s(.874,.003),s(.88,.023),s(.891,.019),s(.894,.001)],{tint:()=>.007}),R(e.classic?r.metal:r.paint,[s(.879,.022),s(.883,.026),s(.886,.018)],{tint:(e,t,n)=>[.45,.97,.76][n]}),n&&e.cfg.vinyl!==2){let e=[[1.089,.416],[1.089,.721],[1.237,.721],[1.237,.416]].map(([e,n])=>to(t,e,n,.001));r.decals.face(t<0?e:[e[1],e[0],e[3],e[2]],z,fi(16,903,236,117))}}function ao(e,t){let n=q(e,0,`Pillars · `+ta(t)),r=e.size,i=(e,n,r=0)=>to(t,e,n,r),a=(e,t,n,r,a,o=z,s=0)=>e.quad(...[t,n,r,a].map(([e,t])=>i(e,t,s)),o),o=e.wagon?1.095:1.051;if(a(n.paint,[.864,-.732],[.865,-.587],[1.307,-.266],[1.32,-.344]),a(q(e,0,`Rain channel · `+ta(t)).paint,[1.298,-.323],[1.298,r.roof+.021],[1.321,r.roof+.02],[1.321,-.341],z,-.004),a(n.trim,[.839,.313],[.839,.375],[1.312,.374],[1.312,.314],B,-.035),a(n.trim,[.858,-.576],[.858,-.537],[1.303,-.225],[1.303,-.274],B,-.028),a(n.trim,[.858,1.215],[.858,1.26],[1.31,o+.009],[1.31,o-.036],B,-.028),e.wagon){let a=r.rearFoot+.044,s=r.roof+.024;ro(e,n,t,[[.858,1.269],[.826,a],[1.319,s],[1.304,o+.011]],[[.897,1.295],[.891,a-.149],[1.263,s-.125],[1.271,1.143]]),n.trim.pipe(i(.869,1.27,.011),i(.84,a-.092,.011),.008,V,6)}else a(n.paint,[.868,1.263],[.856,1.663],[1.322,1.259],[1.306,o+.008]);io(e,t,!1),io(e,t,!0)}var oo=e=>(e?.layers.enable(2),e),so=`
 uniform highp sampler2DShadow localDepth;
 uniform mat4 sunProjection;
 uniform vec2 penumbra;
 float castShade(vec3 worldPoint){
    if(penumbra.y<=0.)return 0.;
    vec3 co=(sunProjection*vec4(worldPoint,1.)).xyz*.5+.5;
    float fade=1.-smoothstep(.36,.497,max(abs(co.x-.5),abs(co.y-.5)));
    if(fade<=.001)return 0.;
    co.z-=.00042;
    // Four rotated PCF taps, each using the depth texture's bilinear compare.
    vec2 p=vec2(.879,.43)*penumbra.x;
    vec2 q=vec2(-p.y,p.x);
    float visibility=texture(localDepth,co+vec3(p,0.))+texture(localDepth,co-vec3(p,0.))+
       texture(localDepth,co+vec3(q,0.))+texture(localDepth,co-vec3(q,0.));
    return penumbra.y*fade*(1.-visibility*.25);
 }`,co=class{constructor(){let e=new sn(1,1,rr);e.compareFunction=515,e.minFilter=e.magFilter=dn,this.target=new ar(1,1,{depthTexture:e,generateMipmaps:!1}),this.camera=new fe(-1,1,1,-1,.25,152),this.camera.layers.set(2),this.depthMaterial=new it({side:2,colorWrite:!1}),this.light=new M,this.uniforms={localDepth:{value:e},sunProjection:{value:new ct},penumbra:{value:new un},panelBias:{value:0},panelSun:{value:this.light}},this.center=new M}disable(){this.parked=null,this.uniforms.penumbra.value.y=0}draw(e,t,n){if(!n){this.disable();return}let{renderer:r,scene:i,show:a}=e,o=a&&e.inspection&&e.driver?.swing;if(o&&!e.first&&this.parked===e.driver.group.id&&this.version===o.revision&&this.tier===n&&this.theme===e.theme)return;this.parked=o?e.driver.group.id:null,this.version=o?.revision,this.tier=n,this.theme=e.theme;let s=this.camera,c=e.lighting.sun,l=n===2?1280:768,u=o?7.25:a?11:n===2?28:20,d=2*u/l;this.uniforms.panelBias.value=1.78*d;let f=this.uniforms.sunProjection.value;this.light.set(c.x,Math.max(.31,c.y),c.z).normalize();let p=a?0:Math.min(6.2,t.speed*.29),m=this.center.set(t.x+Math.sin(t.yaw-t.beta)*p,0,t.z-Math.cos(t.yaw-t.beta)*p);s.position.copy(this.light).multiplyScalar(76),s.lookAt(0,0,0),s.updateMatrixWorld(),m.applyMatrix4(s.matrixWorldInverse),m.x=Math.round(m.x/d)*d,m.y=Math.round(m.y/d)*d,m.applyMatrix4(s.matrixWorld),s.position.add(m),s.left=s.bottom=-u,s.right=s.top=u,s.updateProjectionMatrix(),s.updateMatrixWorld(),f.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this.target.setSize(l,l);let h=i.overrideMaterial;i.overrideMaterial=this.depthMaterial,r.setRenderTarget(this.target),r.render(i,s),r.setRenderTarget(null),i.overrideMaterial=h,this.uniforms.penumbra.value.set((a?1.64:1.18)/l,[.46,.38,.48,.19,.26][e.theme])}},J=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e)),Y=(e,t,n)=>e+(t-e)*n,lo=e=>e*e,uo=e=>.866+.024*e-.032*lo(Math.min(0,e+.64))-.084*lo(Math.max(0,e-1.6)),fo=e=>.843-.052*Math.max(0,(-e-.98)/.87)**5-.055*Math.max(0,(e-1.43)/.74)**5,po=e=>.037*lo(e)+.103*e**8,mo=(e,t)=>(e<0?-1.856:2.163)-e*po(t/(e<0?.791:.788)),ho=(e,t)=>[e*fo(t),uo(t)-.024*e*e-.055*e**10,t+(Math.max(0,(-t-.91)/.946)**5-Math.max(0,(t-1.57)/.593)**5)*po(e)];function go(e,t){let n=(t,n)=>e.piece?.(t,n)??e,{paint:r,trim:i,low:a,cfg:o}=e,s=a?8:16,c=n(1,`Bonnet`),l=n(6,`Boot lid`),u=(e,t,n)=>{let r=J(10,e=>J(2*s,r=>ho(1-2*r,Y(t,n,e))));R(e.paint,r);for(let r of[-1,1]){let i=J(12,e=>ho(r*Y(.69,.83,t<0?e:1-e),Y(t,n,e)));W(e.trim,i,.0035,B,4)}};u(c,-1.856,-.723),u(l,1.623,2.163);for(let a of[-1,1]){let c=n(a<0?2:3,`Coupe door`),l=(e,t,n=0)=>{let[r,i,o]=ho(a,e);return[r+a*(n+.009*Math.sin(t*Math.PI)-.038*t**5),i-(i-.147)*t,o]},u=[[-1.856,-.64,e],[-.64,.558,c],[.558,2.163,e]];for(let[e,n,r]of u){let i=[e,n];for(let t of m)for(let r of J(s*2,e=>t-.367*Math.cos(e*Math.PI)))r>e&&r<n&&i.push(r);for(let t of J(14,t=>Y(e,n,t)).slice(1,-1))m.every(e=>Math.abs(e-t)>.367)&&i.push(t);i.sort((e,t)=>a*(e-t));let u=i.map(e=>{let t=Math.min(...m.map(t=>Math.abs(e-t))),n=t<=.367001?.298+.363*Math.sqrt(Math.max(0,1-lo(t/.367))):.147,r=(l(e,0)[1]-n)/(l(e,0)[1]-.147);return[0,.025,.065,.09,.13,.32,.49,.68,.86,.96,1].map(t=>l(e,t<.1?t:.09+(t-.09)*(r-.09)/.91))}),d=u[0].map((e,t)=>u.map(e=>e[t]));if(R(r.paint,d),o.vinyl!==2&&R(r.decals,d.map(e=>e.map(([e,t,n])=>[e+a*.002,t,n])),{uv:([,e,n])=>t(a,n,e)}),W(r.paint,d[2],.006,z,5),r===c)for(let e of[u[0],u.at(-1)])W(r.trim,e,.003,B,4);for(let[t,i]of[[-1.856,m[0]-.325],[m[0]+.325,m[1]-.325],[m[1]+.325,2.163]]){let o=Math.max(e,t),s=Math.min(n,i);if(s<=o)continue;let c=[.445,.451,.49,.495].map((e,t)=>J(8,n=>{let r=Y(o,s,a>0?n:1-n),i=l(r,0)[1];return l(r,(i-e)/(i-.147),t===0||t===3?.002:.014)}));R(r.trim,c.reverse(),{tint:()=>.012})}}for(let e of m){let t=J(s*2,t=>[a*.851,.298+.363*Math.sin(t*Math.PI),e-.367*Math.cos(t*Math.PI)]);t.unshift([a*.809,.147,e-.38]),t.push([a*.809,.147,e+.38]),W(r,t,.013,z),R(i,[t,t.map(([,e,t])=>[a*.53,e,t])],{tint:()=>.009})}r.box(a*.812,.164,.084,.069,.081,1.689,z,null,.018),c.trim.box(a*.858,.68,.391,.021,.045,.153,B,null,.009),c.trim.pipe([a*.72,.911,-.507],[a*.921,.934,-.457],.025,B),c.paint.box(a*.929,.953,-.445,.185,.127*.7,.127,z,[0,-a*.2,0],.037),c.trim.box(a*.923,.953,-.382,.149,.061,.012,V,[0,-a*.2,0],.005);let d=e=>[a*(.746-.021*lo(e-.34)),.866+.022*e,e];R(r,[0,.25,.6,1].map(e=>J(s,t=>{let n=Y(-.723,1.623,a>0?1-t:t),r=ho(a,n),i=d(n);return[Y(r[0],i[0],e)+a*.014*Math.sin(e*Math.PI),Y(r[1],i[1],Math.sqrt(e)),n]})));let f=(e,t)=>[a*(Y(Math.abs(d(e)[0]),.613,t)+.014*Math.sin(Math.PI*t)),Y(d(e)[1],1.272-.119*lo(e-.36),t),e],p=e=>Y(-.723,-.142,e),h=e=>Y(1.623,1.013,e),g=(e,t,n,r,i=0,o=1)=>{let s=J(8,e=>{let t=Y(i,o,e);return J(8,e=>f(Y(n(t),r(t),a>0?1-e:e),t))});if(R(e[t],s),t===`glass`)for(let t of[s[0],s.at(-1),s.map(e=>e[0]),s.map(e=>e.at(-1))])W(e.trim,t,.012,B,5)},_=e=>p(e)+.071,v=e=>h(e)-.188-.14*Math.max(0,1-e*6)**2;g(e,`paint`,p,_),g(c,`glass`,_,()=>.533),g(e,`glass`,()=>.533,()=>.605),W(i,J(8,e=>f(.569,e)),.038,B),g(e,`glass`,()=>.605,v),g(e,`paint`,v,h),W(i,J(16,e=>d(Y(-.723,1.623,e))),.013,B),W(r,J(s,e=>f(Y(-.142,1.013,e),1)),.021,z)}let d=(e,t)=>{let n=Y(-.142,1.013,t);return[.613*e,1.272-.119*lo(n-.36)+.051*(1-e*e),n+.066*(2*t-1)*(1-e*e)]};R(r,J(s,e=>J(s,t=>d(1-2*t,e))));for(let t of[-1,1]){let n=t<0?-.723:1.623,a=J(10,e=>J(s,r=>{let i=t*(2*r-1),a=d(i,+(t>0));return[Y(i*(.746-.021*lo(n-.34)),a[0],e)+i*.014*Math.sin(Math.PI*e),Y(.866+.022*n+.009*(1-i*i),a[1],e),Y(n,a[2],e)+t*.023*Math.sin(Math.PI*e)*(1-i*i)]}));R(e.glass,a),R(r,[J(s,e=>ho(t*(2*e-1),n)),a[0]]);for(let e of[a[0],a.at(-1)])W(i,e,.012,B);for(let e of[0,s])W(r,a.map(t=>t[e]),.022,z);let o=t<0?-1.856:2.163,c=J(s*2,e=>ho(t*(2*e-1),o));R(r,[c.map(([e,,t])=>[e,.39,t]),c]);let l=[[.128,.066],[.15,.087],[.185,.071],[.31,.079],[.37,.093],[.414,.102],[.493,.1],[.514,.077],[.52,.005]].map(([e,n])=>J(2*s,r=>{let i=t*(2*r-1);return[i*(.838-.022*lo((e-.35)/.23)),e,o+t*(n-.048*i*i-.285*i**10)]}));R(r,l),R(i,l.slice(5,7).map(e=>e.map(([e,n,r])=>[e,n,r+t*.005])),{tint:()=>.009}),R(i,l.slice(0,2).map(e=>e.map(([e,n,r])=>[e,n,r+t*.004])),{tint:()=>.012})}for(let t of[-1,1]){let n=(e,n,r=0)=>{let i=t*.48-e;return[i,.624+n,mo(-1,i)-.012-r]};G(i,n,.43,.157,.021,B),K(i,n,.431,.158,.021,.009,.006,V);for(let n of[t*.383,t*.567]){let t=(e,t,r=0)=>[n-e,.624+t,mo(-1,n-e)-.026-r];G(e.metal,t,.13,.13,.064,U,0,a?3:6),G(i,t,.11,.11,.054,B,.002,5),G(e.emissive,t,.092,.092,.045,o.lights===1?0xd2eeff:0xffdfa0,.004,5),K(e.metal,t,.114,.114,.056,.005,.003,z,4,.006)}G(i,(e,n,r=0)=>[t*.739-e,.625+n,mo(-1,t*.739-e)-.015-r],.088,.137,.013,hi);let r=(e,n,r=0)=>[t*.126-e,.621+n,-1.868-r];G(i,r,.216,.135,.037,B),K(e.metal,r,.224,.142,.037,.012,.008,z);for(let e=-3;e<=3;e++)i.box(t*.126+e*.025,.621,-1.878,.008,.111,.008,3487803);let s=(e,n,r=0)=>[t*.58+e,.689+n,mo(1,t*.58+e)+.025+r],c=(e,t,n,r,i,a,o)=>{for(let c=0;c<12;c++){let l=t+r*(c/12-.5),u=l+r/12;e.quad(s(l,n-i/2,a),s(u,n-i/2,a),s(u,n+i/2,a),s(l,n+i/2,a),o)}};c(i,0,0,.395,.186,0,B),c(e.brakes,0,-.038,.374,.079,.006,z),c(i,0,.047,.374,.079,.006,hi),c(e.reversing,-t*.127,.047,.103,.069,.013,z);let l=(e,n)=>[t*.589-e,.269+n,-1.947+.048*lo((t*.589-e)/.838)+.27*((t*.589-e)/.838)**10];G(i,l,.194,.085,.014,B),G(e.metal,(e,t)=>{let[n,r,i]=l(e,t);return[n,r,i-.006]},.153,.057,.006,U)}for(let t of[-1,1]){let n=t<0?-1.862:2.17,r=(e,r,i=0)=>[t*e,(t<0?.741:.799)+r,n+t*i];G(e.metal,r,.07,.07,.034,z),G(i,r,.058,.058,.028,B,.002);for(let e=0;e<4;e++){let t=J(5,t=>r(.022*Math.cos((e+t)*Math.PI/2),.022*Math.sin((e+t)*Math.PI/2),.004));i.face([r(0,0,.004),...t],e%2?z:1478362)}}G(i,(e,t,n=0)=>[-e,.239+t,-1.944+.061*e*e-n],.825,.117,.027,B);for(let e of[.21,.24,.27])i.box(0,e,-1.947,.765,.008,.011,3158840)}function _o({classic:e,wagon:t,size:n}){let r=e=>l((-.672-e)/(-.672-n.front)),i=e=>l((e-1.52)/(n.rear-1.52)),a=n=>.875-(e?.073:.086)*r(n)**2-.024*r(n)**9-(t?.028:.058)*i(n)**1.48-.019*i(n)**11,o=t=>(e?.721:.733)-.044*r(t)**2-.014*i(t)**2;return{height:a,crease:o,sideAt:function(c,u,d,f=0){let p=r(d),m=i(d),h=o(d),g=l((u-h)/(a(d)-h)),_=l((h-u)/.51),v=.012*p**2+.026*p**21+.017*m**2+.024*m**18,y=(e?.042:.039)*g**2.8+.009*g,b=.0085*s(.376,.336,u)*s(.301,.336,u),x=(e?.003:.0075)*s(.105,.026,h-u)*s(0,.022,h-u),S=n.half-v-.009*_-.03*_**3-y-b-x-.006*s(h,h-.016,u)-.004*s(h,h+.017,u),C=(.117*l((.694-u)/.51)+.009*g**6)*p**10,w=(t?.154*l((u-.372)/.485):.062*l((.624-u)/.38)+.018*g**4)*m**9;return[c*(S+f),u,d+C-w]}}}function es(e,t,n,r){let{paint:i,trim:a,metal:o,classic:c,low:u,cfg:d}=q(e,0,(r?`Rear`:`Front`)+` arch · `+(n>0?`R`:`L`)),{sideAt:f}=t,p=m[+r],h=r?.658:.694,g=[[.406,.224],[.385,.258],[.369,.319],[.346,.402],[.318,h-.153],[.285,h-.099],[.244,h-.059],[.199,h-.033],[.139,h-.014],[.078,h-.004]];if(c)for(let e=4;e<g.length;e++)g[e][1]+=.012*(1-(e-4)/6);let _=[...g.map(([e,t])=>[-e,t]),[0,h],...g.slice().reverse()];function v(e,t){return _.map(([r,i])=>f(n,i-e*l((i-.28)/.337)*.031,p+r*(1-.085*e),t+s(.26,.52,i)*.005*e))}let y=v(0,0),b=v(1,.019);R(i,u?[y,b]:[y,v(.37,.012),v(.78,.018),b]);let x=v(1.13,.018);R(c?o:i,[b,x],{tint:()=>c?.64:.77});let S=v(1.16,.004),C=e.workshop&&!r,w=S.map(([,e,t])=>[n*.526,e+s(.32,.45,e)*(C?.005:.09),t]),T=[x,S,w];C&&T.push(w.map(([e,t,r])=>[e-n*.003,t-.013-.153*s(.26,.58,t),r])),R(a,T,{tint:(e,t,n)=>[.009,.004,.002,.003][n]}),!u&&c&&(e.coachbuilt?R(o,[v(.84,.021),v(.982,.024),v(1.08,.021)],{tint:(e,t,n)=>[.39,.94,.49][n]}):W(o,b,.004,H,4));let E=d.vinyl===0?0x9f251c:1317153,D=p+.38;if(u)a.box(n*.706,.18,D,.205,.207,.013,E,[.11,0,0]);else{let e=[[.279,.088],[.245,.101],[.188,.103],[.111,.103],[.09,.101],[.081,.095],[.078,.084]],t=(e,t,r=0)=>[n*(.706+e),t,D+.11*(t-.18)+.034*s(.207,.078,t)+r-.006*(e/.102)**2],r=n=>e.map(([e,r])=>[-r,-.049,0,.049,r].map(r=>t(r,e,n))),i=r(-.005),c=r(.005),l=new N(E),u=a.col.length;for(let e of[i,c])R(a,e,{tint:(e,t,n)=>[.37,.54,.94,1,.91,.81,.61][n]*(t===0||t===4?.8:1)});let f=e=>[...e[0],...e.slice(1).map(e=>e[4]),...e[e.length-1].slice(0,4).reverse(),...e.slice(0,-1).reverse().map(e=>e[0])];R(a,[f(i),f(c)],{tint:()=>.44});for(let e=u;e<a.col.length;e+=3)a.col[e]*=l.r,a.col[e+1]*=l.g,a.col[e+2]*=l.b;for(let e of[-.052,0,.052])R(a,[[.203,.003],[.142,.004],[.098,.002]].map(([n,r])=>[t(e-r,n,.004),t(e,n,.009),t(e+r,n,.004)]),{tint:()=>d.vinyl===0?.032:.008});a.box(n*.706,.245,D+.008,.201,.026,.012,V);for(let e of[.639,.771])o.pipe([n*e,.242,D+.01],[n*e,.242,D+.018],.006,U,6)}return _.map(([e,t])=>[p+e,t])}function ts(e,t,n){let{paint:r,trim:i,decals:a,metal:o,classic:c,cfg:l,size:u,low:d}=e,{height:p,crease:m,sideAt:h}=t,g=[[u.front,.267],[u.front+.025,.247],[u.front+.084,.232],...es(e,t,n,!1),...[-.677,-.57,-.3,.05,.333,.58,.76,.844].map(e=>[e,.224]),...es(e,t,n,!0),[1.79,.236],[1.939,.231],[u.rear-.187,.237],[u.rear-.078,.246],[u.rear-.027,.261],[u.rear,.285]];if(e.coachbuilt&&!d)return _a(e,t,n,g);let _=(d?[0,.123,.203,.349,.69,1]:[0,.053,.139,.157,.199,.225,.266,.42,.67,.88,.965,1]).map(e=>g.map(([t,r])=>h(n,f(r,m(t),e),t))),v=(d?[0,.29,.81,1]:[0,.087,.29,.548,.787,.93,1]).map(e=>g.map(([t])=>h(n,f(m(t),p(t),e),t)));function y(t){let i=([,e])=>f(.42,1,s(.21,.487,e)),o=l.vinyl!==2,c=([,e,t])=>pi(n,t,e);e.printOnSteel&&o?R(r,t,{tint:i,uv:e=>{let[t,n]=c(e);return[2+t,n]}}):(R(r,t,{tint:i}),o&&R(a,t,{uv:c}))}y(_),y(v);let b=[_[0].slice(0,4),_[0].slice(23,33),_[0].slice(-7)];for(let e of b)R(i,[e,e.map(([,e,t])=>[n*.526,e+.008,t])],{tint:()=>.012});if(i.box(.759*n,.218,.083,.053,.028,1.616,B),o.box(.782*n,.244,.084,.013,c?.021:.009,1.616,c?H:U),c){let e=[[u.front+.101,-1.435,-1.28,-1.075,-.825,-.571],[-.557,.31,.338],[.354,1.213]];n>0?e.push([1.231,1.54,1.77,1.806],[1.826,1.959],[1.982,2.015,u.rear-.084]):e.push([1.231,1.54,1.77,2.015,u.rear-.084]);for(let t of e){let e=t.map(e=>h(n,m(e),e,.005));W(i,e,.012,B,5),W(o,e.map(([e,t,r])=>[e+n*.011,t+.002,r]),.0085,H,6)}}let x=(e,t=.0037)=>W(i,e.map(([e,t])=>h(n,t,e,.002)),t,1973024,4),S=(e,t)=>[[e,.881],[e,.834],[e,.773],[e,m(e)],[e,.719],[e,.686],[e,.617],[t,.484],[t,.405],[t,.362],[t,.344],[t,.335],[t,.323],[t,.305],[t,.276],[t,.259]];if(x([...S(-.567,-.589),[-.575,.251],[-.546,.249],[.814,.249]]),x(S(.346,.346)),x([[1.245,.879],[1.245,.843],[1.24,.784],[1.231,.737],[1.228,.719],[1.223,.693],[1.202,.67],[1.146,.655],[1.08,.633],[1.031,.604],[.978,.553],[.927,.467],[.891,.368],[.886,.346],[.88,.324],[.868,.296],[.849,.264],[.814,.249]]),!e.coachbuilt)for(let e of[.222,1.101]){let t=(t,r,i)=>h(n,.802+r,e+t,i);G(i,t,.165,.058,.009,B,.006),K(c?o:i,t,.172,.063,.011,.006,.006,c?H:3225144,2,.003),K(o,t,.156,.051,.006,.004,-.001,c?H:U,2,.01),o.box(n*(c?.811:.816),.816,e,.019,.018,.139,c?H:U,null,d?0:.004),d||(i.box(n*(c?.818:.823),.81,e,.008,.006,.133,V),o.box(n*.81,.79,e,.005,.004,.091,U))}e.coachbuilt||((e,t,r)=>{let a=h(n,t,e,.006);o.pipe([a[0]-n*.01,t,e],[a[0]+n*.003,t,e],r,H,d?8:14),d||i.box(a[0]+n*.004,t,e,.002,r*1.18,.0033,B)})(.268,c?.762:.703,.011);let C=(e,t,r)=>h(n,.642+t,-1.515+e,r);if(G(i,C,c?.121:.113,.046,.008,B,.004,2),G(o,C,.106,.036,.007,c?H:U,.007,2),G(e.emissive,C,.092,.028,.006,hi,.011,2),n>0){let t=e.wagon?1.829:1.894,r=e.wagon?.718:.724,a=(e,i,a)=>h(n,r+i,t+e,a);for(let e of[-1,1])W(i,[[-.061,.056],[.061,.056],[.072,.052],[.076,.042],[.076,.021],[.076,.01],[.076,0],[.076,-.014],[.076,-.042],[.073,-.052],[.061,-.056]].map(([t,n])=>a(e*t,e*n,.002)),.0026,B,4);i.box(...a(-.065,-.025,.009),.004,.017,.004,V)}if(!e.coachbuilt&&!d&&!e.wagon){let e=(e,t,r)=>h(n,.653+t,2.046+e,r);G(o,e,.095,.034,.007,H,.004,2),G(i,e,.086,.024,.004,gi,.007,2)}return{ridge:v[v.length-1],front:[..._,...v.slice(1)].map(e=>e[0]),rear:[..._,...v.slice(1)].map(e=>e[e.length-1])}}function ns(e,t,n){let{paint:r,metal:i,trim:a,classic:o,low:c,size:u}=e,d=n?u.front:u.rear,p=n?A.z+.025:u.rearFoot-.043,m=n?1:-1,h=(c?[0,.048,.164,.51,.85,1]:[0,.018,.048,.098,.164,.29,.51,.68,.81,.896,.969,1]).map(e=>f(d,p,e)),g=c?[-1,-.94,-.823,-.61,0,.61,.823,.94,1]:[-1,-.978,-.952,-.94,-.928,-.902,-.827,-.816,-.796,-.65,-.4,-.19,0,.19,.4,.65,.796,.816,.827,.902,.928,.94,.952,.978,1];function _(e,r,i=0){let a=t.height(r),[c,,u]=t.sideAt(1,a,r),f=Math.abs(e),h=l((r-d)/(p-d)),g=(o?.023:.017)*(1-f**2),_=(n?o?.011:.008:.006)*s(.009,.13,h)*s(1,.85,h)*s(.84,.794,f)*s(.42,.799,f),v=(1-h)**22;return[e*c,a+g+_+i+v*.002,u-m*.014*(1-e*e)*v]}if(e.coachbuilt&&!c)return g.map(e=>_(e,d));R(r,h.map(e=>g.map(t=>_(t,e))));for(let t of[-1,1])if(W(a,h.map(e=>_(.94*t,e,.001)),.0029,2498338,4),n){let n=o?19:16;for(let e=0;e<n;e++){let n=t*(.145+e*.0128),r=(e,t)=>_(n/.763,p-t,e);a.quad(r(.002,.082),r(.002,.151),r(.002,.151).map((e,t)=>t===0?e+.0064:e),r(.002,.082).map((e,t)=>t===0?e+.0064:e),B)}if(!c){let[n,r,o]=_(.353*t,-.767,.002);if(a.box(n,r,o,.021,.008,.014,V),e.cfg.vinyl!==2){let[e,n,r]=_(.873*t,d+.144);i.pipe([e,n,r],[e,n+.009,r],.019,H,12),a.box(e,n+.012,r,.01,.006,.05,V,[0,t*.28,0])}}}return(!n||o)&&W(a,g.filter(e=>Math.abs(e)<=.94).map(e=>_(e,p-m*(n?.055:.087),.002)),.0025,B,4),g.map(e=>_(e,d))}function rs(e,t,n,r){let{paint:i,classic:a,wagon:o}=e,c=n?t.front:t.rear,l=e.low?[-1,-.975,-.92,-.49,-.419,0,.419,.49,.92,.975,1]:[-1,-.992,-.975,-.946,-.89,-.61,-.517,-.49,-.468,-.438,-.37,0,.37,.438,.468,.49,.517,.61,.89,.946,.975,.992,1],u=c.map(([e,t,r],i)=>{let c=s(.18,.41,t);return l.map(i=>{let l=.025*(1-Math.abs(i)**13),u=(n?0:a?.024:o?.018:.022)*s(.513,.389,Math.abs(i))*s(.435,.522,t)*s(.799,.72,t),d=n?.024*s(.45,.53,t)*s(.766,.724,t)*s(.997,.896,Math.abs(i)):0,f=l*(.59+.41*c)-u-d;return[e*i,t,r+(n?-f:f)]})});for(let e=0;e<u.length;e++){let t=e/(u.length-1);for(let n of u[e])n[1]-=Math.max(0,1-t*3)*.022*(1-Math.abs(n[0])**4)}if(r){let e=r.length;u[u.length-1]=l.map(t=>{let n=t*r[e-1][0],i=0;for(;i+1<e&&r[i+1][0]<=n;)i++;let a=r[i],o=r[i+1]||a;return a.map((e,t)=>f(e,o[t],(n-a[0])/(o[0]-a[0]||1)))})}if(n&&e.coachbuilt&&!e.low){let t=u[u.length-1];for(let e of t){let t=s(.72,.697,Math.abs(e[0]));e[1]-=.022*t,e[2]+=.021*t}R(e.trim,[t,t.map(([e,t,n])=>[e,t+.006,n+.016])],{tint:()=>.004})}!n&&e.cutRear?e.cutRear(e,u):R(i,u,{tint:([e,t])=>.69+.31*s(.24,.53,t)}),R(i,[u[0],u[0].map(([e,t,r])=>[e*.91,t+.003,r+(n?.1:-.15)])],{tint:()=>.34})}function is({trim:e,metal:t,low:n,size:r,workshop:i}){if(i){e.box(0,.243,.283,.903,.088,1.912,B);for(let t of[-1,1])e.box(t*.367,.285,-1.074,.086,.094,.971,1909547)}else e.box(0,.237,.221,1.127,.121,3.55,B);if(i||e.box(0,.46,-1.118,1.196,.539,.965,B),i||e.box(0,.485,1.696,1.187,.48,.857,B),e.box(0,i?.34:.408,i?.21:.074,i?.158:.271,i?.15:.223,i?1.57:1.982,B),e.box(0,i?.271:.308,.298,i?1.332:1.474,i?.115:.141,2.028,B),i||e.box(0,.658,1.209,1.361,.296,.556,1316891),i||e.box(0,.393,1.894,1.505,.297,.321,B),!i){for(let r of m)if(e.pipe([-.694,.297,r],[.694,.297,r],.038,3159873,9),e.box(0,.265,r,.275,.201,.169,B,null,n?0:.042),!n)for(let n of[-1,1])e.pipe([n*.365,.195,r+.036],[n*.683,.192,r],.024,V,7),t.pipe([n*.544,.226,r],[n*.57,.563,r],.024,U,7)}}function as({trim:e,metal:t,low:n,size:r}){let{pipe:i,tail:a}=r;e.pipe([i,.235,1.681],[i,.231,a-.258],.081,4739160,14),t.pipe([i,.229,a-.319],[i,.211,a-.019],.034,7963274,16,.036,!0),t.ring([i,.211,a-.019],[0,0,1],.035,.0031,H,n?12:22,4),e.pipe([i,.218,a-.15],[i,.211,a-.026],.033,658191,16)}function os(e,t){let{cfg:n,wagon:r,paint:i,trim:a,size:o}=e;if(n.wing===1)return;let s=r?o.roof:o.rear-.089,c=r?1.348:t.height(s)+.002;if(n.wing){for(let e of[-1,1])a.box(e*.49,c+.126,s-.021,.022,.274,.104,V,[.29,0,0]),a.box(e*.49,c+.007,s-.067,.08,.038,.171,B),a.box(e*.809,c+.244,s+.028,.018,.116,.272,B,[-.19,0,0]);a.box(0,c+.242,s+.03,1.618,.04,.241,V,[.18,0,0],.013),i.box(0,c+.272,s+.143,1.616,.018,.019,z)}else{let e=[-.711,-.675,-.555,-.282,0,.282,.555,.675,.711],t=(t,n)=>e.map(e=>[e*(r?.905:1),c+t-.023*(e/.711)**4,s+n-.036*(e/.711)**4]),n=[t(.008,-.086),t(.018,-.052),t(.067,.046),t(.069,.078),t(-.041,.069),t(.008,-.086)];R(r?a:i,n,{tint:()=>r?.021:1}),R(a,[t(.058,.034),t(.075,.052),t(.071,.083),t(.052,.082)],{tint:()=>.016});for(let t of[0,e.length-1])(r?a:i).face(n.slice(0,-1).map(e=>e[t]),r?B:z)}}function ss(e){let t=_o(e);if(e.cfg.model===4){go(e,pi),is(q(e,0,`Running gear`)),as(q(e,0,`Silencer`)),os(q(e,6,`Rear spoiler`),{height:()=>.893});return}ts(e,t,-1);let n=ts(e,t,1);rs(q(e,0,`Front apron`),n,!0,ns(e,t,!0)),rs(q(e,0,`Rear apron`),n,!1,e.wagon?null:ns(e,t,!1)),is(q(e,0,`Running gear`)),as(q(e,0,`Silencer`)),os(q(e,6,`Rear spoiler`),t)}var cs=class{constructor(){let e=new sn(1,1,rr);e.compareFunction=515,e.minFilter=e.magFilter=dn,this.target=new ar(1,1,{depthTexture:e,generateMipmaps:!1}),this.uniforms={trimShade:{value:e},trimView:{value:new ct},softness:{value:new un}},this.cam=new fe(-1.09,1.09,1.09,-1.09,.2,5.8),this.cam.layers.set(3),this.focus=new M,this.direct=new M}draw(e,t,n){let r=e.renderer,i=e.scene,a=this.cam;if(!n){r.initRenderTarget(this.target),this.uniforms.softness.value.set(0,0);return}let o=n===2?512:320;this.target.setSize(o,o);let s=this.focus.set(t.x,.954,t.z),c=e.closeLamps?.[0],l=this.direct;e.theme>=3&&c?l.set(c.x,c.h,c.z).sub(s):l.copy(e.lighting.sun),l.y=Math.max(.24,l.y),a.position.copy(l.normalize()).multiplyScalar(3).add(s),a.lookAt(s),a.updateMatrixWorld(),this.uniforms.trimView.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.uniforms.softness.value.set(1/o,e.theme>=3?-1:1);let u=i.overrideMaterial;i.overrideMaterial=e.sunShadow.depthMaterial,r.setRenderTarget(this.target),r.render(i,a),r.setRenderTarget(null),i.overrideMaterial=u}};function ls(e){return e.beta*s(1.45,6.8,e.speed)*s(-3.4,2.1,e.u)}var us=class{turn(e,t,n,r){if(r||this.target===void 0)return this.target=this.yaw=e,this.velocity=0,e;if(!(t>0))return this.yaw;let i=n?14.5:20,a=c(e-this.target)/t,o=2*a/i,s=c(this.yaw-this.target)+o,l=this.velocity-a+i*s,u=Math.exp(-i*t),d=s+t*l;return this.yaw=c(e-o+d*u),this.velocity=a+(l-i*d)*u,this.target=e,this.yaw}sample(e,t,n,r){let i=e.yaw-.78*ls(e),a=l(e.speed/32);return this.speed=r||this.speed===void 0?a:a+(this.speed-a)*Math.exp(-n*6.15),this.turn(i,n,t,r)+(t?.055:.012)*l(this.velocity,-1.4,1.4)}},ds=class{constructor(e){this.lookX=0,this.lookY=0,this.left=this.right=!1,this.active=!1;let t=null,n=()=>{this.lookX=this.lookY=0,t=null,this.left=this.right=!1};window.addEventListener(`blur`,n),window.addEventListener(`keydown`,e=>{!this.active||e.repeat||e.metaKey||e.altKey||e.ctrlKey||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName)||(e.code===`KeyQ`&&(this.left=!0),e.code===`KeyE`&&(this.right=!0))}),window.addEventListener(`keyup`,e=>{e.code===`KeyQ`&&(this.left=!1),e.code===`KeyE`&&(this.right=!1)}),e.addEventListener(`pointerdown`,n=>{this.active&&!t&&n.button===0&&(t={id:n.pointerId,x:n.clientX,y:n.clientY},e.setPointerCapture(n.pointerId))}),e.addEventListener(`pointermove`,e=>{e.pointerId===t?.id&&this.active&&(this.lookX=l((t.x-e.clientX)*3.4/innerWidth,-1.56,1.56),this.lookY=l((e.clientY-t.y)*1.42/innerHeight,-.65,.39))});for(let r of[`pointercancel`,`pointerup`,`lostpointercapture`])e.addEventListener(r,e=>{t?.id===e.pointerId&&n()})}moving(){return Math.abs(this.pan-this.lookX-1.18*(Number(this.right)-Number(this.left)))>5e-4||Math.abs(this.peek-this.lookY)>5e-4}update(e,t,n,r){let i=e.cam,a=e.opts,o=s(1.22,.5,i.aspect),c=s(2.3,9,t.speed),d=a.motion===!1?0:1,f=(e,t,i)=>r?t:u(e,t,i,n),{roll:p,pitch:m,y:h}=E(t,e.driver.cfg.springs);this.lean=f(this.lean,p*d,7.8),this.surge=f(this.surge,m*d,6.5),this.pan=f(this.pan,this.lookX+1.18*(Number(this.right)-Number(this.left)),13.1),this.peek=f(this.peek,this.lookY,12.1),this.gaze=f(this.gaze,ls(t)*(.49+.23*o),10.1);let g=t.yaw-this.gaze+this.pan,_=Math.sin(t.yaw),v=Math.cos(t.yaw),y=-.313-this.lean*.29+.024*Math.sin(this.pan),b=(a.seat??1)-1,x=1.168-.008*o-.008*b,S=.268+b*.064+.48*this.surge-.033*Math.abs(Math.sin(this.pan)),C=y*Math.cos(p)-x*Math.sin(p),w=y*Math.sin(p)+x*Math.cos(p),T=w*Math.sin(m)+S*Math.cos(m)+e.driver.center,D=l(t.impact+t.nudge*.26),O=(Math.sin(e.age*31.5)+.52*Math.sin(e.age*42.6))*(48e-5*c+.0022*t.off+.012*D)*d,k=w*Math.cos(m)-S*Math.sin(m)+h+O;i.position.set(t.x+v*C-_*T,k,t.z+_*C+v*T);let ee=-.191+.024*b+.04*o+.72*m-.17*this.surge+this.peek;i.lookAt(i.position.x+Math.sin(g),k+Math.tan(ee),i.position.z-Math.cos(g)),i.rotateZ(p*.79-.23*this.lean);let te=l(t.speed/35);this.fov=f(this.fov,66.5+23*o+b*2+te*4*d,4.6),i.fov=this.fov}};function fs(){let e=1024,t=o(8165),n=new Uint8Array(e*512*4);for(let r=0;r<3950;r++){let i=t()*e,a=t()*512,o=.54+t()**4*(r<326?5.96:2.17),s=1+t()**3*.85,c=t(),l=Math.max(0,Math.floor(i-o-1)),u=Math.min(e,Math.ceil(i+o+1)),d=Math.max(0,Math.floor(a-o-1)),f=Math.min(512,Math.ceil(a+s*o+1)),p=(t()-.5)*.36;if(o>3.2){let r=8+t()*42,s=o*.39,l=(t()-.5)*.12;for(let t=0;t<r&&Math.floor(a)+t<512;t++){let o=i+t*l+.44*Math.sin(t*.23),u=s*(1-t/r)+.46;for(let i=Math.max(0,Math.floor(o-u));i<Math.min(e,o+u);i++){let s=((Math.floor(a)+t)*e+i)*4,l=Math.max(-1,Math.min(1,(i+.5-o)/u)),d=131*(1-.8*t/r)*(1-l*l);d<=n[s+3]||(n[s]=128+112*l,n[s+1]=144,n[s+2]=255*c,n[s+3]=d)}}}for(let t=d;t<f;t++)for(let r=l;r<u;r++){let l=(t+.5-a)/(o*(t>a?s:1)),u=(r+.5-i)/o+p*l,d=Math.hypot(u,l);if(d>1+.43/o)continue;let f=Math.min(1,.52+(1-d)*o*1.4),m=(t*e+r)*4;f*255<=n[m+3]||(n[m]=Math.round(128+113*u/Math.max(1,d)),n[m+1]=Math.round(128+113*l/Math.max(1,d)),n[m+2]=Math.round(255*c),n[m+3]=Math.round(f*255))}}let r=new cn(n,e,512);return r.generateMipmaps=!0,r.minFilter=at,r.magFilter=dn,r.userData.shared=!0,r.needsUpdate=!0,r}var ps=`
 varying vec2 panel;
 varying vec3 worldPoint;
 varying float front;
 void main(){
   worldPoint=(modelMatrix*vec4(position,1.)).xyz;
   panel=uv;front=color.r;
   gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
 }`,ms=`
 varying vec2 panel;
 varying vec3 worldPoint;
 varying float front;
 uniform sampler2D grain,heightMap,beads,sceneCopy;
 uniform vec4 motor;
 uniform vec3 sun,snowLight,lightColor;
 uniform vec3 lamps[3];
 uniform vec2 invBuffer;
 uniform float inside,lens,dusk;
 const float park=${ee}, span=${D}, stroke=${y};
 float arc(vec2 q,float x,float from,float to,out float ring,out float delay,out float streak){
   vec2 radial=q-vec2(x,${re});
   float radius=length(radial);
   float ang=atan(radial.y,radial.x);
   float line=min(min(radius-from,to-radius),min(ang-park,park+span-ang)*radius);
   ring=1.-smoothstep(.0,.011,abs(line+.0035));
   float sector=clamp((ang-park)/span,0.,1.);
   float crossTime=acos(1.-2.*sector)*.15915494;
   delay=motor.y+stroke*crossTime;
   if(motor.x>=crossTime){
     delay=stroke*(motor.x-(motor.x>=1.-crossTime?1.-crossTime:crossTime));
   }
   float distanceAA=min(1.,.0024/max(fwidth(radius),.001));
   streak=distanceAA*(.51+.31*sin(radius*1382.)+.14*sin(radius*477.+1.8));
   return smoothstep(-.003,.003,line);
 }
 void main(){
    vec2 q=vec2((panel.x-.5)*1.5,panel.y*${_});
    vec3 V=normalize(worldPoint-cameraPosition);
    vec2 frostUV=q*vec2(.95,1.14);
    vec2 micro=texture2D(grain,frostUV*1.39).xy*2.-1.;
    float noise=texture2D(heightMap,frostUV*3.11+micro*.035).r;
    float clump=texture2D(heightMap,frostUV*.91).r;
    float fuzz=micro.y*.13+micro.x*.22+(noise-.46)*.8+(clump-.49)*.54;
    float distEdge=min(min(panel.y,1.-panel.y),min(panel.x,1.-panel.x)*1.5);
    float clean=0.,delay=9.,seam=0.,marks=0.;
    if(front>.5){
      distEdge=min(min(q.y,${_}-q.y),mix(${A.half},${A.upper},panel.y)-abs(q.x));
      float a,b,ta,tb,sa,sb;
      float left=arc(q,${w[0].join(`,`)},a,ta,sa);
      float right=arc(q,${w[1].join(`,`)},b,tb,sb);
      clean=max(left,right);
      seam=max(a*(1.-right),b*(1.-left));
      delay=min(mix(99.,ta,left),mix(99.,tb,right));
      marks=max(sa*left,sb*right);
    }
    float powder=texture2D(heightMap,q*vec2(5.2,6.8)).r;
    float edge=1.-smoothstep(.011,.073,distEdge+.06*fuzz+.027*(powder-.51));
    float settled=clamp((delay-.3)*(.037+.052*motor.z),0.,1.);
    float frost=(1.-clean)*(.037+.04*motor.z+smoothstep(.002,.39,fuzz)*.32);
    float ridge=seam*(.21+.21*noise)*(.51+fuzz+.53*powder);
    float scatter=clean*smoothstep(.115,.41,fuzz+.15*(powder-.46))*settled*.53;
    float snow=clamp(frost+edge*(.36+.58*noise)+ridge+scatter,0.,.98);
    // A defroster nozzle warms the front side panes. Frost collects
    // chiefly along their outer seal and above the lower weather strip.
    float corner=smoothstep(.319,.496,abs(panel.x-.5))*(1.-smoothstep(.04,.31,panel.y));
    float chilled=min(1.,.19+edge*.78+corner*.66);
    if(front<.5)snow=clamp(.003+.38*edge+.065*chilled*smoothstep(.12,.37,fuzz),0.,.94);
    // Accumulation is strongest at the parked blades and the window seals.
    snow=clamp(snow+max(.0,.108-panel.y)*(1.-clean)*(2.3+5.6*noise),0.,.99);
    vec4 drop=texture2D(beads,panel);
    float covered=drop.a*(1.-smoothstep(.0,.089,drop.b-settled*.87-.026));
    covered*=mix(1.,smoothstep(.046,.49,delay),clean);
    if(clean<.25)covered=drop.a;
    float pearl=(1.-clean)*smoothstep(.59,.72,powder+.21*fuzz);
    snow=clamp(snow+pearl*mix(.113*chilled,.26,front),.0,.97);
    covered=clamp(covered*1.36,0.,1.);
    vec2 normal=(drop.rg*2.-1.)*covered;
    float rim=smoothstep(.41,.94,length(normal));
    float direct=pow(max(.0,dot(V,sun)),26.);
    float glow=0.,point=0.,flare=0.;
    for(int i=0;i<3;i++){
       vec3 ray=lamps[i]-cameraPosition;
       float dist=max(.1,length(ray));
       vec3 direction=ray/dist;
       float t=dot(V,direction);
       float power=(1.-smoothstep(19.,86.,dist))*dusk;
       float facing=max(0.,t);
       glow+=power*pow(facing,42.);
       point+=power*pow(facing,1110.);
       float stripe=1./(1.+340.*abs(direction.y-V.y+.0012*fuzz));
       flare+=power*stripe*pow(facing,65.);
    }
    float shine=direct*.69+glow*1.37;
    vec3 warm=vec3(1.,.79,.51);
    vec3 ice=snowLight*(.72+.44*noise+.83*fuzz)+lightColor*direct*.32+warm*glow*.39;
    vec3 coating=vec3(.48,.63,.75)*(.47+.43*(1.-dusk))+.4*lightColor*direct+warm*glow*.21;
    float fresh=exp(-max(0.,delay)*4.6)*clean;
    float film=(.006+marks*.032)*(1.+shine)+(.024+.127*marks)*fresh;
    vec3 color=mix(coating,ice,snow/max(.001,snow+film));
    float opacity=clamp(snow+film,0.,.985);
    float fleck=pow(max(dot(normal,vec2(-.63,.76)),0.),2.);
    vec3 waterColor=mix(coating,vec3(.038,.07,.105),rim*.93)+vec3(.84,.94,1.)*fleck*(1.46+shine);
    float drops=covered*(.54+rim*.46);
    if(lens>.5&&covered>.01){
       vec2 uv=gl_FragCoord.xy*invBuffer;
       vec3 image=textureLod(sceneCopy,uv-normal*vec2(.007,.014),0.).rgb;
       waterColor=mix(image*(.84-.49*rim),waterColor,.41)+fleck*.87;
       drops=covered*.92;
    }
    color=mix(color,waterColor,drops);
    opacity=max(opacity,drops*.86);
    // Light catches the edge of a water drop, not the whole clear pane.
    float sparkle=covered*(.18+.82*rim)*(.37+1.55*shine);
    color+=warm*(point*.41+glow*.077+flare*.49+sparkle*.56)+shine*vec3(.13,.127,.12)*marks;
    // Scattered light through ice outside the sweep and freshly wiped arcs.
    color+=vec3(.69,.82,1.)*pearl*(.09+.24*shine);
    opacity+=clamp(shine*(.056+.051*fuzz)+point*.145+flare*.111,0.,.29);
    opacity+=clamp(sparkle*.32,0.,.36);
    if(inside<.5){
      color=mix(color,ice,.61);
      opacity=snow*mix(.46,.57,front)+min(.178,drops*mix(.117*chilled,.22,front));
    }
    gl_FragColor=vec4(max(color,vec3(0.)),clamp(opacity,0.,1.));
 }`;function hs(e,[t,n,r]){let i=new j,a=new F(ri());i.position.set(t,re,-.008);let o=2699835,s=527380;a.pipe([0,0,0],[0,0,-.024],.0125,o,14),a.pipe([0,0,-.023],[0,0,-.028],.006,7897226,8);let c=(n+r)/2;a.pipe([0,0,-.014],[c*.76,.018,-.025],.0055,o,7),a.pipe([c*.76,.018,-.025],[c,0,-.025],.0048,s,6),a.box(c,0,.001,r-n,.009,.01,s);for(let e of[-1,1]){a.pipe([c,0,-.023],[c+e*.147,0,-.01],.0045,o,6);for(let t of[-1,1])a.pipe([c+e*.147,0,-.01],[c+e*.147+t*.076,0,-.003],.003,s,4);a.box(c+e*.13,0,-.016,.013,.011,.01,4213079)}return a.box(c,0,-.024,.042,.016,.015,s),a.finish(i),e.add(i),i}function gs(e,t){let n=new j;n.position.set(0,A.y,A.z),n.rotation.x=Math.atan2(A.run,A.rise),e.add(n);let r=w.map(e=>hs(n,e)),i=new ae;t.beads??(t.beads=fs());let a={motor:{value:new _n},beads:{value:t.beads},grain:{value:t.normal},heightMap:{value:t.disp},sun:t.ice.sun,snowLight:{value:new N},lightColor:{value:new N},inside:{value:0},dusk:t.ice.dusk,invBuffer:{value:new un},sceneCopy:{value:t.glow},lens:{value:0},lamps:{value:[new M,new M,new M]}},o=new F(new ht({uniforms:a,vertexColors:!0,vertexShader:ps,fragmentShader:ms,side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1})),s=(e,t)=>[e,A.y+A.rise*t+.002,A.z+A.run*t-.002],c=(e,t)=>[.5+e/1.5,t];o.quad(s(-A.half,0),s(A.half,0),s(A.upper,1),s(-A.upper,1),0xffffff,[c(-A.half,0),c(A.half,0),c(A.upper,1),c(-A.upper,1)]);for(let e of[-1,1]){let t=(t,n)=>[(.762-(t-.89)*.213+.0025)*e,t,n];o.face(h.map(([e,n])=>t(e,n)),0)}let l=o.finish(e,{renderOrder:17});l.layers.set(0);let u,d=new un,f=!1;l.onBeforeRender=e=>{a.lens.value=0,f&&!e.getRenderTarget()&&(e.getDrawingBufferSize(d),u&&u.image.width===d.x&&u.image.height===d.y||(u?.dispose(),u=new pe(d.x,d.y),u.magFilter=u.minFilter=dn,a.invBuffer.value.set(1/d.x,1/d.y),a.sceneCopy.value=u),e.copyFramebufferToTexture(u),a.lens.value=1)};let p;return{motor:i,linkage:n,pane:l,dispose(){u?.dispose()},update(e,t,n,o){let s=ip[n.theme],c=n.opts.wipers!==!1&&!n.show;o.wipe!==void 0&&!i.override?i.seek(o.wipe,o.wet):i.step(e,c,s.flakes);for(let e of r)e.rotation.z=i.angle;if(a.motor.value.set(i.phase,i.age,s.flakes,n.age),n.theme!==p&&(p=n.theme,a.snowLight.value.set(s.snow).convertLinearToSRGB().multiplyScalar(n.theme===3?1.27:.99),a.lightColor.value.set(s.sun).convertLinearToSRGB()),a.inside.value=+t,f=t&&n.performance===2,l.visible=t||!n.show&&n.performance>0,t){let e=n.closeLamps;for(let t=0;t<3;t++){let n=e?.[t],r=a.lamps.value[t];n?r.set(n.x,n.h,n.z):r.set(0,-300,0)}}}}}function _s(e,t,n,r){let i={value:0},a=new F(new ht({vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{tint:{value:n},dusk:r.ice.dusk,sun:r.ice.sun,elapsed:i,lamps:r.poles},vertexShader:`
      varying vec2 q;
      varying vec3 eye,origin;
      varying float clockFace;
      void main(){
        q=uv*2.-1.;
        clockFace=color.r;
        vec4 world=modelMatrix*vec4(position,1.);
        eye=cameraPosition-world.xyz;
        origin=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      uniform vec3 tint,sun,lamps[2];
      uniform float elapsed,dusk;
      varying vec2 q;
      varying vec3 eye,origin;
      varying float clockFace;
      float hand(float angle,float reach,float width,float aa){
        vec2 dir=vec2(sin(angle),cos(angle));
        float d=length(q-dir*clamp(dot(q,dir),-.08,reach));
        return 1.-smoothstep(width,width+aa,d);
      }
      void main(){
        float r=length(q), aa=max(fwidth(r),.006);
        float rim=1.-smoothstep(.948,1.,r);
        vec3 ray=normalize(eye);
        vec3 n=normalize(vec3(q*.175,1.));
        // Map view and light to eye space. The soft reflection slides across
        // the domed glass as the driver's head leans into a transition.
        vec3 bounce=reflect(-mat3(viewMatrix)*ray,n);
        float windowLight=1.-smoothstep(.02,.22,abs(bounce.y-.094+.064*q.x));
        float sky=max(0.,dot(bounce,mat3(viewMatrix)*sun));
        float warm=0.;
        for(int k=0;k<2;k++){
          vec3 d=lamps[k]-origin;
          warm+=pow(max(0.,dot(bounce,mat3(viewMatrix)*normalize(d))),34.)*
            (1.-smoothstep(9.,27.,length(d)));
        }
        vec3 color=vec3(.59,.73,.93);
        float alpha=windowLight*(.055-.035*dusk)+pow(sky,54.)*.18*(1.-dusk);
        alpha+=.068*pow(min(1.,r),8.)+.29*dusk*warm;
        color=mix(color,vec3(1.,.78,.52),clamp(warm,0.,1.));
        if(clockFace>.5) {
          float hour=hand(elapsed*.0001454441,.46,.046,aa);
          float minute=hand(elapsed*.0017453293,.73,.026,aa);
          float second=hand(floor(elapsed)*.104719755,.79,.011,aa);
          float centre=1.-smoothstep(.059,.086+aa,r);
          color=mix(color,tint,max(hour,minute));
          color=mix(color,vec3(1.,.244,.057),max(centre,second));
          alpha=max(alpha,max(max(hour,minute),max(centre,second)));
        }
        gl_FragColor=vec4(color,rim*alpha);
        #include <colorspace_fragment>
      }`}));t.updateMatrix();let o=(e,n,r=!1)=>{let i=(i,a)=>r?[e+i*n,.886+a*n,-.23]:new M(e+i*n,a*n,.0105).applyMatrix4(t.matrix).toArray();a.quad(i(-1,-1),i(1,-1),i(1,1),i(-1,1),r?0xffffff:0)};for(let e of[-.08,.08])o(e,.068);for(let e of[-.198,.198])o(e,.037);o(.24,.032,!0),a.finish(e,{renderOrder:10});let s=[564,798,995,1368,1034];return e=>{i.value=s[e.theme]*60+e.age}}var ec=[0xffaa54,0xa9eaff,9565888],tc=e=>ec[e]??ec[0],nc=592912,rc=8817296,ic=[0,0,1];function ac(e,n,r,i,a){let o=a===0,s=a===1,c=a>=2;e.save(),e.translate(n,r),e.scale(i/200,i/200);let l=e.createRadialGradient(0,10,31,0,0,199);l.addColorStop(0,`#191d23`),l.addColorStop(.74,`#0b1016`),l.addColorStop(.918,`#20272c`),l.addColorStop(1,`#020507`),e.fillStyle=l,e.beginPath(),e.arc(0,0,200,0,Math.PI*2),e.fill();let u=c?12:o?40:36,d=c?6:o?5:4,f=c?164:248;e.shadowColor=`#feffe7`,e.shadowBlur=c?6:5,e.textAlign=`center`,e.textBaseline=`middle`,o&&(e.beginPath(),e.arc(0,0,174,((.8-.5)*f-90)*t,(.5*f-90)*t),e.lineWidth=19,e.strokeStyle=`#ec2412`,e.shadowColor=`#fe1c0b`,e.stroke());for(let n=0;n<=u;n++){let r=(n/u-.5)*f*t,i=n%d===0,l=o&&n>=32||c&&n>10;e.save(),e.rotate(r),e.shadowColor=l?`#ee220b`:`#fff8d8`,e.shadowBlur=i?8:4,e.fillStyle=l?`#ff3921`:i?`#fffff5`:`#d0d7d7`;let p=c?i?12:6:i?6:3;if(e.fillRect(-p/2,-182,p,i?25:13),i){e.translate(0,c?-111:-134),e.rotate(-r),e.font=c?`bold 42px Arial`:`bold 29px Arial`;let t=c?[[`50`,`90`,`130`],[`0`,`4`,`8`]][a-2][n/6]:s?n*5:n*2;e.fillText(String(t),0,0)}e.restore()}e.shadowColor=`#fffce7`,e.fillStyle=`#dfebdd`,e.font=c?`bold 31px Arial`:`bold 19px Arial`,e.fillText([`× 100   об/мин`,`км/ч`,`°C`,`кгс/см²`][a],0,c?60:-46),c||(e.font=`bold 14px Arial`,e.fillStyle=`#d8d6c9`,e.fillText(`ВАЗ`,0,65),o?(e.strokeStyle=`#ffa393`,e.lineWidth=4,e.beginPath(),e.arc(0,113,17,0,Math.PI*2),e.stroke(),e.font=`bold 25px Arial`,e.fillText(`P`,0,114),e.fillStyle=`#9d9d90`,e.font=`bold 17px Arial`,e.fillText(`−    +`,0,152)):(e.fillStyle=`#03060c`,e.shadowBlur=0,e.fillRect(-82,86,164,41))),e.shadowBlur=0;let p=e.createLinearGradient(0,-200,0,16);p.addColorStop(0,`rgba(179,215,255,.24)`),p.addColorStop(1,`rgba(91,161,201,0)`),e.fillStyle=p,e.beginPath(),e.arc(0,0,185,3.1,6.5),e.fill(),e.restore()}function oc(){return P(1024,768,e=>{e.fillStyle=`#080b10`,e.fillRect(0,0,1024,768),ac(e,256,256,249,0),ac(e,768,256,249,1),ac(e,128,640,125,2),ac(e,384,640,125,3),e.fillStyle=`#fdffe9`,e.shadowBlur=6,e.shadowColor=`#fff7d5`,e.font=`600 31px Arial`,e.textAlign=`center`;for(let[t,n]of[`◖≡`,`❄`,`△`,`▤`,`◉`].entries())e.fillText(n,563+101*t,563);e.font=`bold 43px monospace`,e.textAlign=`left`,e.fillText(`БАЛТЫМ`,546,640),e.fillText(`96.6`,879,640),e.font=`bold 21px Arial`,e.fillText(`FM   1`,764,639),e.fillStyle=`#afa997`,e.fillRect(540,658,466,2);for(let t=0;t<62;t++)e.fillRect(543+t*7.54,664,3,t%6==0?13:6);e.fillStyle=`#fdffe9`,e.font=`bold 20px Arial`,e.fillText(` 1          2          3          4          5          6 `,567,721)})}var sc=(e,t,n,r)=>[[e/1024,1-(t+r)/768],[(e+n)/1024,1-(t+r)/768],[(e+n)/1024,1-t/768],[e/1024,1-t/768]],cc=(e,t,n,r,i,a,o,s=0xffffff)=>e.quad([t-i/2,n-a/2,r],[t+i/2,n-a/2,r],[t+i/2,n+a/2,r],[t-i/2,n+a/2,r],s,o);function lc(e,n,r,i,a){let o=a>=2,s=o?.039:.071;n.pipe([i,0,-.014],[i,0,0],s+.004,nc,40),n.ring([i,0,.001],ic,s,.0031,rc,48,6),n.ring([i,0,.004],ic,s-.004,.0021,1975338,48,5);let c=s-.005,u=o?256:512,d=o?(a-2)*u+128:a*u+256,f=o?640:256,p=[],m=[];for(let e=0;e<48;e++){let t=Math.cos(e*Math.PI/24),n=Math.sin(e*Math.PI/24);p.push([i+c*t,c*n,.003]),m.push([(d+t*u*.48)/1024,1-(f-n*u*.48)/768])}r.face(p,0xffffff,m);let h=new F(I()),g=o?.0016:.0021;h.face([[-g,-c*.29,.005],[g,-c*.29,.005],[g*.34,c*.892,.005],[-g*.34,c*.892,.005]],0xff5824),h.box(0,-c*.19,.006,g*2.72,c*.18,.002,9864823),h.pipe([0,0,.006],[0,0,.008],c*.116,2500915,14),h.pipe([0,0,.008],[0,0,.009],c*.071,1382689,14);let _=h.finish(e);return _.position.x=i,e=>{_.rotation.z=(.5-l(e))*(o?164:248)*t}}function uc(e,t){let n=new F(I({map:P(96,704,e=>{e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 51px monospace`;for(let t=0;t<2;t++){e.fillStyle=t?`#fffbe1`:`#151922`,e.fillRect(t*48,0,48,704),e.fillStyle=t?`#10151b`:`#fffbe1`;for(let n=0;n<11;n++)e.fillText(n%10,24+48*t,n*64+32)}})}));for(let e=0;e<6;e++){let t=.08+(e-2.5)*.00854,r=e===5?.5:0;cc(n,t,-.035,.00435,.00796,.0121,[[r+.017,.01],[r+.483,.01],[r+.483,.1],[r+.017,.1]])}let r=n.finish(e).geometry.attributes.uv,i=-1;return e=>{if(n.mat.color.copy(t.mat.color),i===e)return;i=e;let a=Math.max(0,e)/100,o=l((a%1-.95)*20),s=Math.floor(a)%1e6,c=!0;for(let e=5;e>=0;e--){let t=s%10,n=t+(c?o:0);for(let t=0;t<4;t++)r.setY(e*4+t,1-(n+(t<2?.98:.02))/11);c=c&&t===9,s=Math.floor(s/10)}r.needsUpdate=!0}}function dc(e,t,n,r){let i=new j;e.add(i),i.position.set(-.328,.902,-.245),i.rotation.x=-.247;let a=new F(t(+(n.model===1))),o=new F(I({map:oc()}));a.box(0,0,-.025,.506,.179,.041,n.model===1?8734756:593429,null,.013),a.box(0,.093,-.068,.535,.021,.194,2106412,[.01,0,0],.009),a.box(0,.081,.014,.508,.006,.014,3949129);for(let e of[-1,1]){a.box(e*.252,-.001,-.051,.023,.188,.139,1514532,null,.009);for(let t of[-.067,.068])a.pipe([e*.229,t,-.008],[e*.229,t,.001],.003,rc,8)}let s=lc(i,a,o,-.08,0),c=lc(i,a,o,.08,1),l=lc(i,a,o,-.198,2),d=lc(i,a,o,.198,3),f=uc(i,o),p=new F(I());p.ring([-.08,-.037,.006],ic,.0064,.0015,0xff2b09,18,5),p.box(-.08,-.037,.006,.006,.007,.001,0xff3514);let m=p.finish(i),h=new F(I());for(let e=0;e<3;e++)h.box(-.01+e*.01,.063,.004,.0056,.004,.002,0xff4313);let g=h.finish(i),_=new F(I());_.box(-.008,-.052,.005,.006,.0038,.001,7536529),_.box(.008,-.052,.005,.006,.0038,.001,6737663),_.finish(i),a.finish(i),o.finish(i);let v=_s(e,i,o.mat.color,r),y=new F(o.mat),b=new F(I()),x=new F(t(0)),S=new j;e.add(S),S.position.set(.047,.796,-.242),S.rotation.x=-.184,x.box(0,-.063,-.051,.313,.253,.096,1448739,null,.017);for(let e=0;e<5;e++){let t=(e-2)*.047;x.box(t,.032,.002,.042,.033,.022,526861,null,.005),cc(y,t,.032,.014,.025,.017,sc(513+e*101,513,100,65))}x.box(0,-.033,.003,.268,.072,.025,2895926,null,.007),x.box(0,-.033,.013,.259,.063,.014,329739,null,.004),cc(y,.004,-.024,.022,.172,.034,sc(526,581,493,102)),cc(y,.002,-.053,.022,.161,.013,sc(553,691,411,43));for(let e of[-.108,.109])x.pipe([e,-.029,.018],[e,-.029,.037],.018,4344144,24),x.ring([e,-.029,.037],ic,.015,.0017,9015448,20,5),x.pipe([e,-.029,.035],[e,-.029,.04],.014,nc,20),b.box(e-.004,-.02,.041,.002,.005,.001,0xff8d35);x.box(0,-.099,.002,.245,.045,.041,nc);for(let e=0;e<2;e++)x.box(0,-.09-e*.019,.022,.197,.006,.006,4673112),x.box(-.061+.092*e,-.09-e*.019,.029,.023,.012,.012,2435637),b.box(-.061+.092*e,-.09-e*.019,.035,.014,.002,.002,e?0xe3491f:6070738);x.finish(S),y.finish(S),b.finish(S),o.mat.map.anisotropy=4;let C=new N(0xfff9ea),w=new N,T=0,E=0,D=0;return(e,t,n,r)=>{let i=(e,t,i)=>r||!n?t:u(e,t,i,n);T=i(T,e.rpm||920,19),D=i(D,e.speed*3.6,25),E=i(E,.24+T*67e-6,6.2),s(T/8e3),c(D/180),l(.476+.02*(1-Math.exp(-t.age/22))+.023*e.throttle),d(E),m.visible=e.hand>.11,g.visible=e.rpm>6350,o.mat.color.copy(C).lerp(w.set(tc(t.opts.tint)),[.38,.1,.68,1,.88][t.theme]),t.theme===3&&o.mat.color.multiplyScalar(1.29),v(t),f(e.mileage??t.metres??0)}}var fc=790549,pc=2632756,mc=1317152,hc=0xa2a3a4,gc=[0,0,1],_c=.162;function el(e,t,n){let r=new _t;r.moveTo(.029,-.02),r.lineTo(.089,-.015),r.lineTo(.146,-.019),r.lineTo(.161,-.024),r.lineTo(.161,.024),r.lineTo(.111,.014),r.lineTo(.038,.023),r.lineTo(.029,-.02);for(let e of[.066,.094,.121]){let t=new pt;t.absarc(e,.001,.0077,0,T,!0),r.holes.push(t)}let i=new nn(r,{depth:.004,bevelEnabled:!0,bevelSegments:2,bevelSize:.001,bevelThickness:8e-4,curveSegments:6});for(let r=0;r<t;r++){let t=[-.16,Math.PI+.16,Math.PI*1.5][r];e.add(i,n?9273453:5528935,0,0,-.008,[0,0,t])}i.dispose()}function tl(e){let t=P(192,192,t=>{t.fillStyle=`#10141b`,t.fillRect(0,0,192,192),t.strokeStyle=`#ff6234`,t.lineWidth=5,t.beginPath(),t.arc(96,96,85,0,T),t.stroke(),t.textAlign=`center`,t.fillStyle=`#f8e7ce`,t.font=`italic 87px "Russo One", Arial`,t.fillText(String(e.number).padStart(2,`0`),94,122,138),t.font=`bold 19px Arial`,t.fillText(`БАЛТЫМ`,96,151)}),n=new ge(new an(.023,32),new tt({map:t,color:0xabb1b6}));return n.position.z=.018,n}function nl(e,t,n){let r=new j;e.add(r);let i=new F(t),a=n.model===1,o=a?0xe8b759:n.model===2?6343669:0xfa6824,s=(e,t,n,r,a=n)=>i.pipe([0,0,e],[0,0,t],n,r,32,a);s(-.116,-.049,.031,fc,.04);for(let e=0;e<6;e++)s(-.075+e*.006,-.072+e*.006,.041,pc);s(-.042,.003,.043,fc),el(i,3,a),i.ring([0,0,0],gc,_c,.016,a?3025191:pc,96,12),i.ring([0,0,.009],gc,.149,.0017,527121,72,5),i.ring([0,0,.009],gc,.175,.0014,1382173,84,5);for(let e=0;e<118;e++){let t=e*T/118,n=.151;i.box(n*Math.cos(t),n*Math.sin(t),.0117,.0034,.0044,92e-5,e%2==0?0xb25834:8475716,[0,0,t+(e%2?.42:-.42)])}for(let e of[-1,1]){let t=e*.147;i.pipe([t,.034,-.002],[t,.014,.001],.013,pc,14,.019),i.pipe([t,.014,.001],[t,-.031,.001],.019,pc,14,.014)}for(let e of[-.011,.011])i.pipe([e-.002,.1617,0],[e+.002,.1617,0],.0165,mc,14);i.pipe([-.009,.162,0],[.009,.162,0],.0168,o,18),s(.002,.009,.043,a?4340023:2304049),i.ring([0,0,.01],gc,.041,.0017,6251888,40,5),s(.008,.015,.029,fc),i.ring([0,0,.016],gc,.025,.0017,hc,28,4);for(let e=0;e<6;e++){let t=(e+.5)*T/6,n=.034*Math.cos(t),r=.034*Math.sin(t);i.pipe([n,r,.008],[n,r,.013],.0039,hc,8),i.pipe([n,r,.013],[n,r,.0134],.0019,fc,6)}return i.finish(r),r.add(tl(n)),r}var rl=new ue(1,12,7);function il(e,t,n,r){let i=new j;e.add(i);let a=new F(n),o=(e,n,r,i,o,s,c,l=0,u=0,d=0)=>a.add(rl,c,e*t,n,r,[l,u*t,d*t],new M(i,o,s));o(.011,-.006,.024,.039,.048,.0195,mc,-.16,.15,.03),o(.021,-.011,.034,.03,.041,.014,4609126,-.23,.19,-.31);for(let e=0;e<4;e++){let t=.029-e*.0182,n=1-e*.039,r=e===0?-.003:e===3?-.004:0,i=e%2?2304562:2567734;o(.015+r,t,.024,.026*n,.0104,.0115,i,-.02,-.37,.095-e*.024),o(.024+r,t,.003,.012*n,.0103,.0225,i,.03,-.09),o(.008+r,t,-.015,.02*n,.0093,.0106,1382944,.05,.22),o(-.009+r,t,-.012,.011,.009,.01,mc,.05,.26),o(.024+r,t,.023,.012,.0066,.0095,4278096,-.18,-.29)}o(-.009,.001,.027,.015,.031,.014,2435891,-.12,-.45,.48),o(-.021,.024,.018,.0124,.024,.0118,pc,-.49,-.18,.24),o(-.024,.039,.008,.011,.014,.011,mc,-.43,-.12,.13),o(.012,-.046,.05,.031,.04,.025,2107186,-.56,.16,.21);for(let e of[0,1,2])o(.004+e*.006,-.009,.049,.0021,.012,.0025,e===2?r:0xa1a8af,-.17,.08,-.46);for(let e=0;e<3;e++)a.box(.013*t,-.053-e*.005,.07+e*.003,.053,.003,.0035,e===1?r:1185567,[-.57,.14*t,.08*t]);a.finish(i);let s=new F(n);s.pipe([0,0,0],[0,1,0],.059,1844273,16,.038),s.pipe([0,.85,0],[0,1.02,0],.041,3160131,16,.034),s.pipe([0,.872,0],[0,.887,0],.041,r,16,.04),s.pipe([0,.825,0],[0,.838,0],.042,0xa9afb6,16);for(let e=0;e<4;e++){let t=.1+e*.158;s.pipe([0,t,0],[0,t+.13,0],.062-t*.016,2239030,14,.05-t*.014)}let c=s.finish(e),u=new F(n);u.pipe([0,0,0],[0,1,0],.066,2239030,16,.059),u.pipe([0,.24,0],[0,.73,0],.065,2634301,16,.064),u.pipe([0,.61,0],[0,.666,0],.066,4344662,16);let d=u.finish(e),f=new F(n);f.add(rl,2370872,0,0,0,null,new M(.061,.063,.061));let p=f.finish(e),m=new M(.171*t,-.057,.506),h=new M,g=new M,_=new M(0,1,0),v=new M,y=new M,b=(e,t,n)=>{y.copy(n).sub(t),e.position.copy(t),e.scale.y=y.length(),e.quaternion.setFromUnitVectors(_,y.normalize())};return(e,n,r)=>{let a=e+(t<0?Math.PI-.095:.095),o=Math.cos(a)*_c,s=Math.sin(a)*_c;i.position.set(o,s,.001),n>0&&(i.position.lerp(r,n),i.position.z+=.075*Math.sin(Math.PI*n)),i.rotation.set(-.36*n,t*n*.51,e*.56*(1-n)),v.set(.012*t,-.065,.057).applyQuaternion(i.quaternion).add(i.position),y.copy(v).sub(m);let u=Math.max(.04,y.length());y.multiplyScalar(1/u),g.set(.32*t,-1,-.06),g.addScaledVector(y,-g.dot(y)).normalize();let f=(.297**2-.306**2+u*u)/(2*u),_=Math.sqrt(Math.max(4e-4,.297**2-f**2));h.copy(m).addScaledVector(y,f).addScaledVector(g,_),h.x=t*l(h.x*t,.141,.226),p.position.copy(h),b(d,m,h),b(c,h,v)}}function al(e,t){let n=new F(t);for(let e of[-1,1]){let t=-.329+.105*e,r=[t,.595,-.173],i=[t-.019*e,.615,.32];n.pipe(i,r,.099,2107703,18,.078),n.pipe([t-.011*e,.61,.193],[t-.002*e,.597,-.126],.095,2305597,18,.083),n.pipe([t-.013*e,.7,.17],[t,.676,-.128],.003,5265766,6),n.add(rl,2107703,...r,null,new M(.078,.077,.087)),n.pipe(r,[t,.396,-.386],.077,1910322,15,.049);for(let e=0;e<3;e++)n.pipe([t,.625-e*.012,-.239-e*.007],[t,.615-e*.012,-.243-e*.007],.039,2107702,10);n.pipe([t,.393,-.41],[t,.463,-.531],.048,1185824,14,.043)}let r=n.finish(e);return e=>{r.position.z=-.011*e.brake-.003*e.throttle}}function ol(e,t,n,r,i){let a=new j;e.add(a),a.position.set(-.329,.882,-.108),a.rotation.x=-.34;let o=nl(a,t,n),s=new j;a.add(s);let c=new j;e.add(c);let d=al(c,t),f=il(s,-1,t,0xeb531f),p=il(s,1,t,0xeb531f),m=0,h=0,g=0,_=0,v=0,y=new M,b=new M,x=a.quaternion.clone().invert(),S=(e,t,n,r)=>e.set(0,n,r).applyQuaternion(t.quaternion).add(t.position).sub(a.position).applyQuaternion(x);return(e,t,n,a)=>{let x=-(e.steerL+e.steerR)*2.27;if(m=a||!n?x:u(m,x,33,n),o.rotation.z=m,c.visible=s.visible=t.opts.hands!==!1,!s.visible)return;d(e);let C=.98*Math.tanh(m/.98);g=a||!n?C:u(g,C,24,n),a&&(_=0),_=e.shift>0?.17:Math.max(0,_-n);let w=l(e.hand*2.6),T=_>0?1:w;(h=a?T:u(h,T,T>h?23:14,n))<.001&&(h=0),w>0?v=_>0?u(v,1,30,n):1:_>0&&(v=u(v,0,28,n)),h&&(S(y,r,.143,.028),S(b,i,.171,-.115),y.lerp(b,v)),f(g,0),p(g,h,y)}}function sl(e){let t={...e.cabinLight.uniforms,interiorGrain:{value:e.normal},glowColor:{value:new N},cold:{value:new N},carFrame:{value:new _n},outside:{value:new M},poleLight:{value:new M},dusk:e.ice.dusk},n=(e=0)=>new ht({vertexColors:!0,side:2,uniforms:{...t,timber:{value:e}},vertexShader:`
        uniform mat4 trimView;
        uniform vec4 carFrame;
        varying vec3 lampCoord,part,vTint,localPoint,localNormal,look;
        vec3 local(vec3 v){
          return vec3(dot(v.xz,carFrame.zw),v.y,dot(v.xz,vec2(-carFrame.w,carFrame.z)));
        }
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          part=position;
          vTint=color;
          lampCoord=(trimView*world).xyz*.5+.5;
          localNormal=local((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
          look=local(cameraPosition-world.xyz);
          localPoint=local(world.xyz-vec3(carFrame.x,0.,carFrame.y));
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,fragmentShader:`
        varying vec3 lampCoord,part,vTint,localPoint,localNormal,look;
        uniform highp sampler2DShadow trimShade;
        uniform vec2 softness;
        uniform vec3 glowColor,cold,outside,poleLight;
        uniform float dusk,timber;
        uniform sampler2D interiorGrain;
        float litSurface(){
          if(softness.y==0.)return 1.;
          vec3 t=lampCoord;
          t.z-=softness.x*.54;
          vec2 a=vec2(.84,.46)*softness.x;
          return .5*(texture(trimShade,t+vec3(a,0.))+texture(trimShade,t-vec3(a,0.)));
        }
        float sq(float n){return n*n;}
        void main(){
          vec3 p=localPoint;
          vec3 eye=normalize(look);
          vec3 n=normalize(localNormal)*(gl_FrontFacing?1.:-1.);
          vec2 pattern=(part.xy+vec2(.61,.89)*part.z)*3.48;
          vec2 grain=texture2D(interiorGrain,pattern).rg*2.-1.;
          float edge=1.-abs(dot(n,eye));
          float grazing=edge*edge*edge;
          float sun=max(0.,dot(n,outside));
          vec3 through=p+outside*max(0.,(1.206-p.y)/max(.14,outside.y));
          float aperture=1.-smoothstep(.54,.68,abs(through.x));
          float gate=smoothstep(.18,.33,-through.z)*aperture+smoothstep(.56,.79,abs(through.x))*.47;
          float incident=litSurface();
          float daylight=mix(1.,.14+.86*incident,step(.5,softness.y));
          float direct=(.08+.84*sun)*mix(gate,.52+.48*gate,step(.5,softness.y))*daylight;
          vec3 from=poleLight-p;
          float passing=sq(max(.0,1.-length(from)/25.));
          vec3 ray=normalize(from);
          float local=mix(1.,.04+.96*incident,step(.5,-softness.y));
          float pool=(.13+.87*max(.0,dot(n,ray)))*passing*4.4*local;
          float panel=1.-smoothstep(.09,.405,length(p-vec3(-.334,.914,-.265)));
          float radio=1.-smoothstep(.064,.38,length(p-vec3(.036,.78,-.235)));
          float sky=max(.0,n.y);
          float polished=smoothstep(.051,.29,vTint.r);
          vec3 textile=vTint;
          if(timber>.5) {
             float line=sin(part.y*564.+8.*sin(part.x*27.+part.z*6.)+6.*sin(part.y*46.+part.x*7.));
             textile*=1.+.185*line+.53*grain.y;
          }
          // Colder, diffuse light from the lake on surfaces facing the windows.
          float footwell=.36+.64*smoothstep(.46,.94,p.y);
          float horizon=.46+.25*sky+.29*max(n.z,0.);
          vec3 color=textile*vec3(.84,.92,1.)*horizon*(.68-.47*dusk);
          color+=textile*(.12+direct*1.54)*(1.-dusk*.89)*vec3(1.,.94,.84);
          color+=cold*(.34+.53*direct)*(textile+.006)*(.59+.23*sky);
          color+=cold*(.019+.051*dusk)*grazing*(.54+sky);
          // Vinyl scatters the amber lamp. The polished instrument rings
          // carry a tighter moving reflection of the same light.
          float gloss=max(.0,dot(n,normalize(ray+eye)));
          float spec=sq(sq(sq(sq(gloss))));
          float silver=sq(sq(spec));
          color+=vec3(1.,.566,.29)*pool*(textile+.011)*(.31+dusk*.87);
          color+=vec3(1.,.789,.57)*pool*(.005+spec*.027+silver*polished*.31)*dusk;
          float sunLine=max(.0,dot(n,normalize(outside+eye)));
          color+=vec3(1.,.891,.76)*sq(sq(sq(sq(sunLine))))*direct*(.017+.43*polished)*(1.-dusk);
          color+=glowColor*(sq(panel)+sq(radio)*.61)*(.005+.043*sky+.014*grazing)*(.55+textile);
          float textureGain=(.52*grain.x+.44*grain.y)*(1.-.78*polished);
          color*=footwell*(1.+textureGain);
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`}),r=new N(6388116),i=new N(4740714);return{material:n,update(n,a){let o=Math.sin(n.yaw),s=Math.cos(n.yaw);t.carFrame.value.set(n.x,n.z,s,o);let c=a.lighting.sun;t.outside.value.set(c.x*s+c.z*o,Math.max(.31,c.y),-c.x*o+c.z*s).normalize();let l=a.closeLamps?.[0];if(l){let e=l.x-n.x,r=l.z-n.z;t.poleLight.value.set(e*s+r*o,l.h,-e*o+r*s)}else t.poleLight.value.set(0,120,0);t.cold.value.copy(r).lerp(i,e.ice.dusk.value),t.glowColor.value.set(tc(a.opts.tint)).multiplyScalar([.18,.04,.48,1.18,.86][a.theme])}}}var X=2567478,Z=4014665,cl=1383202,Q=461584,ll=0xb6bdc3,ul=[0,0,1];function dl(e,t,n,r,i=.127,a=.061,o=!1){if(o){let i=a*.62;e.pipe([t,n,r-.01],[t,n,r+.004],i,Q,28),e.ring([t,n,r+.005],ul,i,.005,5396055,26,5);for(let a=-3;a<=3;a++){let o=a*i*.25;e.box(t,n+o,r+.006,Math.sqrt(i*i-o*o)*1.93,.003,.005,Z,[-.12,0,0])}e.box(t,n,r+.012,.004,i*1.92,.006,Z)}else{e.box(t,n,r-.012,i,a,.036,Z,null,.007),e.box(t,n,r+.006,i-.009,a-.009,.008,Q);for(let o=-2;o<=2;o++)e.box(t,n+o*a*.154,r+.012,i-.012,.003,.009,5198680,[-.25,0,0]);for(let o of[-.31,-.13,.13,.31])e.box(t+o*i,n,r+.012,.002,a-.014,.006,X);e.box(t-.013,n,r+.018,.02,.006,.012,0xb2b1af,null,.002)}}function fl(e,t,n){let r=n.model===1;e.box(0,.748,-.457,1.458,.127,.389,cl,null,.026);for(let t of[-1,1]){e.box(t*.392,.386,-.08,.535,.021,.986,1317155),e.box(t*.398,.4,-.274,.481,.013,.523,988703);for(let n=0;n<21;n++)e.box(t*.398+(n-10)*.021,.408,-.273,.006,.006,.467,2369585)}e.box(0,.512,-.56,1.39,.307,.118,cl);for(let[t,n,r]of[[-.493,.065,.063],[-.35,.069,.068],[-.209,.047,.106]]){e.pipe([t,.69,-.47],[t,.482,-.433],.009,ll,8),e.box(t,.472,-.431,n,r,.021,3422270,[-.42,0,0],.008);for(let r=-2;r<=2;r++)e.box(t,.48+r*.01,-.415-r*.005,n-.01,.004,.004,Q,[-.42,0,0])}e.box(0,.866,-.491,1.468,.081,.312,X,null,.02);for(let[t,n]of[[.336,.792],[-.666,.124]])e.box(t,.863,-.345,n,.084,.195,X,null,.016),e.box(t,.847,-.262,n,.017,.051,Z,null,.006);e.box(-.328,.895,-.443,.535,.202,.267,cl,null,.027),e.box(-.328,.977,-.384,.52,.04,.213,X,[.037,0,0],.016),e.box(-.329,.756,-.307,.554,.134,.187,1053723,null,.024),e.box(-.329,.729,-.242,.193,.129,.122,X,null,.021),e.pipe([-.329,.791,-.281],[-.329,.865,-.136],.045,cl,22);for(let t of[-1,1]){e.pipe([-.33,.832,-.167],[-.33+t*.166,.841,-.174],.008,2698546),e.pipe([-.33+t*.14,.841,-.174],[-.33+t*.185,.844,-.164],.012,cl,12,.014),e.pipe([-.33+t*.161,.843,-.17],[-.33+t*.164,.843,-.169],.0127,0xc2c6c9,12);for(let n=-6;n<=6;n++){let r=t*.357+n*.031;e.box(r,.908,-.561,.023,.003,.059,Q,[-.07,-.08*t,0]),e.box(r,.909,-.56,.022,.002,.003,Z)}e.box(t*.564,.73,-.255,.017,.038,.024,Q),e.pipe([t*.564,.737,-.241],[t*.564,.737,-.236],.004,ll,6)}e.pipe([-.589,.996,-.304],[-.069,.996,-.304],.002,Z,5),e.box(.416,.777,-.249,.382,.128,.053,Q,null,.014),e.box(.416,.777,-.221,.368,.116,.015,X,null,.006),e.box(.416,.749,-.212,.349,.007,.008,4870228),e.box(.416,.804,-.209,.055,.02,.01,cl),e.pipe([.416,.804,-.205],[.416,.804,-.198],.009,ll,12),e.box(.416,.804,-.197,.002,.009,.002,Q),e.box(.42,.622,-.231,.429,.022,.125,X,[-.21,0,0],.007),e.box(.42,.634,-.172,.427,.026,.014,Z),r&&(t.box(.406,.788,-.207,.365,.111,.006,7881512),e.pipe([.204,.717,-.199],[.607,.717,-.199],.003,ll,5),e.pipe([.204,.847,-.199],[.607,.847,-.199],.003,ll,5)),dl(e,-.65,.837,-.249,.103,.068,r),dl(e,.656,.837,-.249,.103,.068,r);for(let t of[-.002,.119])dl(e,t,.898,-.251,.113,.064,r);e.pipe([.24,.886,-.261],[.24,.886,-.234],.034,Q,30),e.ring([.24,.886,-.233],ul,.033,.002,9147030,32);for(let t=0;t<12;t++){let n=t*T/12;e.box(.24+.027*Math.sin(n),.886+.027*Math.cos(n),-.232,.002,.004,.001,ll,[0,0,-n])}}function pl(e,t,n,r){let i=n*.719,a=r?6435871:3817803;e.box(i,.63,-.14,.065,.477,.963,X,null,.02),e.box(i,.854,-.121,.089,.049,.932,1383201,null,.015),e.box(i,.889,-.092,.069,.026,.821,3160129,null,.011),e.box(i,.881,-.115,.048,.009,.869,Q),e.box(i-n*.041,.704,-.134,.015,.181,.883,cl,null,.006),t.box(n*.667,.816,-.14,.009,.036,.871,a);for(let t of[.785,.847])e.pipe([n*.66,t,-.573],[n*.66,t,.297],.0031,0x9ba2ac,6);for(let t=0;t<21;t++)e.box(n*.676,.692,-.54+t*.041,.005,.114,.003,Z),e.box(n*.679,.53,-.54+t*.041,.004,.075,.003,Z);e.box(n*.656,.652,-.032,.066,.049,.324,Z,null,.015);for(let t of[-.15,.092])e.pipe([n*.666,.668,t],[n*.607,.73,t+.026],.018,3027769,9),e.pipe([n*.607,.728,t+.026],[n*.604,.728,t+.026],.007,9804710,6);e.box(n*.61,.734,-.006,.037,.032,.268,X,null,.014),e.box(n*.662,.742,-.285,.02,.069,.139,Q,null,.009),e.pipe([n*.651,.728,-.336],[n*.628,.754,-.245],.008,ll,9),e.pipe([n*.655,.722,-.333],[n*.646,.727,-.334],.016,7830916,10),e.pipe([n*.684,.663,-.347],[n*.65,.663,-.347],.028,4343628,16),e.pipe([n*.651,.663,-.347],[n*.638,.597,-.289],.009,r?ll:Z,8),e.pipe([n*.638,.597,-.289],[n*.603,.597,-.289],.016,3159356,14),e.pipe([n*.712,.876,.164],[n*.712,.927,.164],.006,ll,7),e.pipe([n*.712,.909,.164],[n*.712,.929,.164],.01,Q,9);let o=(e,t,r=0)=>[n*(.735-(e-.89)*.213+r),e,t];e.quad(o(.856,-.716),o(.856,-.541),o(1.33,-.181),o(1.33,-.319),cl),e.pipe(o(.896,-.545),o(1.307,-.201),.015,Q,8),e.pipe(o(.897,-.556),o(.897,.315),.014,Q,8),e.box(n*.711,.65,.776,.062,.515,.96,cl,null,.022),e.box(n*.682,.858,.753,.046,.089,.912,X,null,.008),t.box(n*.651,.818,.748,.014,.031,.899,a),e.pipe([n*.648,.787,.307],[n*.648,.787,1.192],.002,ll,6),e.box(n*.638,.698,.716,.054,.06,.352,Z,null,.014),e.box(n*.663,.715,.477,.026,.065,.139,Q,null,.012),e.pipe([n*.652,.704,.442],[n*.631,.725,.514],.007,ll,8),e.box(n*.648,1.281,.735,.06,.066,.936,X,null,.012),e.pipe([n*.554,.432,.307],[n*.554,1.276,.307],.032,cl,14),e.pipe([n*.553,1.009,.307],[n*.553,1.024,.307],.033,Q,14),e.pipe([n*.554,1.271,.313],[n*.212,1.095,.534],.036,X,12),e.pipe([n*.703,.879,-.688],[n*.605,1.321,-.279],.031,1514532,12,.023),e.pipe([n*.711,.884,-.659],[n*.612,1.329,-.252],.013,Z,9),e.pipe([n*.625,1.296,-.309],[n*.626,1.298,.374],.042,X,10),e.box(n*.684,1.076,.332,.056,.443,.124,cl,[0,0,.21*n],.015),e.box(n*.602,1.265,.066,.042,.099,.301,1712165,null,.011),e.pipe([n*.584,1.234,-.016],[n*.584,1.234,.138],.013,Z,10);for(let t of[-.016,.138])e.pipe([n*.584,1.234,t],[n*.625,1.271,t],.012,cl,9)}function ml(e){let t=2370357,n=1185825,r=0xc5361c,i=.345;e.box(i,.838,.214,.435,.511,.132,n,[.2,0,0],.045),e.box(i,.86,.153,.315,.419,.1,t,[.2,0,0],.032),e.box(i,1.143,.257,.239,.196,.144,n,[.2,0,0],.043),e.box(i,1.143,.192,.17,.143,.026,t,[.2,0,0],.011);for(let t=0;t<9;t++)e.box(i,.692+t*.032,.065+t*.0065,.239,.006,.009,X,[.2,0,0],.002);for(let t of[-1,1]){let a=i+t*.173;e.box(a,.844,.106,.09,.384,.158,n,[.2,.18*t,0],.037),e.box(a,.648,.042,.098,.107,.367,n,[0,0,0],.036),e.pipe([a,.694,-.119],[a,.697,.171],.003,Z,6),e.pipe([a,.696,-.002],[a,1.013,.066],.003,Z,6),e.box(i+t*.091,1.02,.125,.095,.042,.022,Q,[.21,0,0],.011);let o=(e,n,r)=>[i+t*e,n,r];e.quad(o(.064,1.026,.112),o(.11,1.026,.112),o(.135,.71,.042),o(.083,.71,.042),r),e.quad(o(.083,.71,.042),o(.135,.71,.042),o(.095,.641,-.052),o(.047,.641,-.052),r),e.box(i+t*.1,.878,.079,.05,.044,.009,Q,[.2,0,t*.083],.003),e.box(i+t*.1,.878,.072,.044,.022,.006,Z,[.2,0,t*.083]),e.box(i+t*.1,.878,.068,.032,.009,.003,ll,[.2,0,t*.083])}e.box(i,.644,-.05,.106,.034,.055,Q,null,.012),e.pipe([i,.635,-.046],[i,.666,-.053],.029,0xd84224,16)}function hl(e,t,n,r){let i=-.077,a=-.171;t.box(i,1.258,-.18300000000000002,.213,.068,.023,Q,null,.01),t.pipe([i,1.282,-.188],[i,1.348,-.142],.008,Q,9),t.box(i,1.316,-.144,.059,.038,.04,X,null,.007),t.box(-.105,1.221,-.17600000000000002,.019,.008,.012,2173235);let o=new F(new ht({uniforms:{behind:{value:n.rear},drops:{value:n.beads},dusk:n.ice.dusk},side:2,vertexShader:`
      varying vec2 st;
      varying float wing;
      void main(){
        st=uv;
        wing=abs(position.x)>.5?sign(position.x):0.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D behind,drops;
      uniform float dusk;
      varying vec2 st;
      varying float wing;
      void main(){
        float outer=abs(wing);
        float mid=.5-.249*wing;
        vec2 q=vec2((st.x-mid)*mix(2.05,4.17,outer),(st.y-.5)*mix(2.13,2.27,outer));
        float edge=max(abs(q.x),abs(q.y));
        vec2 uv=st-q*(1.-dot(q,q))*.014*outer;
        float sparkle=0.;
        if(outer>.5){
          vec4 bead=texture2D(drops,st*vec2(.31,.22)+vec2(.25+.3*wing,.39));
          uv-=(bead.rg-.5)*vec2(.022,.039)*bead.a;
          sparkle=bead.a*(bead.g-.4);
        }
        vec3 color=texture2D(behind,clamp(uv,.003,.997)).rgb;
        float silver=1.-.27*smoothstep(.71,1.04,edge);
        color*=silver*mix(vec3(.86,.929,.96),vec3(.74,.885,.97),outer);
        color+=vec3(.023,.029,.035)*max(0.,q.y)*(1.-.83*dusk)+sparkle*.37;
        gl_FragColor=vec4(max(color,vec3(0.)),1.);
        #include <colorspace_fragment>
      }`}));o.quad([-.176,1.231,a],[.022000000000000006,1.231,a],[.022000000000000006,1.285,a],[-.176,1.285,a],0xffffff,[[.988,.03],[.012,.03],[.012,.97],[.988,.97]]);for(let e of[-1,1]){let t=d(r,e),n=(n,r)=>[t.x-e*.008+n*Math.cos(t.angle),t.y+.001+r,t.z+.041+r*.034-n*Math.sin(t.angle)],i=e<0?.988:.49,a=e<0?.51:.012;o.quad(n(-.059,-.032),n(.059,-.032),n(.059,.032),n(-.059,.032),0xffffff,[[i,.06],[a,.06],[a,.94],[i,.94]])}o.finish(e)}function gl(e,t,n){let r=new j;e.add(r),r.position.set(.001,1.224,-.176),r.scale.setScalar(.76);let i=new F(t);i.pipe([0,0,0],[0,-.05,0],.001,3154978,5),i.ring([0,-.054,0],ul,.005,.001,9803675,12,4),i.box(0,-.084,0,.036,.054,.005,Q,null,.004),i.finish(r);let a=new F(I({map:P(128,192,e=>{e.fillStyle=`#182738`,e.fillRect(0,0,128,192),e.strokeStyle=`#ae5623`,e.lineWidth=7,e.strokeRect(0,0,128,192),e.fillStyle=`#ff6d2b`;for(let t=0;t<3;t++)e.fillRect(21+30*t,14,25,16);e.fillStyle=`#fff7d4`,e.textAlign=`center`,e.font=`italic bold 70px Arial`,e.fillText(String(n.number).padStart(2,`0`),64,109,108),e.font=`bold 19px Arial`,e.fillText(`УРАЛ`,64,145)}),color:9342347}));a.quad([-.017,-.109,.003],[.017,-.109,.003],[.017,-.059,.003],[-.017,-.059,.003]),a.finish(r);let o=0,s=0,c=0,u=0;return(e,t,n,i)=>{n&&(o=s=c=u=0);let a=Math.max(1,Math.ceil(t*120)),d=t/a;for(let t=0;t<a;t++)s+=d*(58*(l(-e.roll*9,-.59,.59)-o)-4.3*s),u+=d*(58*(l(-e.pitch*11,-.5,.5)-c)-4.5*u),o+=d*s,c+=d*u;r.rotation.set(i?c:0,o*.4,i?o:0)}}function _l(e,t,n){let r=new j;e.add(r);let i=sl(t),a=i.material(),o=new F(a),s=new F(i.material(+(n.model===1)));fl(o,s,n),ml(o);for(let e of[-1,1])pl(o,s,e,n.model===1);hl(r,o,t,n.model===1),o.box(0,1.337,.277,1.306,.065,1.105,2106412),o.box(0,1.314,-.273,1.256,.057,.058,X,[-.1,0,0],.014),o.pipe([-.617,1.283,-.289],[.617,1.283,-.289],.009,Q,8);for(let e of[-1,1])o.box(e*.352,1.309,-.083,.419,.026,.155,X,[.16,0,0],.011),o.box(e*.352,1.293,-.117,.217,.006,.072,Q),o.box(e*.333,.55,.185,.415,.144,.48,Q,null,.039),o.box(e*.35,.593,.112,.293,.084,.413,cl,null,.031);o.box(0,.536,.118,.256,.155,.668,1382688,null,.02),o.box(0,.621,.016,.189,.038,.179,2436402,null,.012);let c=new F(a);c.pipe([0,0,0],[0,.132,.032],.009,ll,10);for(let e=0;e<5;e++){let t=e*.012;c.pipe([0,t,t*.21],[0,t+.016,(t+.016)*.21],.067-.009*e,X,15,.053-.01*e)}c.pipe([0,.118,.028],[0,.148,.039],.026,Q,16,.032),c.pipe([0,.148,.039],[0,.164,.042],.032,4344142,16,.023),c.pipe([0,.164,.042],[0,.165,.043],.018,1251100,16);let l=c.finish(r);l.position.set(-.005,.644,-.016);let d=P(128,128,e=>{e.fillStyle=`#20242b`,e.fillRect(0,0,128,128),e.fillStyle=e.strokeStyle=`#fff5d3`,e.lineWidth=5,e.textAlign=`center`,e.font=`bold 28px Arial`;for(let t=0;t<3;t++){let n=30+34*t;e.fillText(1+2*t,n,40),e.fillText(t===2?`R`:2+2*t,n,109),e.fillRect(n-2,46,5,38)}e.fillRect(30,62,68,5)}),f=new ge(new an(.0161,32),new tt({map:d,color:9671050}));f.rotation.x=-Math.PI/2,f.position.set(0,.1657,.043),l.add(f);let p=new F(a);p.pipe([0,0,0],[0,.13,-.081],.011,ll,10),p.pipe([0,.088,-.055],[0,.205,-.128],.017,X,14),p.pipe([0,.189,-.119],[0,.201,-.127],.018,0xc03922,14),p.pipe([0,.205,-.128],[0,.214,-.134],.009,ll,14);let m=p.finish(r);m.position.set(-.11,.562,.132),o.finish(r),s.finish(r);let h=dc(r,i.material,n,t),g=ol(r,a,n,l,m),_=gl(r,a,n);r.traverse(e=>{e.isGroup&&(e.renderOrder=-2),e.isMesh&&!e.material.isMeshBasicMaterial&&!e.material.transparent&&e.layers.enable(3)});let v=!1,y=0,b=0;return{group:r,update(e,t,n,a){r.visible=t;let o=!v||n?.first;if(v=t,!t)return;i.update(e,n),h(e,n,a,o),_(e,a,o,n.opts.motion!==!1);let s=e.gear,c=s<0?-.22:s<3?.15:s<5?0:-.15,d=s%2==0||s<0?.22:-.22;y=o?c:u(y,c,15,a),b=o?d:u(b,d,14,a),l.rotation.set(b,0,y),m.rotation.x=e.hand*.53,g(e,n,a,o)}}}function eu(e,t){let n=[];function r(e,r,i,a,o,s,c,l,u,d){let f=oe(t,e);if(!f)return;let p=.12+.88*f/7;n.push({beam:e<=2||e>=7,side:e===0||e===9?0:Math.sign(r),x:r,y:i,z:a,ix:1/o,iy:1/s,iz:1/c,dx:l*p,dy:u*p,dz:d*p,depth:p,lean:r<0?-.28:.23})}r(0,0,.48,e.front,.94,.57,.68,0,.018,.082),r(9,.02,.465,e.rear,.94,.563,.695,0,.014,-.081);for(let t of[-1,1]){let n=Number(t>0);r(1+n,t*.708,.562,e.front,.548,.464,.765,-t*.053,-.011,.091),r(3+n,t*e.half,.552,-.177,.27,.369,.527,-t*.086,.011,.008*t),r(5+n,t*e.half,.576,.73,.27,.352,.461,-t*.079,.009,-.011*t),r(7+n,t*.729,.564,e.rear,.59,.465,.912,-t*.051,-.013,-.089)}return n}function tu(e,t){let{position:n,normal:r,wear:i}=e,a=n.array,o=r.array;if(!e.home){if(!t.length)return;e.home=a.slice(),e.normals=o.slice()}let s=e.home;a.set(s),o.set(e.normals),i&&i.array.fill(0);for(let e of t){let{x:t,y:n,z:r,ix:c,iy:l,iz:u,dx:d,dy:f,dz:p,depth:m,lean:h}=e;for(let g=0;g<s.length;g+=3){let _=(s[g+2]-r)*u;if((_>=1||_<=-1)&&(!e.beam||Math.abs(s[g+2]-r)>.74))continue;let v=(s[g]-t)*c,y=(s[g+1]-n)*l,b=1-v*v-y*y-_*_;if(e.beam){let t=Math.sign(p),n=(s[g+2]-r)*t;if(n>.74||s[g+1]>1.01)continue;let c=Math.max(0,Math.min(1,(n-.135)*1.7)),l=Math.max(0,Math.min(1,(s[g+1]-.79)*4.7)),u=1-l*l*(3-2*l),h=1-c*c*(3-2*c),_=e.side?.5+e.side*s[g]*.59:.9+.055*s[g],v=1-(s[g+1]-.45)*.39,y=_*v*h*u,x=c*(1-c),S=1/(1+(c-.35)*(c-.35)*94),C=m*x*(.041+.098*S);a[g]+=d*y,a[g+1]+=f*y+_*C*u,a[g+2]+=p*y;let w=(e.side?.59*e.side:.055)*v*h*u,T=_*h*(-.39*u-v*l*(1-l)*28.2),E=-_*v*t*10.2*u*x,D=m*1.7*t*_*u*((1-2*c)*(.041+.098*S)-18.424*(c-.35)*S*S*x),O=(o[g]*d+o[g+1]*f+o[g+2]*p)/Math.max(.4,1+w*d+T*f+E*p),k=o[g]-O*w,ee=o[g+1]-O*T,te=o[g+2]-O*E-D*o[g+1],ne=1/Math.sqrt(k*k+ee*ee+te*te);o[g]=k*ne,o[g+1]=ee*ne,o[g+2]=te*ne,i&&b>0&&(i.array[g/3]=Math.max(i.array[g/3],Math.round(255*b*m)));continue}if(b<=0)continue;let x=(y+h*(v+_)+.09)*5.4,S=1/(1+x*x),C=.74+.26*S,w=b*b*C;a[g]+=d*w,a[g+1]+=f*w,a[g+2]+=p*w;let T=-.52*5.4*b*b*x*S*S,E=-4*b*C,D=(E*v+h*T)*c,O=(E*y+T)*l,k=(E*_+h*T)*u,ee=(o[g]*d+o[g+1]*f+o[g+2]*p)/Math.max(.245,1+D*d+O*f+k*p),te=o[g]-D*ee,ne=o[g+1]-O*ee,re=o[g+2]-k*ee,ie=1/Math.sqrt(te*te+ne*ne+re*re);o[g]=te*ie,o[g+1]=ne*ie,o[g+2]=re*ie,i&&(i.array[g/3]=Math.max(i.array[g/3],Math.round(255*b*m)))}}n.needsUpdate=r.needsUpdate=!0,i&&(i.needsUpdate=!0),t.length||(e.home=e.normals=null)}var nu=class{constructor(e,t){this.size=e,this.paint=t,this.parts=[],this.bits=0}attach(e){let t=e.geometry,{position:n,normal:r}=t.attributes;if(!n||!r)return;let i={position:n,normal:r};e.material===this.paint&&(i.wear=new ir(new Uint8Array(n.count),1,!0),t.setAttribute(`wear`,i.wear)),this.parts.push(i),this.bits&&tu(i,eu(this.size,this.bits))}set(e){if(e=g(e),this.bits===e)return;this.bits=e;let t=eu(this.size,e);for(let e of this.parts)tu(e,t)}};function ru(e,t){let n={value:.12},r={value:0};t.poles??(t.poles={value:[new M(0,120,0),new M(0,120,0)]});for(let i of[`paint`,`glass`,`metal`]){let a=e[i].mat,o=a.onBeforeCompile,s=a.customProgramCacheKey(),c=i===`paint`&&!!e.printOnSteel,l=i===`paint`&&!e.workshop;a.customProgramCacheKey=()=>s+`-winter-`+i+(c?`-print`:``)+(l?`-pressed`:``),a.onBeforeCompile=function(a,s){o.call(this,a,s),l&&(a.vertexShader=`attribute float wear; varying float panelWear;
`+a.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
panelWear=wear;`),a.fragmentShader=`varying float panelWear;
`+a.fragmentShader),c&&(a.uniforms.livery=e.printOnSteel,a.vertexShader=`varying vec2 wrapUV;
`+a.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
wrapUV=uv;`),a.fragmentShader=`varying vec2 wrapUV; uniform sampler2D livery;
`+a.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          if(wrapUV.x>1.99){
            vec4 printColor=texture2D(livery,wrapUV-vec2(2.,0.));
            diffuseColor.rgb=mix(diffuseColor.rgb,printColor.rgb*vColor.rgb,printColor.a);
          }`)),Object.assign(a.uniforms,{salt:n,inGarage:r,iceGrain:{value:t.disp},poles:t.poles,winterSun:t.ice.sun,winterTint:t.ice.sunTint}),a.vertexShader=`varying vec3 localPanel;
`+a.vertexShader.replace(`#include <project_vertex>`,`
       #include <project_vertex>
       localPanel=position;
     `),a.fragmentShader=`
       uniform float salt,inGarage;
       uniform vec3 poles[2];
       uniform vec3 winterSun,winterTint;
       uniform sampler2D iceGrain;
       varying vec3 localPanel;
     `+a.fragmentShader.replace(`#include <opaque_fragment>`,`
       vec3 p=localPanel;
       vec3 wn=inverseTransformDirection(normal,viewMatrix);
       vec3 ray=normalize(cameraPosition-lampPoint);
       vec2 grainUV=p.xz+vec2(.47,-.615)*p.y;
       float grit=texture2D(iceGrain,grainUV*2.8).r;
       float dust=texture2D(iceGrain,grainUV*.67).r;
       float snow=0.;
       ${i===`glass`?`
          float y=(p.y-.866)*2.09;
          float edge=min(y,1.-y);
          float rear=step(1.022,p.z)*(1.-smoothstep(.64,.715,abs(p.x)));
          float strip=.751-.113*y-abs(p.x);
          if(rear>.5&&strip>-.01)edge=min(edge,strip*1.37);
          float thaw=1.-smoothstep(.03,.155,edge+.145*(grit-.48)+.18*(dust-.43));
          // The heated rear screen clears in bands around the copper traces.
          // Filter the wires as soon as a gap approaches one screen pixel.
          float rows=y*11.;
          float pixel=max(.03,fwidth(rows));
          float wire=abs(fract(rows)-.5);
          float mask=rear*smoothstep(.042,.09,edge)*(1.-smoothstep(.44,.95,pixel));
          float heat=(1.-smoothstep(.05,.5,wire))*mask;
          float line=(1.-smoothstep(.012,.022+pixel*.59,wire))*mask;
          snow=thaw*(.129+.28*salt)+.026*smoothstep(.55,.77,grit);
          snow+=rear*(.017+salt*.084)*(.67+dust)*(1.-heat);
          outgoingLight=mix(outgoingLight,vec3(.24,.115,.067),line*.43);
          outgoingLight+=vec3(.02,.036,.058)*smoothstep(.28,.88,dust)*(1.-heat)*rear;
          outgoingLight+=vec3(.005,.009,.016)*max(y,0.);
       `:`
          float arch=min(abs(p.z+1.128),abs(p.z-1.296));
          float kick=(1.-smoothstep(.25,.756,arch))*smoothstep(.724,.823,abs(p.x));
          float rim=smoothstep(.49,.69,abs(p.x))*(1.-smoothstep(.68,.74,abs(p.x)));
          float gutter=smoothstep(1.26,1.33,p.y)*rim;
          float top=smoothstep(.762,.868,p.y)*max(.0,wn.y);
          float grime=1.-smoothstep(.145,.54+.24*kick,p.y);
          float patches=smoothstep(.508,.733,grit*.68+dust*.32);
          float frosting=patches*(.094*top+.71*gutter+.77*grime);
          float lip=1.-smoothstep(.01,.088,abs(length(vec2(arch,p.y-.3))-.365));
          float wheelSnow=lip*kick*(.064+.74*patches);
          // Frozen spray streaks rearwards from the front wheel arches.
          float behind=max(.0,p.z+.846);
          float fan=smoothstep(.0,.32,behind)*(1.-smoothstep(.8,1.9,behind));
          float wake=fan*smoothstep(.736,.812,abs(p.x))*(1.-smoothstep(.23,.48+.117*behind,p.y));
          float spray=texture2D(iceGrain,vec2(p.z*1.7,(p.y-.159*p.z)*8.)).r;
          snow=(grime*(.029+.151*grit)+frosting+gutter*.119+wheelSnow)*(.36+.88*salt);
          snow+=wake*salt*smoothstep(.44,.74,spray)*.33;
          outgoingLight=mix(outgoingLight,outgoingLight*(.925+grit*.14),.43);
       `}
       vec3 frost=mix(vec3(.72,.79,.89),vec3(.09,.128,.21),dusk);
       vec3 reflected=reflect(-ray,wn);
       float horizon=1.-smoothstep(.0,.122,abs(reflected.y-.066));
       float silhouette=pow(max(.0,dot(reflected,winterSun)),32.);
       float skyline=smoothstep(-.11,.0,reflected.y)*(1.-smoothstep(.076,.19,reflected.y));
       float fresnel=1.-clamp(dot(ray,wn),0.,1.);
       float rimLight=fresnel*fresnel;
       float daylight=1.-dusk*.81;
       // The frozen lake is the second source of indirect light. The
       // narrow strip between it and the spruce line moves with the eye.
       float fill=1.-.78*smoothstep(.71,1.,dusk);
       float heading=reflected.x*.806+reflected.z*.592;
       float bankSky=reflected.y+.056*heading*reflected.x;
       float lightGap=.36+.64*heading*heading;
       ${i===`metal`?`
          // The horizontal band of dark spruce and bright ice moves through
          // every folded edge. Thin silver strips stay dark on the underside.
          float brightLip=smoothstep(.012,.05,abs(reflected.y-.045));
          float sunEdge=pow(max(.0,dot(reflected,winterSun)),225.);
          float whiteIce=exp(-abs(reflected.y+.094)*12.);
          vec3 silver=outgoingLight*(.63+.33*max(0.,wn.y))*(1.-.75*skyline);
          silver+=daylight*(vec3(.209,.248,.302)*(whiteIce+.44*brightLip*rimLight)
             +winterTint*(.28*silhouette+sunEdge));
          outgoingLight=silver*(.32+.68*vColor.rgb);
          snow*=.36;
        `:i===`glass`?`
          float rim=1.-smoothstep(.002,.102,min(y,1.-y));
          outgoingLight*=.43+.29*rimLight;
          // A sloped gradient under the upper seal, with the reflected
          // pale horizon streak broken up at the pillars.
          float pane=bankSky+.148*(y-.44)+.025*p.z;
          float veil=smoothstep(.026,.115,pane)*(1.-smoothstep(.23,.56,pane));
          float streak=1.-smoothstep(.006,.042,abs(pane-.114));
          outgoingLight+=fill*lightGap*vec3(.142,.201,.269)*(.61*veil+.24*streak)*(.53+rimLight);
          outgoingLight+=daylight*vec3(.106,.154,.22)*(.54*rimLight+.19*max(0.,reflected.y));
          outgoingLight*=1.-.31*rim;
          outgoingLight+=daylight*winterTint*silhouette*.17;
          // The lock-side reflection brightens towards the edge. Preserve
          // visibility through both panes into the seats at normal angles.
          float sliver=1.-smoothstep(.0,.065,abs(reflected.y-.21));
          outgoingLight+=daylight*sliver*vec3(.024,.035,.049);
          diffuseColor.a=clamp(diffuseColor.a+.24*rimLight+.13*rim-.14*inGarage,0.,1.);
        `:`
          // Curved lacquer over a deeper base coat. Reflected sky reads as
          // one long, interrupted highlight along the swage above each door.
          float upward=smoothstep(-.075,.115,reflected.y);
          float flank=smoothstep(.59,.777,abs(p.x));
          float archShade=flank*(1.-smoothstep(.015,.086,abs(length(vec2(arch,p.y-.296))-.334)));
          float shoulder=smoothstep(.62,.77,p.y)*(1.-smoothstep(.81,.882,p.y));
          float bodyAO=.3*archShade+.23*(1.-smoothstep(.21,.44,p.y))+.32*flank*shoulder*max(0.,-wn.y);
          vec3 pearl=vec3(.11,.146,.204)*(.26+rimLight)*(.49+.51*upward);
          // Indirect bounce from the ice keeps coloured lacquer saturated in
          // blue hour shadows, with the sky highlights confined to the clearcoat.
          vec3 pigment=diffuseColor.rgb;
          float chroma=max(max(pigment.r,pigment.g),pigment.b)-min(min(pigment.r,pigment.g),pigment.b);
          vec3 bounce=pigment*(.17+.22*dusk)*(.79+.21*flank)*fill;
          vec3 untinted=outgoingLight;
          // Preserve the saturation of the pigmented layer beneath white
          // specular reflections. Dark pigments keep a small sky return.
          vec3 coat=min(untinted,pigment*(.74+.32*upward)+.026+.148*rimLight);
          outgoingLight=mix(untinted,coat,.874)*vec3(1.,.968,.966)+bounce;
          outgoingLight*=(1.-bodyAO)*(.847+.153*upward);
          outgoingLight+=daylight*(pearl*(.14+rimLight*.43)+winterTint*(.24*silhouette+.026*horizon));
          outgoingLight*=1.-skyline*(.12+.31*rimLight);
          snow*=.24+.45*smoothstep(.127,.56,salt);
        `}
       outgoingLight=mix(outgoingLight,frost*(.7+.43*grit),clamp(snow,0.,.69));
       // Pool of light and two highlights from each passing floodlight.
       if(dusk>.05){
        for(int j=0;j<2;j++){
           vec3 lamp=poles[j]-lampPoint;
           float reach=max(.0,1.-length(lamp)/32.);
           vec3 l=normalize(lamp);
           float gloss=clamp(dot(wn,normalize(ray+l)),0.,1.);
           float point=pow(gloss,265.)+.24*pow(gloss,31.);
           float normalLight=max(.0,dot(wn,l));
           float spot=reach*reach*dusk;
           vec3 warm=vec3(1.,.78,.54);
           outgoingLight+=spot*warm*((.014+diffuseColor.rgb*.31)*normalLight+point*(1.-snow)*.79);
        }
       }
       ${i===`glass`?`
          // Keep the sky visible on the pane even as a floodlight crosses it.
          outgoingLight=outgoingLight/(1.+outgoingLight*(5.7-2.91*rimLight));`:i===`paint`?`
          vec3 excess=max(outgoingLight-pigment-.014-.061*rimLight,vec3(0.));
          outgoingLight-=excess*excess/(excess+.027+.095*rimLight);
          outgoingLight*=1.-.245*chroma*(1.-clamp(pigment*2.5,.0,1.));
          // Long breaks in the tree line leave strips of bright ice and
          // skylight in the clear coat. Use the reflected direction, so
          // they slide around a wheel arch and bend over the rolled seams.
          float strip=bankSky+.045*p.x+.018*p.z;
          float arc=.67*(p.y-.628)+.032*p.z*p.z;
          float iceBand=1.-smoothstep(.0,.18,abs(strip+arc+.137));
          float skyBand=smoothstep(.072,.152,strip)*(1.-smoothstep(.184,.47,strip));
          float gleam=fill*(.57+.43*lightGap)*(.23+.92*rimLight+.13*inGarage);
          float wet=(1.-.89*snow)*(.37+.63*smoothstep(.2,.59,p.y));
          float crown=smoothstep(.48,.93,wn.y);
          float topGlare=1.-smoothstep(.007,.104,abs(strip-.218+.144*p.x));
          // The rolled lip above the swage catches a fine strip of sky.
          // The broader lobe follows the crown of each stamped panel.
          float edgeY=p.y-.72+.008*p.z*p.z-.025*heading;
          float ridge=(1.-smoothstep(.002,.022+fwidth(p.y),abs(edgeY)))*flank;
          float cove=flank*(1.-smoothstep(.0,.069,abs(edgeY+.035)));
          float contour=1.-smoothstep(.005,.04,abs(strip-.141));
          outgoingLight*=1.-(.121+.17*rimLight)*skyline-.18*cove;
          vec3 clear=vec3(.101,.144,.203)*iceBand+vec3(.173,.207,.27)*skyBand;
          clear+=vec3(.246,.288,.352)*crown*topGlare;
          float canopy=smoothstep(1.29,1.36,p.y);
          float roofLight=1.-smoothstep(.001,.088,abs(bankSky-.141+.162*p.x+.062*p.z));
          clear+=vec3(.405,.467,.554)*canopy*roofLight*crown;
          clear+=vec3(.212,.234,.253)*(.68*contour+.43*ridge*(1.+heading*.46));
          outgoingLight+=wet*gleam*clear;
          outgoingLight+=winterTint*fill*wet*(silhouette*silhouette*.49+.081*ridge*lightGap);`:``}
       ${l?`
          // Only compressed paint gets bare-metal flecks. Keep the marks
          // anchored in the panel and fade subpixel scratches with distance.
          if(panelWear>.036){
            float k=smoothstep(.036,.83,panelWear);
            float line=(p.y+.093*p.z-.051*p.x+.008*grit)*57.;
            float chip=smoothstep(.54,.77,.49*grit+.51*dust);
            float rub=(1.-smoothstep(.015,.135,abs(fract(line)-.5)))*smoothstep(.41,.66,grit);
            vec3 primer=mix(vec3(.052,.039,.035),vec3(.37,.41,.45),chip)*(.22+.78*daylight);
            outgoingLight*=1.-.26*k;
            outgoingLight=mix(outgoingLight,primer,min(.9,k*(.42*chip+.68*rub)));
          }`:``}
       #include <opaque_fragment>
     `)}}return(e,t,i)=>{if(r.value=+!!i,i){n.value=.08;return}let a=.111+l(e.off*.76+e.spin*.43+Math.abs(e.beta)*.46)*l(e.speed/9)*.572;n.value=u(n.value,a,a>n.value?1.12:.067,t)}}function iu(e){e.customProgramCacheKey=()=>`baltym-lenses`,e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 lensUV;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
lensUV=uv;`),e.fragmentShader=`varying vec2 lensUV;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec2 p=lensUV-.5;
    float hotspot=exp(-17.*dot(p,p));
    vec2 grid=lensUV*vec2(9.,6.);
    vec2 aa=clamp(1.-fwidth(grid),0.,1.);
    vec2 rib=cos(grid*6.283)*aa;
    float edge=smoothstep(.39,.516,max(abs(p.x),abs(p.y)));
    float filaments=.76+.15*rib.x+.09*rib.y-.28*edge+.71*hotspot;
    outgoingLight=outgoingLight*filaments+hotspot*vec3(.17,.048,.009);
    #include <opaque_fragment>
   `)}}function au(e,t,n,r=!1){e.customProgramCacheKey=()=>(t?`baltym-twins`:`baltym-rect`)+(r?`-socket`:``),e.onBeforeCompile=e=>{e.uniforms.dusk=n.dusk,r&&(e.uniforms.lightsOn=n.lightsOn),e.vertexShader=`varying vec2 lightUV;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
lightUV=uv;`),e.fragmentShader=(r?`uniform int lightsOn;
`:``)+`varying vec2 lightUV;uniform float dusk;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
     vec2 p=lightUV-.5;
     float marker=1.-smoothstep(.32,.6,diffuseColor.g);
     float twin=${t?`1.`:`0.`};
     float roundLens=max(twin,step(.96,diffuseColor.r)*step(.35,diffuseColor.g)*(1.-step(.16,diffuseColor.b)));
     vec2 q=p*vec2(mix(1.57,1.,roundLens),1.);
     float rim=mix(max(abs(p.x),abs(p.y)),length(p),roundLens*(1.-marker));
     float bulb=exp(-52.*dot(q,q));
     vec2 grid=lightUV*mix(vec2(mix(19.,12.,roundLens),5.),vec2(8.,13.),marker);
     vec2 aa=clamp(1.-fwidth(grid),0.,1.);
     vec2 rib=cos(grid*6.283185)*aa;
     float r=length(q+vec2(.008*rib.x,.012*rib.y));
     float reflector=smoothstep(.05,.207,r)*(1.-smoothstep(.29,.367,r));
     float lip=1.-smoothstep(.009,.038+fwidth(r),abs(r-.367));
     float plate=.12+.34*reflector+.071*rib.x+.047*rib.y+.16*step(.02,-p.y);
     // The square lamps have silvered outer wings beyond the central
     // reflector. Their horizontal flutes stay legible next to the bulb.
     float wing=(1.-roundLens)*smoothstep(.125,.42,abs(p.x));
     plate+=wing*(.26+.29*dusk+.13*rib.y+.1*rib.x);
     plate+=.37*(1.-smoothstep(.009,.043,abs(p.y+.194)))*smoothstep(.02,.4,abs(q.x));
     float beam=.21+.32*dusk+1.86*bulb;
     float seam=1.-smoothstep(.437,.518,rim);
     vec3 neutral=vec3(.72,.805,.87);
     vec3 lamp=mix(neutral,diffuseColor.rgb,.12+.23*dusk)*plate;
     lamp+=diffuseColor.rgb*beam*(.23+.67*reflector)+vec3(.58,.67,.71)*lip*.74;
     lamp=lamp*(.29+.71*seam)+vec3(1.35,1.26,1.13)*bulb;
     vec3 blinker=diffuseColor.rgb*(.71+.27*rib.x+.12*rib.y+.43*bulb)*(.26+.74*seam);
     ${r?`if(lightsOn==0){
       lamp=neutral*(.063+.46*plate)*(.3+.7*seam)+vec3(.105,.127,.14)*lip;
       blinker*=.55;
     }`:``}
     float glint=1.-smoothstep(.01,.036+fwidth(p.y),abs(p.y-.315+.11*p.x));
     outgoingLight=mix(lamp,blinker,marker)+vec3(.145,.19,.24)*(glint+.53*smoothstep(.28,.48,p.y))*seam;
     #include <opaque_fragment>
  `)}}function ou(e){e.traverse(e=>{e.layers.isEnabled(0)&&e.layers.enable(1)})}var su=new ct,cu=new lr,lu=new M;function uu(e,t,n){let r=new Map;for(let i=0;i<t.length;i+=3){let a=t[i],o=Math.floor(e.getX(a)/n),s=Math.floor(e.getZ(a)/n),c=o*65536+s,l=r.get(c);l||(l={box:new tn,faces:[],mask:0},r.set(c,l));for(let n=i;n<i+3;n++)l.faces.push(t[n]),l.box.expandByPoint(lu.fromBufferAttribute(e,t[n]))}let i=Array.from(r.values());for(let e of i)e.box.min.y=Math.min(-.12,e.box.min.y),e.box.max.y+=.13,e.faces=new t.constructor(e.faces);return i}function du(e,t=25,n=null){if(!e||e.geometry.index.count<2400)return;let r=e.geometry,i=r.index.array,a=uu(r.attributes.position,i,t),o=n?.length?new i.constructor(n):null,s=o?uu(r.attributes.position,o,t):a,c=o?.length??i.length,l=e.layers.isEnabled(2),u=[0,i.length,i.length+c,i.length+2*c],d=[-1,-1,-1,-1],f=new i.constructor(u[3]+(l?i.length:0)),p=new ir(f,1).setUsage(cr);r.setIndex(p),e.onBeforeRender=(t,n,i)=>{let o=i.layers.isEnabled(2)&&l?3:i.userData.opticalView||0,c=o===1||o===2?s:a,m=1<<o;su.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),cu.setFromProjectionMatrix(su);let h=d[o]<0;for(let e of c)cu.intersectsBox(e.box)!==!!(e.mask&m)&&(e.mask^=m,h=!0);let g=u[o];if(h){let e=g;for(let t of c)t.mask&m&&(f.set(t.faces,e),e+=t.faces.length);d[o]=e-g,e>g&&(p.addUpdateRange(g,e-g),p.needsUpdate=!0)}r.setDrawRange(g,d[o])}}function fu(e,t,n,r,i){let a=Math.sin(n.yaw),o=-Math.cos(n.yaw);e.carLight.value[t].set(n.x-i*a,n.z-i*o,a,o),e.beam.value[t].set(+(r.lights===1),r.lights===2?1.38:1,l(Math.max(n.brake,n.hand)),+(n.gear<0)),e.lightsOn.value=t+1}function pu(e){let t=e.lightsOn.value;for(let n=0;n<t;n++){let r=e.carLight.value[n],i=e.blocker.value[n];i.set(0,40,0,0);for(let a=0;a<t;a++){if(n===a)continue;let t=e.carLight.value[a],o=t.x-r.x,s=t.y-r.y,c=o*r.z+s*r.w-1.73-.28*(r.z*t.z+r.w*t.w),l=s*r.z-o*r.w;if(c<=.34||c>=i.y||c>20)continue;let u=Math.abs(r.z*t.z+r.w*t.w),d=Math.abs(r.z*t.w-r.w*t.z),f=.83*u+2.06*d;Math.abs(l)>f+1.36+.27*c||i.set(l,c,f,.83*d+2.06*u)}}}var mu=`
uniform vec4 carLight[4], beam[4],blocker[4];
uniform int lightsOn;
uniform float dusk;
vec3 lightSpill(vec3 p, vec3 n, float ground) {
  vec3 power=vec3(0.);
  for(int i=0;i<4;i++){
    if(i>=lightsOn)break;
    vec4 lamp=carLight[i];
    vec2 d=p.xz-lamp.xy;
    if(dot(d,d)>1156.)continue;
    vec4 bulb=beam[i];
    float s=dot(d,lamp.zw);
    float across=dot(d,vec2(-lamp.w,lamp.z));
    float x=abs(across);
    float z=s-1.73;
    if(z>0.){
      float reach=19.+15.*dusk+9.*(bulb.y-1.);
      float spread=.273+z*.158;
      float delta=abs(x-.552-.026*z);
      float lobe=1./(1.+1.62*delta*delta/(spread*spread));
      float fill=1.-smoothstep(.38,1.27+.38*z,x);
      float cutoff=1.-smoothstep(.61+.012*z,1.06+.028*z,p.y);
      float core=(.74*lobe+.26*fill)*smoothstep(.0,1.24,z);
      float flood=core*(1.-smoothstep(3.2,reach,z))/(1.+(.011-.0076*dusk)*z*z);
      float near=.18*fill*smoothstep(0.,.48,z)*(1.-smoothstep(.2,4.,z));
      vec4 car=blocker[i];
      if(z>car.y){
        float ratio=car.y/z;
        float blur=.14+.64*(1.-ratio);
        float projected=abs(across*ratio-car.x);
        float occ=1.-smoothstep(car.z-blur,car.z+blur,projected);
        cutoff*=1.-.91*occ*smoothstep(0.,.38+car.w*.6,z-car.y);
      }
      float facing=mix(.24+.89*max(0.,-dot(n.xz,lamp.zw)),1.,ground);
      vec3 tint=mix(vec3(1.,.792,.558),vec3(.515,.82,1.),bulb.x);
      power+=tint*bulb.y*(.21+.54*dusk)*cutoff*facing*(flood+near);
    } else if(s< -1.78 && s> -9. && x<4.){
      float back=-s-2.32;
      float stripe=abs(x-.605);
      float width=.41+max(0.,back)*.25;
      float tail=1.-smoothstep(.02,width*1.6,stripe);
      tail*=smoothstep(-.25,.25,back)*(1.-smoothstep(.0,1.81+1.55*bulb.z,back));
      float glow=.15*tail+(.32+.39*bulb.z)*tail*tail;
      vec3 tint=vec3(1.,.032,.008)*(.047+.118*dusk+bulb.z*.48)+vec3(.74,.73,.57)*bulb.w;
      power+=tint*glow*(1.-smoothstep(.28,1.36,p.y));
    }
  }
  return power;
}`;function hu(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.customProgramCacheKey=()=>r+`-lamps`,e.onBeforeCompile=function(e,r){n.call(this,e,r);for(let n of[`carLight`,`beam`,`blocker`,`lightsOn`,`dusk`])e.uniforms[n]=t[n];e.vertexShader=`varying vec3 lampPoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        vec4 samplePoint=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          samplePoint=instanceMatrix*samplePoint;
        #endif
        lampPoint=(modelMatrix*samplePoint).xyz;`),e.fragmentShader=`varying vec3 lampPoint;
`+mu+`
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 wlNormal=inverseTransformDirection(normal,viewMatrix);
      outgoingLight+=(diffuseColor.rgb*.78+.035)*lightSpill(lampPoint,wlNormal,0.);
      #include <opaque_fragment>`)},e}function gu(e,t,n){let r=new rn,{lamp:a,tailLamp:o}=i(t.model),s=[],c=[],l=[];for(let e=0;e<3;e++){let[t,n,r]=e===2?o:a;for(let i of[-1,1]){let a=s.length/3;for(let[a,o]of[[-1,0],[1,0],[1,1],[-1,1]])s.push(t*i,n,r+(e===2?.039:-.053)),c.push(a,o,e);l.push(a,a+1,a+2,a,a+2,a+3)}}r.setAttribute(`position`,new ur(s,3)),r.setAttribute(`corner`,new ur(c,3)),r.setIndex(l);let u=new ht({uniforms:{dusk:n.dusk,color:{value:new N([0xffe9c7,0xb8e6ff,0xffd38f][t.lights])},power:{value:t.lights===2?1.24:1},brake:{value:0},cones:{value:1}},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec3 corner;
      varying vec4 state;
      varying float glowKind;
      uniform float cones;
      void main(){
        glowKind=corner.z;
        vec3 root=(modelMatrix*vec4(position,1.)).xyz;
        vec3 ray=normalize(mat3(modelMatrix)*vec3(position.x*.056,-.061,-1.));
        vec3 view=normalize(cameraPosition-root);
        vec4 mv;
        if(glowKind<.5) {
          float t=corner.y;
          vec3 across=cross(ray,view);
          float facing=length(across);
          vec3 p=root+ray*(t*13.)+across/max(.001,facing)*corner.x*(.138+t*1.76);
          state=vec4(corner.x,t,p.y,facing*cones);
          mv=viewMatrix*vec4(p,1.);
        }else{
          bool back=glowKind>1.5;
          vec2 xy=vec2(corner.x,corner.y*2.-1.);
          float face=dot(view,ray)*(back?-1.:1.);
          float direct=smoothstep(.015,.76,face);
          state=vec4(xy,direct,face);
          mv=viewMatrix*vec4(root,1.);
          mv.xy+=xy*(back ? vec2(.499,.315) : vec2(.893,.496));
          mv.z+=.023;
        }
        gl_Position=projectionMatrix*mv;
        if(state.w<=.001)gl_Position=vec4(-2.,0.,0.,1.);
      }`,fragmentShader:`
      varying vec4 state;
      varying float glowKind;
      uniform float dusk,brake,power;
      uniform vec3 color;
      void main(){
        float a;
        vec3 hue=color;
        if(glowKind<.5){
          float core=max(0.,1.-abs(state.x));
          float fall=1.-state.y;
          float feather=core*core*fall*fall*fall;
          a=feather*smoothstep(.0,.22,state.z)*smoothstep(.05,.48,state.w);
          a*=(.092+.29*dusk)*power;
        }else{
          bool back=glowKind>1.5;
          vec2 d=state.xy*vec2(1.56,1.);
          float r2=dot(d,d);
          float haze=(.57/(1.+19.*r2)+.43/(1.+160.*r2))*(1.-smoothstep(.3,1.,r2));
          float streak=(1.-smoothstep(.09,.992,abs(state.x)))/(1.+1490.*d.y*d.y);
          a=state.z*(haze+.195*streak);
          if(back){
            hue=vec3(1.,.031,.008);
            a*=.148+.18*dusk+.713*brake;
          }else a*=power*(.128+.574*dusk);
        }
        gl_FragColor=vec4(hue,a);
        #include <colorspace_fragment>
      }`}),d=new ge(r,u);return d.frustumCulled=!1,d.renderOrder=5,e.add(d),d}function _u(e,t,n,r,i){let a=hu(e.mat.clone(),i);a.color.set(0xffffff);let o=e.mat.color,s=new F(a);for(let[i,a]of[t,e,n,r].entries()){let t=s.p.length/3;s.p.push(...a.p),s.n.push(...a.n);for(let e of a.idx)s.idx.push(t+e);for(let t=0;t<a.col.length;t+=3){let n=a.col;a===e?s.col.push(n[t]*o.r,n[t+1]*o.g,n[t+2]*o.b):s.col.push(n[t],n[t+1],n[t+2]),s.uv.push(0,i)}}let c=a.onBeforeCompile,l=a.customProgramCacheKey();return a.customProgramCacheKey=()=>l+`-crowd`,a.onBeforeCompile=function(e,t){c.call(this,e,t),e.uniforms.stopTint={value:r.mat.color};let n=`varying float carPart;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
carPart=uv.y;`),e.fragmentShader=n+`uniform vec3 stopTint;
`+e.fragmentShader.replace(`#include <specularmap_fragment>`,`#include <specularmap_fragment>
if(carPart<.5)specularStrength*=.13;`).replace(`#include <opaque_fragment>`,`
        if(carPart>1.5) outgoingLight=diffuseColor.rgb*(carPart>2.5?stopTint:vec3(1.));
        #include <opaque_fragment>
      `)},s}function ed(e,t,n=null,r=!1){let{size:i,classic:o,wagon:s,cfg:c}=t,l=t.low||r,u=new F(t.paint.mat),d=new F(t.trim.mat),f=new F(t.decals.mat),p=new F(t.emissive.mat),h=new F(t.brakes.mat),g=i.front,_=i.rear,v=A.z,y=v+A.run,b=i.roof,x=i.rearFoot,S=[[g,.772],[v,.886],[1.41,.886],[_-(s?.129:.013),s?.828:.798]],C=.246,w=(e,t)=>[[-.396,C],[-.316,t-.125],[-.208,t-.031],[0,t],[.213,t-.034],[.317,t-.125],[.396,C]].map(([t,n])=>[t+e,n]),T=[[g+.084,C],...w(m[0],.644),...w(m[1],.613),[_-.049,C]],E=(e,t)=>[[t,e[1],e[0]],[-t,e[1],e[0]]];R(u,[[y-.032,1.319],[y+.085,1.38],[.44,1.398],[b-.092,1.377],[b+.02,1.324]].map(e=>E(e,.666)));for(let e of[-1,1]){let t=S.map(([t,n])=>[e*.76,n,t]),n=S.map(([t])=>[e*.808,.736-.035*Math.max(0,-t-.68)-.061*Math.max(0,t-1.49),t]),r=T.map(([t,n])=>[e*.793,n,t]),i=T.map(([t])=>[e*.808,.743-.035*Math.max(0,-t-.68)-.061*Math.max(0,t-1.49),t]),o=e=>R(u,e),p=[[t,n],[r,i]];for(let t of p)o(t),l&&c.vinyl!==2&&R(f,t,{uv:([,t,n])=>pi(e,n,t)});u.quad(n[0],i[0],r[0],[e*.79,C,g+.055],z),u.quad(n[n.length-1],i[i.length-1],r[r.length-1],[e*.777,.357,_],z);let h=(t,n)=>[e*(.76-.23*(n-.89)),n,t];if(u.quad(h(v,.866),h(x,.866),h(b,1.332),h(y-.035,1.332),z),l){let t=(t,n,r,i)=>{let a=(t,n)=>[e*(.773-.23*(n-.89)),n,t];d.quad(a(t,.9),a(n,.9),a(r,1.279),a(i,1.279),1911352)};t(-.543,.292,.29,-.219),t(.382,1.222,s?1.056:.97,.382),s&&t(1.285,x-.133,b-.148,1.134)}d.box(e*.849,.969,-.492,.146,.085,.063,V);for(let t=0;t<2;t++){let n=e*a[t],r=m[t];d.pipe([n-e*.099,.296,r],[n+e*.103,.296,r],.296,V,12),l&&(d.pipe([n+e*.102,.296,r],[n+e*.108,.296,r],.168,[0xbdbfc0,4540236,9921331,H,0x999ba0][c.wheels],10),d.pipe([n+e*.108,.296,r],[n+e*.111,.296,r],.073,5527389,6))}}d.box(0,.32,.071,1.184,.208,3.278,B),R(u,S.slice(0,2).map(e=>E(e,.76))),s||R(u,S.slice(-2).map(e=>E(e,.76)));let D=(e,t,n,r,i,a)=>d.quad([-n,t,e],[n,t,e],[a,i,r],[-a,i,r],2109249);D(v,.879,.759,y-.031,1.332,.666),D(x,.843,.748,b+.018,1.334,.666);for(let e of[!0,!1]){let t=e?g:_,n=e?-1:1,r=e?S[0]:S[S.length-1];if(R(u,[[t-n*.055,.26],[t,.419],r].map(e=>E(e,.776))),d.box(0,.378,e?i.nose+.045:i.tail-.045,1.641,.112,.094,o?H:7107710),!l)continue;let a=(e,t,n,r,i,a,o,s)=>e.quad([t-i,n-a,r],[t+i,n-a,r],[t+i,n+a,r],[t-i,n+a,r],o,s);if(e){d.box(0,.623,t-.021,1.462,.213,.032,B),a(f,0,.33,i.nose-.01,-.264,.058,z,fi(0,768,560,122));for(let e of[-1,1])a(p,e*i.lamp[0],.63,t-.049,o?.078:.148,.078,c.lights===1?0xd2eeff:0xffde98),o&&a(p,e*.45,.63,t-.049,.075,.075,0xe8ce98),c.lights===2&&a(p,.27*e,.48,i.nose-.047,.076,.077,0xffcb67)}else{for(let e of[-1,1])a(h,e*(s?.65:.515),.625,t+.034,s?.089:.185,s?.123:.085,z);a(f,0,.611,t+.026,.265,.059,z,fi(0,768,560,122))}}c.wing!==1&&d.box(0,(s?1.346:.824)+(c.wing===2?.225:.032),s?b:_-.046,1.5,.058,.168,V);let O;if(l)O=n?[_u(u,d,p,h,n).finish(e),f.finish(e)]:[u,d,f,p,h].map(t=>t.finish(e));else{let t=u.p.length/3;u.p.push(...d.p),u.n.push(...d.n),u.col.push(...d.col),u.uv.push(...d.uv);for(let e of d.idx)u.idx.push(e+t);O=[u.finish(e)]}for(let[e,t]of O.entries())(n?e===0:!r||e<2)?t.layers.set(2):t.layers.disableAll(),r&&t.layers.enable(1);return e=>{for(let t of O)e?t.layers.enable(0):t.layers.disable(0)}}function td(e){let t=P(1536,256,(t,n,r)=>{let i=e=>`rgb(`+e+`,`+e+`,`+e+`)`;t.fillStyle=i(108),t.fillRect(0,0,n,r),t.save(),t.beginPath(),t.rect(0,0,n,128),t.clip();for(let e=-1;e<=48;e++)for(let n of[-1,1]){t.save(),t.translate(32*e,64),t.scale(1,n),n<0&&t.translate(11,0),t.beginPath(),t.moveTo(0,2),t.lineTo(25,2),t.lineTo(43,32),t.lineTo(17,32),t.closePath(),t.moveTo(19,36),t.lineTo(45,36),t.lineTo(47,57),t.lineTo(27,63),t.closePath(),t.fillStyle=i(153),t.fill(),t.strokeStyle=i(68),t.lineWidth=2,t.stroke(),t.strokeStyle=i(208),t.lineWidth=1.45,t.beginPath(),t.moveTo(2,4),t.lineTo(18,30),t.moveTo(21,37),t.lineTo(28,60),t.stroke(),t.strokeStyle=i(83),t.lineWidth=1.22;for(let e of[8,16,23,41,49]){let n=4+e*.48;t.beginPath(),t.moveTo(n,e),t.lineTo(n+7,e-2),t.lineTo(n+14,e+.5),t.lineTo(n+20,e-2),t.stroke()}if(e%2==0){let n=e%4==0?27:31,r=e%4==0?24:44;t.beginPath(),t.arc(n,r,3.1,0,Math.PI*2),t.fillStyle=i(65),t.fill(),t.beginPath(),t.arc(n,r,1.92,0,Math.PI*2),t.fillStyle=i(255),t.fill()}t.restore()}t.restore(),t.fillStyle=i(135),t.fillRect(0,128,n,128);for(let e of[143,151,219,221,239])t.fillStyle=i(93),t.fillRect(0,e,n,2),t.fillStyle=i(178),t.fillRect(0,e-1,n,1);for(let r=0;r<2;r++){let a=n*(.25+.5*r);t.textAlign=`center`,t.textBaseline=`middle`,t.font=`italic 39px "Russo One",Arial,sans-serif`,t.fillStyle=i(49),t.fillText(`БАЛТЫМ`,a+1,186),t.fillStyle=i(194),t.fillText(`БАЛТЫМ`,a,184),t.font=`bold 21px Arial,sans-serif`,t.fillStyle=i(184),t.fillText(e?`185/70 R13`:`195/55 R15`,a+222,186),t.fillText(`ICE  •  M + S`,a-224,186);for(let e=-5;e<=5;e++)t.fillRect(a-385+e*8,172,4,26)}},{srgb:!1,repeat:!0});return t.userData.shared=!0,t}function nd(e,t){let n=t?`steelTyre`:`sportTyre`,r=e[n]??(e[n]=td(t)),i=new fr({side:2,vertexColors:!0,shininess:28,specular:2698545});return i.customProgramCacheKey=()=>`tyre-surface-v1`,i.onBeforeCompile=e=>{e.uniforms.tireMap={value:r},e.vertexShader=`varying vec3 wheelLocal;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
wheelLocal=position;`),e.fragmentShader=`varying vec3 wheelLocal;uniform sampler2D tireMap;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
     #include <color_fragment>
     float r=length(wheelLocal.yz);
     if(r>.208){
       float angle=atan(wheelLocal.z,wheelLocal.y)*.159154943;
       float band=clamp(.75-wheelLocal.x*2.27,.507,.993);
       float side=clamp((r-.196)*5.,.016,.49);
       float t=smoothstep(.27,.285,r);
       float pattern=texture2D(tireMap,vec2(angle+.5, t>.5?band:side)).r;
       float stud=smoothstep(.782,.989,pattern)*t;
       float cuts=mix(.27,1.4,smoothstep(.23,.66,pattern));
       diffuseColor.rgb=diffuseColor.rgb*cuts+vec3(.41,.425,.445)*stud;
     }
   `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 tyreUp=inverseTransformDirection(normal,viewMatrix);
      float daylight=1.-.74*dusk;
      float rimRadius=${t?`.17`:`.196`};
      float rimEdge=1.-smoothstep(.0005,.005+fwidth(r),abs(r-rimRadius));
      float face=smoothstep(.078,.106,wheelLocal.x);
      float glimmer=clamp(.53+.44*tyreUp.y,.05,1.);
      float depth=1.-smoothstep(.018,.048,wheelLocal.x);
      outgoingLight*=1.-.57*depth*(1.-smoothstep(.17,.193,r));
      outgoingLight+=daylight*rimEdge*face*vec3(.144,.187,.216)*(.12+glimmer);
      if(r>.211){
        float above=smoothstep(.042,.227,lampPoint.y);
        outgoingLight*=.43+.57*above;
        outgoingLight+=vec3(.008,.01,.015)*daylight*glimmer*above;
      }
      #include <opaque_fragment>
      `)},hu(i,e.ice),i}var rd=[0xf5f5ec,4474955,0xda9247,0xced4dc],id=[10,6,8,18],ad=[.032,.045,.037,.023],od=e=>e===1?16:e===2?12:8;function sd(e,t,n,r,i){let a=0xbcc0c3,o=9607583,s=4541781,c=[1,0,0];t(.105,.101,.199,2106666,.171,n,!0),t(-.04,.1,.17,s,.17,n,!0),t(.086,.099,.157,a,.172,n,!0),t(.041,.086,.153,o,.157,n,!0),t(.034,.04,.151,s),t(.04,.057,.15,a,.13,n,!0),t(.057,.076,.13,a,.109,n,!0),t(.076,.073,.109,o,.077,n,!0),t(.073,.066,.077,o,.069,n,!0),t(.064,.066,.071,a),e.ring([.1,0,0],c,.17,.0057,0xe6e8e7,n,5),e.ring([.083,0,0],c,.156,.003,7699845,n,4),i||e.ring([.073,0,0],c,.088,.002,0xd8dcdd,n,4);let l=od(r);for(let t=0;t<l;t++){let n=t*T/l,r=Math.cos(n),a=Math.sin(n),o=(e,t,n)=>[.057-t*.87+n,r*(.131+t)-a*e,a*(.131+t)+r*e],s=l===8?.058:l===12?.038:.019;G(e,o,s,.016,.0075,987929,.0045,i?2:4),i||K(e,o,s+.006,.022,.01,.003,-.002,7503237,3,.005)}if(r===1)i&&t(.072,.109,.111,a,.065,n);else{t(.064,.081,.029,s),t(.081,.092,.026,2107185,.022,16);for(let t=0;t<4;t++){let n=T*t/4+.76,r=Math.cos(n),a=Math.sin(n),o=e=>[e,.049*r,.049*a];e.pipe(o(.066),o(.07),.016,5331555,10),e.pipe(o(.069),o(.082),.01,0xa2a9ac,6),i||e.pipe([.066,.048*a,.048*r],[.068,.048*a,.048*r],.004,2500650,6)}}}function cd(e){let t=new F(e);return R(t,[[.07,.115],[.08,.116],[.085,.113],[.087,.107],[.093,.106],[.105,.097],[.118,.071],[.123,.049],[.121,.046],[.121,.036],[.117,.034]].map(([e,t])=>Array.from({length:37},(n,r)=>[e,t*Math.cos(r*T/36),t*Math.sin(r*T/36)])),{tint:(e,t,n)=>[.11,.46,.37,.08,.48,.6,.72,.62,.27,.77,.32][n]}),t.pipe([.116,0,0],[.119,0,0],.034,1844273,30),t.make()}function ld(e){let t=e.uv.length,n=0xc23116,r=[[-.068,.125],[-.061,.112],[-.044,.101],[-.028,.096],[.028,.096],[.044,.101],[.061,.112],[.068,.125],[.064,.141],[.047,.158],[.026,.163],[-.026,.163],[-.047,.158],[-.064,.141]],i=(e,t)=>r.map(([n,r])=>[e,n*t,.131+(r-.131)*t]),a=i(.048,.864),o=[i(.026,.936),i(.03,1),i(.042,1),a];R(e,o.map(e=>[...e,e[0]]),{tint:(e,t,n)=>[.26,.7,1,.87][n]});let s=new N(n);for(let n=t*1.5;n<e.col.length;n+=3)e.col[n]*=s.r,e.col[n+1]*=s.g,e.col[n+2]*=s.b;e.face(a,n),e.face([...o[0]].reverse(),6168857),e.box(.011,0,.156,.058,.092,.021,9970961),e.box(-.009,0,.124,.024,.099,.054,4869719);for(let t of[-1,1]){let n=t*.036;e.pipe([.044,n,.128],[.053,n,.128],.012,9117973,9,.009),e.pipe([.052,n,.128],[.055,n,.128],.006,0xbcbabe,6)}e.box(.049,0,.133,.004,.044,.013,9185044);for(let t=-1;t<=1;t++)e.box(.051,t*.009,.133,.002,.004,.009,0xf1dbb5,[.32,0,0]);for(let n=t;n<e.uv.length;n+=2)e.uv[n]=-2}function ud(e,t,n,r=0,i=!1){let a=new F(t),o=[],s=0,c=e=>{o.push({name:e,start:s,end:a.idx.length}),s=a.idx.length},l=()=>{let e=a.make();return e.userData.sections=o,e},u=n?28:36,d=1711394,f=rd[e],p=1646118,m=0x9eabb1,h=[1,0,0],g=(e,t,n,r,i=n,o=u,s=!1)=>a.pipe([e,0,0],[t,0,0],n,r,o,i,s);if(g(-.105,-.081,.27,d,.298,u,!0),g(-.081,.075,.298,2501681,.298,u,!0),g(.075,.106,.298,d,.273,u,!0),g(.106,.111,.273,2106153,.239,u,!0),g(.111,.105,.239,d,.195,u,!0),g(-.105,-.096,.27,d,.192,u,!0),g(-.096,-.079,.192,p,.191,u,!0),n||(a.ring([.11,0,0],h,.214,.0025,3949383,u,4),a.ring([.109,0,0],h,.255,.002,3619648,u,4)),c(`Tyre`),e===4)sd(a,g,u,r,n);else{if(g(-.07,.101,.198,p,.198,u,!0),i?(g(-.087,-.07,.193,5593441,.198,u,!0),a.ring([-.087,0,0],h,.193,.0046,m,u,5)):g(-.087,-.056,.195,p),c(`Barrel`),g(.008,.022,.145,5659491),!n){for(let e=0;e<12;e++){let t=T*e/12,n=(e,n)=>[.0228,e*Math.cos(t+n),e*Math.sin(t+n)];a.quad(n(.089,0),n(.135,.12),n(.135,.146),n(.089,.03),4344150)}g(.021,.024,.088,5002078,.084,24,!0),a.ring([.023,0,0],h,.137,.0018,m,u,4)}if(g(.018,.046,.085,2633012),i){g(-.056,.012,.066,4278352,.084,24),g(.044,.063,.032,m,.028,24);for(let e=0;e<4;e++){let t=T*e/4+.76,n=e=>[e,.049*Math.cos(t),.049*Math.sin(t)];a.pipe(n(.045),n(.051),.011,m,10),a.pipe(n(.051),n(.068),.007,6842735,8,.005)}}c(`Rotor`),g(.042,.084,.058,f),g(.082,.094,.027,p),g(.052,.104,.187,f,.196,u,!0),a.ring([.105,0,0],h,.197,.009,f,u,5)}if(e===4)return c(`Rim`),l();let _=id[e],v=ad[e];for(let t=0;t<_;t++){let r=t*T/_,i=(e,t,n)=>[e,t*Math.cos(r)-n*Math.sin(r),t*Math.sin(r)+n*Math.cos(r)],o=e===3?.028:0;if(!n){let e=[[.051,.082,.99],[.068,.09,1.04],[.119,.099,.71],[.171,.108,.84],[.191,.108,1.1]].map(([e,t,n])=>[[-.51,-.021],[-.51,-.006],[-.37,0],[-.12,8e-4],[.12,8e-4],[.37,0],[.51,-.006],[.51,-.021]].map(([r,a])=>i(t+a,e,r*v*n+o*(e-.05)/.14))),t=a.col.length;R(a,e,{tint:(e,t)=>[.35,.64,.94,1,1,.94,.64,.35][t]});let n=new N(f);for(let e=t;e<a.col.length;e+=3)a.col[e]*=n.r,a.col[e+1]*=n.g,a.col[e+2]*=n.b;continue}let s=[i(.083,.049,-v*.5),i(.106,.188,o-v*.44),i(.106,.188,o+v*.44),i(.083,.049,v*.5)];a.face(s,f);for(let e of[1,-1])a.quad(i(.06,.049,e*v*.5),i(.082,.188,o+e*v*.44),i(.106,.188,o+e*v*.44),i(.083,.049,e*v*.5),f)}for(let e=0;e<4;e++){let t=e*T/4+.76,r=.043*Math.cos(t),i=.043*Math.sin(t);a.pipe([.082,r,i],[.092,r,i],.009,p,6),n||a.pipe([.09,r,i],[.096,r,i],.0053,9476508,6)}if(!n){a.ring([.092,0,0],h,.026,.0028,0xc3c4c2,18,4),g(.092,.096,.016,4278090,.015,14);let t=Math.PI/_+(e===3?.132:0),n=(e,n)=>[e,n*Math.cos(t),n*Math.sin(t)];a.pipe(n(.075,.194),n(.102,.175),.0048,1645601,7),a.pipe(n(.099,.177),n(.106,.172),.0054,0xadbdc9,7)}return c(`Rim`),ld(a),c(`Caliper`),l()}function dd(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey(),a=t===4,o=new N(a?9739426:rd[t]);e.customProgramCacheKey=()=>i+(a?`-pressed`:n?`-upright`:`-alloy`),e.onBeforeCompile=function(e,i){r.call(this,e,i),e.uniforms.wheelTint={value:o},e.uniforms.spokeArea={value:a?0:id[t]*ad[t]/T};let s=`varying vec4 rimSample;
`;e.vertexShader=s+`attribute float exposure;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rimSample=vec4(position,exposure);`),n&&(e.vertexShader=`attribute vec2 upright;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
          #include <beginnormal_vertex>
          mat2 hub=mat2(upright,vec2(-upright.y,upright.x));
          if(uv.x< -1.)objectNormal.yz=hub*objectNormal.yz;
        `).replace(`rimSample=vec4(position,exposure);`,`
          rimSample=vec4(position,exposure);
          if(uv.x< -1.){transformed.yz=hub*transformed.yz;rimSample.w=0.;}
        `)),e.fragmentShader=s+`uniform vec3 wheelTint;uniform float spokeArea;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float radius=length(rimSample.yz);
        // The inner barrel cuts off most of the skylight at the disc.
        float recess=1.-smoothstep(.012,.103,rimSample.x);
        float inside=1.-smoothstep(.17,.202,radius);
        diffuseColor.rgb*=1.-.48*recess*inside;
        if(rimSample.w>0. && rimSample.x>-.09 && radius<.19){
        ${a?`
          float slot=smoothstep(.111,.124,radius)*(1.-smoothstep(.139,.152,radius));
          diffuseColor.rgb=mix(diffuseColor.rgb,wheelTint,slot*rimSample.w);`:`
          float arc=clamp(spokeArea/max(radius,.04),.0,.9);
          float rotor=1.-smoothstep(.131,.151,radius);
          vec3 average=mix(vec3(.012+.055*rotor),wheelTint,arc*.9);
          float band=smoothstep(.046,.062,radius)*(1.-smoothstep(.181,.19,radius));
          diffuseColor.rgb=mix(diffuseColor.rgb,average,rimSample.w*band*.79);`}
        }
      `)}}function fd(e,t,n,i,o,c=!1){let l=t.wheels===4,u=l?od(t.model):id[t.wheels],d=ud(t.wheels,n,i,t.model,c),f=new st(new Float32Array(4),1).setUsage(cr);d.setAttribute(`exposure`,f);let p=l?null:new st(new Float32Array(8),2).setUsage(cr);p&&d.setAttribute(`upright`,p),dd(n,t.wheels,!!p);function h(t,n){let r=new de(t,n,4);return r.instanceMatrix.setUsage(cr),r.boundingSphere=new lt(new M(0,.299,0),1.92),e.add(r),r}let g=null;if(c&&p){let e=new rn,t=[],r=[];for(let[t,n]of Object.entries(d.attributes))e.setAttribute(t,n);for(let{name:e,start:n,end:i}of d.userData.sections){let a=e===`Caliper`||e===`Rotor`?r:t;for(let e=n;e<i;e++)a.push(d.index.array[e])}e.setIndex(r),d.setIndex(t),g=h(e,n),g.name=`Hubs`}let _=h(d,n);_.name=`Tyres`;let v=t.model===1&&l&&!i?h(cd(o),o):null,y=new dr(0,0,0,`YXZ`),b=new ct,x=new ct,S=new ct().makeRotationY(Math.PI),C=new M(.88,1,1),w=e=>s(.14,.92,Math.abs(e)*u/(.298*T*86));return(e,t=!0,n=null)=>{if(n&&(_.boundingSphere.radius=1.92+1.25*n[0],v&&(v.boundingSphere.radius=_.boundingSphere.radius)),g&&(g.visible=t),_.visible=t,v&&(v.visible=t),!t)return;let i=(e.steerL+e.steerR)*.5,o=e.v+(e.r||0)*r*(1-(e.spec?.front??.535)),s=w((e.u||0)*Math.cos(i)+o*Math.sin(i)),c=w(e.wheel??(e.u||0)*(1-e.hand));for(let t=0;t<4;t++){let r=t>>1,i=t&1?1:-1;y.y=r?0:-(i<0?e.steerL:e.steerR),y.z=(r?.014:.066)*i,b.makeRotationFromEuler(y);let o=r?e.rearSpin:e.frontSpin;if(b.multiply(x.makeRotationX(o)),p){let e=r?-i:i;p.setXY(t,Math.cos(o)*e,-i*Math.sin(o)*e)}i<0&&b.multiply(S),l&&b.scale(C),g&&g.setMatrixAt(t,b.setPosition(i*a[r],.299,m[r])),b.setPosition(i*(a[r]+(n?.[0]||0)),.299,m[r]+(n?.[r+1]||0)),_.setMatrixAt(t,b),v?.setMatrixAt(t,b),f.setX(t,r?c:s)}g&&(g.instanceMatrix.needsUpdate=!0),p&&(p.needsUpdate=!0),v&&(v.instanceMatrix.needsUpdate=!0),_.instanceMatrix.needsUpdate=f.needsUpdate=!0}}function pd(e,t){let n=[],r=e.p.length/3;function i(t,i=1){let a=e.p.length/3;for(let o=r;o<a;o++){let r=typeof i==`function`?i(e.p[3*o+2]):i;n.push([o,t,r])}r=a}let a=857117,o=2569289,s=1121321,c=0xe2e8ea,u=0xd33a25,d=0x9e1614,f=t?8:20,p;function m(t,n,r,i,a,o=0){let s=[];for(let e=0;e<f;e++){let a=T*(e/f-.5),c=Math.cos(a);s.push([-.344+Math.sin(a)*n,t-o*Math.max(0,c),i-r*c])}if(p)for(let t=0;t<f;t++){let n=(t+1)%f,r=Math.cos(T*((t+.5)/f-.5));e.quad(p[t],s[t],s[n],p[n],typeof a==`function`?a(r):a)}p=s}if(m(1.007,.088,.103,-.025,a,.008),m(1.023,.113,.142,-.033,a,.009),t||m(1.034,.118,.141,-.033,u,.01),m(1.097,.126,.145,-.028,c,.008),t||(m(1.107,.128,.15,-.029,a,.007),m(1.154,.128,.154,-.029,e=>e>.086?792356:a,.002)),m(1.174,.126,.142,-.031,e=>e>.1?2704987:d),t||m(1.185,.119,.134,-.028,u),m(1.216,.098,.112,-.023,c),m(1.242,.061,.069,-.021,c),e.face([...p].reverse(),c),!t)for(let t of[-1,1]){let n=e=>[-.344+t*e,1.133,-.048];e.pipe(n(.119),n(.13),.021,a,10),e.pipe(n(.13),n(.132),.009,0xb5c4cf,7)}i(1);let h=[-.348,.93,-.225],g=[0,.38,1];if(!t){e.ring(h,g,.148,.014,a,24,6),e.pipe(h,[-.348,.937,-.209],.036,3290685,9),e.box(-.348,1.068,-.278,.029,.03,.034,0xf3b732);for(let t of[-.141,0,.141]){let n=t?-.013:-.135;e.pipe([-.348,.927,-.233],[-.348+t,.93+n,-.225-.38*n],.013,3883335,5)}}i(2),e.pipe([-.344,.656,.043],[-.344,.965,.006],.135,o,t?6:10,.164),e.pipe([-.344,.935,.013],[-.344,1.033,-.002],.108,a,t?6:9,.08),t||e.pipe(h,[-.348,.782,-.576],.035,a);for(let n of[-1,1]){let f=-.344+n*.161,p=[f+n*.037,.798,-.091],m=[-.348+n*.149,.925,-.214];if(e.pipe([f,.932,.028],p,.064,o,t?5:9,.056),!t){let t=-.344+n*.099;e.pipe([t,.977,.065],[t,.944,-.142],.024,d,5),e.box(t,.849,-.121,.041,.197,.014,u,[.17,0,0]),e.box(t,.897,-.137,.046,.033,.014,a,[.17,0,0])}r=e.p.length/3,e.pipe(p,m,.055,o,t?5:9,.039),i(3,e=>l((-.099-e)/.104)),t?e.box(m[0],.935,-.221,.071,.089,.081,s):(e.pipe([m[0],.913,-.195],m,.044,u,9,.042),e.box(m[0],.935,-.221,.071,.089,.081,s,[.3,0,0],.024),e.pipe([m[0],.955,-.21],[m[0]-n*.036,.962,-.234],.021,a,6,.016),e.box(m[0]+n*.035,.934,-.218,.008,.022,.045,c,[.31,0,0])),i(3)}e.joints=n}function md(e,t){let n={value:new M},r=e.material,i=new Uint8Array(e.geometry.attributes.position.count*2);for(let[e,n,r]of t)i[2*e]=n,i[2*e+1]=Math.round(255*r);return e.geometry.setAttribute(`joint`,new ir(i,2)),r.onBeforeCompile=e=>{e.uniforms.racerAngles=n,e.vertexShader=`
    attribute vec2 joint;
    uniform vec3 racerAngles;
    vec3 spinRacer(vec3 v, vec3 axis, float turn) {
      float c=cos(turn);
      return v*c+cross(axis,v)*sin(turn)+axis*dot(axis,v)*(1.-c);
    }
    `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        vec3 hinge=joint.x<1.5?vec3(0.,1.,0.):normalize(vec3(0.,.38,1.));
        float turn=joint.x<1.5?racerAngles.x:(joint.x<2.5?racerAngles.y:racerAngles.z);
        float flex=joint.y/255.;
        if(flex>0.) objectNormal=mix(objectNormal,spinRacer(objectNormal,hinge,turn),flex);
      `).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        if(flex>0.){
          vec3 pivot=joint.x<1.5?vec3(-.344,1.12,.025):vec3(-.348,.93,-.225);
          transformed=mix(transformed,pivot+spinRacer(transformed-pivot,hinge,turn),flex);
        }
      `)},e=>{let t=-((e.steerL||0)+(e.steerR||0)),r=l((e.beta||0)*.53+t*.087,-.59,.59);n.value.set(r,t*2.27,l(t*.606,-.91,.91))}}function hd({paint:e,trim:t,metal:n,wagon:r,classic:i,size:a,low:o,coachbuilt:s}){let c=a.roof,u=[-.674,-.663,-.647,-.61,-.545,-.423,-.286,-.143,0,.143,.286,.423,.545,.61,.647,.663,.674],d=[-.341,-.314,-.272,-.196,-.085,.132,.41,.71,c-.281,c-.152,c-.063,c-.012,c+.019],f=(e,t)=>{let n=Math.abs(e/.674),r=l((-.005-t)/.336)**3+l((t-c+.364)/.383)**3;return 1.405-.021*n**2-.028*n**6-.034*n**27-.066*r*(1-.59*n**6)},p=(e,t)=>[e,f(e,t),t];R(e,d.map(e=>u.map(t=>p(t,e))));for(let t of[d[0],d[d.length-1]]){let n=u.map(e=>p(e,t));R(e,[n,n.map(([e,t,n])=>[e,t-.017,n+Math.sign(n)*.009]),n.map(([e,t,n])=>[e*.977,1.293,n-Math.sign(n)*.019])])}for(let r of[-1,1]){let a=d.map(e=>p(.674*r,e));R(e,[a,a.map(([e,t,n])=>[e+r*.004,s&&!o?1.299:1.286,n])]);let c=a.slice(1,-1).map(([e,,t])=>[e+.008*r,1.315-.011*((t-.44)/1.5)**2,t]);W(t,c,.009,B,5),W(i?n:e,c.map(([e,t,n])=>[e+.006*r,t+.006,n]),.0065,i?H:z,5)}if(t.box(0,1.319,(c-.265)/2,1.241,.046,c+.164,1185566,null,o?0:.017),r)for(let t of[-.44,-.22,0,.22,.44])R(e,[-.09,-.045,.34,1,c-.296,c-.18].map((e,n)=>[-.014,-.009,.009,.014].map((r,i)=>[t+r,f(t+r,e)+(i===0||i===3?-.004:n===0||n===5?.003:.008),e])))}function gd(e,t,n){return t?n?[[.826,e.rearFoot+.044],[1.319,e.roof+.024]]:[[.856,1.663],[1.322,1.259]]:[[.864,-.732],[1.32,-.344]]}var _d=(e,t,n,r=0)=>[e*(.762-(t-.89)*.213+r),t,n];function ef(e){for(let t of[!1,!0]){let{paint:n,trim:r,metal:i,decals:a,glass:o,wagon:s,classic:c,low:l,cfg:u,size:d}=q(e,t&&e.wagon?6:0,t?`Rear screen`:`Windscreen`),p=t?1:-1,m=t?d.rearFoot:A.z,h=t?d.roof:A.z+A.run,g=t?s?.864:.895:A.y,_=t?1.303:A.y+A.rise,v=t?s?.632:.691:A.half,y=t?s?.559:.602:A.upper,b=(e,t,n=0)=>[f(v,y,t)*e,f(g,_,t)+.4*n,f(m,h,t)+p*n],x=(e,t,n=1,r=1,i=0)=>[b(-p*n,e,i),b(p*n,e,i),b(p*r,t,i),b(-p*r,t,i)],S=x(0,1);o.face(S,z);for(let e=0;e<4;e++){let t=S[e],n=S[(e+1)%4];r.pipe(t,n,.019,B,l?6:9,.019,!0);let a=([e,t,n])=>[e,t+.006,n+p*.017];(c||!l)&&(c?i:r).pipe(a(t),a(n),c?.005:.003,c?H:3159613,5,c?.005:.003,!0)}let C=t&&s&&e.workshop,w=C?q(e,0,`Tailgate reveal`).paint:n;for(let e of[-1,1]){let i=[[(t&&s?.751:.761)*e,g-.023,m+p*.006],[.669*e,1.305,h+p*.034]],a=C?[[e*.708,.841,m+.006],[e*.613,1.305,h+.034]]:i;n.quad(b(e,-.029,-.009),b(e,1.031,-.009),a[1],a[0],z),C&&w.quad(a[0],a[1],i[1],i[0],z);let[o,c]=gd(d,t,s).map(([t,n])=>_d(e,t,n));w.quad(o,c,i[1],i[0],z);let u=[e*.696,g-.043,m+p*.001];if(w.tri(o,i[0],u,z),w.tri(i[0],u,b(e,0,-.009),z),w.tri(o,u,_d(e,g-.041,m-p*.081),z),!l)for(let[t,n]of[[0,.039],[1,.94]])r.tri(b(e,t,.016),b(e*.936,t,.016),b(e,n,.016),B)}if(n.face(x(-.096,.016,1.07,1.025,-.014),z),n.face(x(.964,1.052,1.037,1.062,-.012),z),u.vinyl!==2&&a.face(x(.819,.966,.968,.955,.005),z,fi(579,t?907:772,1455,t?112:115)),t){if(!l){for(let e=0;e<10;e++){let t=.121+e*.066;r.pipe(b(-.929,t,.0018),b(.929,t,.0018),92e-5,7557704,3)}for(let e of[-1,1])r.pipe(b(.928*e,.121,.002),b(.928*e,.714,.002),.0023,6178882,4)}if(s){C?n.face(x(-.122,.012,1.034,1.105,-.009),z):n.face(x(-.122,.012,1.164,1.163,-.009),z),r.pipe(b(-.04,-.025,.038),b(.419,.157,.043),.009,V,7),r.pipe(b(.071,.132,.027),b(.801,.163,.027),.0095,B,6),r.pipe(b(-.04,-.025,.038),b(-.04,-.024,.007),.019,B,9);for(let e of[-1,1]){let t=(t,n)=>b(e*t,n,.009);W(r,[t(1.126,-.031),t(1.114,.11),t(1.109,.93),t(1.057,1.038)],.0037,V,4),r.box(.435*e,1.322,h+.009,.072,.028,.061,V,[-.62,0,0]),n.box(.435*e,1.331,h+.013,.061,.024,.062,z,[-.62,0,0])}}}else if(l)for(let e of[-.612,.15])r.pipe(b(e,.039,.011),b(e+.396,.104,.024),.006,V,5),r.pipe(b(e+.102,.098,.019),b(e+.744,.132,.019),.008,B,5)}}function tf(e,t){let{paint:n,trim:r,metal:i,glass:a,decals:o,classic:s,wagon:c,low:l,size:u,cfg:p}=e,m=(e,n,r=0)=>_d(t,e,n,r),g=(e,t,n,r,i,a=.872,o=1.315,s=0,c=z)=>e.quad(m(a,t,s),m(a,n,s),m(o,r,s),m(o,i,s),c),_=(e,t,n,r,i,a=.005)=>e.pipe(m(...t,a),m(...n,a),r,i,l?4:6),v=u.roof,y=u.rearFoot,b=(e,t,r)=>{let[[i,a],[o,s]]=gd(u,e,c);g(n,a,t,r,s,i,o)};b(!1,-.548,-.182),g(n,.289,.393,.388,.292,.861,1.32,.002),g(n,-.716,y,v+.018,-.276,.855,.902,-.0025),g(n,-.237,v+.027,v+.021,-.321,1.272,1.321,-.0025),c?(g(n,1.196,1.31,1.16,1.023),b(!0,y-.143,v-.188)):b(!0,1.238,.94);let x=e=>{let t=[];for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=e[(r+e.length-1)%e.length],s=([e,t])=>Math.hypot(i[0]-e,i[1]-t),c=Math.min(s(o)*.44,s(a)*.44,i[0]<1?.018:r===3&&e===h?.089:.047),u=e=>e.map((t,n)=>f(i[n],t,c/s(e))),d=u(o),p=u(a),g,_=l?1:3;for(let e=0;e<=_;e++){let r=e/_,a=i.map((e,t)=>f(f(d[t],e,r),f(e,p[t],r),r));e&&n.tri(m(...i,.004),m(...g,.004),m(...a,.004),z),t.push(a),g=a}}a.face(t.map(([e,t])=>m(e,t,-.0055)),z);let o=t.map(([e,n],r)=>{let i=([t,r],i)=>{let a=i/Math.hypot(t-e,r-n);return[(r-n)*a,(e-t)*a]},a=i(t[(r+t.length-1)%t.length],-1),o=i(t[(r+1)%t.length],1),s=Math.max(.71,1+a[0]*o[0]+a[1]*o[1]);return[(a[0]+o[0])/s,(a[1]+o[1])/s]}),c=(e,n)=>t.map(([t,r],i)=>m(t+o[i][0]*e,r+o[i][1]*e,n)),u=(e,n,r)=>{let i=n.map(([e,t])=>c(e,t));for(let n=0;n<t.length;n++){let a=(n+1)%t.length;for(let t=1;t<i.length;t++)e.quad(i[t-1][n],i[t-1][a],i[t][a],i[t][n],r)}};u(r,l?[[-.015,.004],[.015,.004]]:[[-.015,-.007],[-.012,.013],[.005,.016],[.015,.002]],B),s&&u(i,[[-.006,.016],[.002,.02],[.005,.016]],H)};x(h),x([[.899,.378],[.899,c?1.218:1.238],[1.235,c?1.075:1.022],[1.269,c?1.042:.991],[1.284,.93],[1.283,.378]]),c&&x([[.895,1.292],[.887,y-.138],[1.229,v-.095],[1.264,v-.142],[1.276,v-.239],[1.279,1.134]]);let S=(e,t,n)=>{_(r,[.899,e],[t,n],.009,B,.008),s&&_(i,[.899,e],[t,n],.0046,H,.017)};if(s?S(-.224,1.274,-.218):g(r,-.552,-.422,-.428,-.451,.902,1.009,.007,B),c||S(.933,1.277,.926),_(r,[.87,-.586],[.87,1.257],.01,B,.022),_(s?i:n,[.878,-.591],[.878,1.265],.0055,s?H:z,.031),!c&&!e.coachbuilt){let e=(e,t,n)=>m(.961+t,1.358+e-t*.73,n);G(r,e,.176,.084,.012,B,.005),K(s?i:r,e,.19,.092,.016,.006,.002,s?H:2435115,2,.007);for(let t=0;t<4;t++){let n=-.024+.016*t;r.pipe(e(-.08,n,.014),e(.08,n,.014),.0054,4606544,4)}}else c&&(_(r,[.858,1.267],[.851,y-.037],.008,V,.012),_(r,[.876,1.247],[1.295,1.099],.0039,B,.024));if(_(r,[.875,.346],[1.305,.346],.0037,B,.011),!l&&p.vinyl!==2){let e=[[1.089,.416],[1.089,.721],[1.237,.721],[1.237,.416]].map(([e,t])=>m(e,t,-.002));o.face(t<0?e:[e[1],e[0],e[3],e[2]],z,fi(16,903,236,117))}if(e.coachbuilt)return;let{x:C,y:w,z:T,angle:E}=d(s,t);r.pipe(m(.906,T+.009),[C,.945,T],.015,V,6);let D=[.034,E,0];(s?i:r).box(C,w,T,.144,.087,s?.051:.067,s?H:B,D,.015),r.box(C-t*.005,w,T+.03,.134,.079,.012,B,D),i.box(C-t*.008,w+.001,T+.037,.12,.068,.005,0xb1bfca,D)}function nf(e){let{driver:t,trim:n,wagon:r,low:i,cfg:a}=e;a.model!==4&&(hd(q(e,0,`Roof`)),ef(q(e,0,`Windshields`)));for(let o of[-1,1]){if(a.model!==4&&(e.coachbuilt&&!i?ao(e,o):tf(e,o)),e.workshop)continue;let s=a.vinyl===2?3751494:0xa7acb3;n.pipe([o*.559,.45,.305],[o*.554,a.model===4?1.255:1.285,.307],.023,s),n.pipe([o*.554,a.model===4?1.255:1.285,.307],[-o*.482,.707,r?1.79:1.117],.026,s),n.pipe([o*.554,a.model===4?1.255:1.307,.307],[o*.605,a.model===4?1.218:1.324,-.237],.019,1514789),t.box(o*.345,.853,.187,.44,.477,.149,B,[.204,0,0],i?0:.049),t.box(o*.345,1.128,.231,.239,.216,.139,B,[.018,0,0],i?0:.045);for(let e of[-.087,.087])t.box(o*.345+e,.915,.117,.042,.284,.018,0xda3020,[.204,0,e*.76])}e.workshop||(t.box(0,.832,-.437,1.421,.081,.4,B),n.box(0,.831,1.259,1.457,.076,.698,B),t.box(0,1.238,-.192,.22,.064,.026,V),t.pipe([0,1.24,-.192],[0,1.343,-.162],.014,B),pd(t,i))}function $(e,t,n,r=1,i=0){return(a,o,s=0)=>[e+r*a,t+o,n+r*s-o*i]}function rf(e,t,n,r,i,a=0){let o=n*.5,s=r*.5;e.quad(t(-o,-s,a),t(o,-s,a),t(o,s,a),t(-o,s,a),z,i)}function af(e,t,n,r,i,a,o,s){let c=_i(n,r,i,s?1:3);for(let n=0;n<c.length;n++){let r=c[n],i=c[(n+1)%c.length];e.quad(t(...r,o),t(...i,o),t(...i,a),t(...r,a),V)}}function of(e,t){let{classic:n,trim:r,metal:i,size:a,low:o}=e,s=t?-1:1,c=n?.367:t?.376:.377,l=t?a.nose:a.tail,u=l-s*(n?.049:.007),d=(e,t,n)=>[e,c+t,u+n*s],f=[-.787,-.756,-.677,-.572,-.401,0,.401,.572,.677,.756,.787];R(i,(n?[[-.045,-.041],[-.045,-.018],[-.039,-.006],[-.022,0],[.021,0],[.04,-.008],[.047,-.024],[.047,-.07]]:[[-.059,-.066],[-.059,-.012],[-.052,-.004],[-.023,-.003],[.022,-.003],[.052,-.004],[.06,-.012],[.06,-.072]]).map(([e,t])=>f.map(n=>d(n,e,t-.012*(n/.787)**4))),{tint:()=>n?.79:.465}),r.box(0,c,u-s*.069,1.562,n?.064:.094,.075,B),n||(R(r,[[-.023,-.004],[-.018,.005],[.016,.005],[.022,-.004]].map(([e,t])=>f.map(n=>d(n,e,t-.012*(n/.787)**4))),{tint:()=>.014}),o||i.box(0,c-.047,u-s*.009,1.451,.004,.008,U));for(let e of[-1,1]){let a=n?.791:.787,f=t?.218:.275;r.box(e*a,c,u+s*(.007-f*.5),.089,n?.105:.131,f,V,[0,e*s*.052,0],.014),o||r.box(e*.826,c,u-f*.564*s,.017,.045,f*.748,B),n&&(r.box(e*.463,c+.008,l-s*.046,.072,.173,.092,B,[s*.029,0,0],.017),o||r.box(e*.463,c+.005,l-s*.003,.048,.113,.007,2501941)),o||i.pipe(d(e*.593,0,-.023),d(e*.593,0,.004),.008,H,7)}if(t){for(let e of[-1,1]){let t=$(e*.43,.302,-1.641,-1,.22);G(r,t,.181,.022,.008,B,.012),G(r,t,.151,.01,.004,mi,.016)}e.cfg.vinyl!==2&&(r.pipe([.442,.29,-1.577],[.442,.258,l+.032],.016,gi),i.ring([.442,.248,l+.018],[0,0,1],.036,.008,0xde321c,14,5))}else o||(r.box(-.438,.28,l-.114,.17,.063,.058,B,null,.012),G(r,$(-.438,.282,l-.082),.143,.049,.009,gi,.005))}function sf(e,t){let{trim:n,metal:r,decals:i,size:a,wagon:o,classic:s,low:c}=e,l=t?s?.361:.369:o?.626:s?.609:.611,u=t?a.nose-.009:e.cfg.model===4?a.rear+.015:o?2.207:s?2.297:2.303,d=t?-1:1,f=!t&&o?.318:0,p=$(0,l,u,d,f);if(n.box(0,l,u-d*.016,.548,.132,.031,B,[-Math.atan(f),0,0],c?0:.005),t&&s&&n.box(0,l,u+.045,.483,.088,.053,V),rf(i,p,.522,.112,fi(0,768,560,122),.004),!c)for(let e of[-1,1]){let t=e*.236;r.pipe(p(t,0,.004),p(t,0,.008),.0045,U,6)}}function cf(e,t){let{metal:n,trim:r,emissive:i,size:a,low:o}=e,s=a.nose-.04,c=.485,l=o?16:30;r.pipe([t,c,a.front],[t,c,s],.106,B,l),r.pipe([t,.398,a.nose+.028],[t,.47,s],.024,B),n.ring([t,c,s],[0,0,1],.095,.009,H,l,4),G(i,$(t,c,s,-1),.174,.174,.086,0xffce62,.009,o?4:8)}function lf(e){let{trim:t,metal:n,decals:r,emissive:i,low:a,cfg:o,classic:s,size:c}=e,[l,u,d]=c.lamp,f=$(0,u,d,-1,.108),p=o.lights===1?0xd2eeff:0xffdfa0,m=s?.686:.722,h=s?.19:.206;af(t,f,1.497,h+.019,.024,-.087,.003,a),G(t,f,1.487,h+.013,.023,658961,.003),K(t,f,1.497,h+.019,.024,.008,.009,V,3,.003),K(s?n:t,f,m,h,.012,.009,.009,s?H:mi,2,.008);let g=s?8:6;for(let e=0;e<g;e++){let r=(e-(g-1)/2)*(.162/(g-1)),i=(e,t)=>f(e*(m*.5-.009),r+t,.016+.35*t),a=s?n:t;a.quad(i(-1,-.005),i(1,-.005),i(1,.004),i(-1,.004),s?U:2435633),a.quad(i(-1,.004),i(1,.004),f(m*.5-.009,r+.009,.005),f(-m*.5+.009,r+.009,.005),s?H:4475731)}let _=s?18:8;for(let e=1;e<_;e++){let r=(e/_-.5)*(m-.014);(s?n:t).quad(f(r-.002,-.084,.009),f(r+.002,-.084,.009),f(r+.002,.084,.009),f(r-.002,.084,.009),s?H:mi)}if(G(t,f,.073,.114,.006,B,.021),K(n,f,.065,.097,.006,.005,.004,H,2,.023),rf(r,f,.056,.088,fi(482,903,78,116),.028),s)for(let e of[-1,1]){let r=$(.532*e,u,d,-1);K(t,r,.377,.196,.017,.011,.014,mi,3,.006),G(t,r,.356,.179,.009,B,.013);for(let r=0;r<2;r++){let o=e*(l-r*.185),s=a?18:32,c=$(o,u,d,-1);t.pipe(c(0,0,.003),c(0,0,.028),.087,mi,s,.082),n.ring(c(0,0,.031),[0,0,1],.079,.0067,H,s,5),a||t.ring(c(0,0,.028),[0,0,1],.087,.0032,B,s,4),G(i,c,.146,.146,.072,r?0xd0c8b2:p,.034,a?4:9)}let o=$(.627*e,.479,d+.031,-1,.18);af(t,o,.178,.068,.016,-.054,.004,a),G(t,o,.178,.068,.016,B,.003),K(n,o,.172,.063,.013,.005,.006,H,3,.005);let s=t=>(n,r,i)=>o(n-e*t,r,i);G(i,s(.025),.108,.048,.005,hi,.013),G(i,s(-.055),.046,.048,.004,0xe1e2d4,.013),G(t,$(.155*e,.473,d+.038,-1,.21),.282,.039,.013,B,.004)}else for(let e of[-1,1]){let r=$(.548*e,u,d,-1,.108);if(af(t,r,.366,.188,.012,-.014,.013,a),K(n,r,.366,.188,.012,.007,.006,U,3,.013),G(t,r,.35,.175,.008,B,.016),G(i,$(e*l,u,d,-1,.108),.274,.16,.009,p,.024),G(i,$(e*.689,u,d,-1,.108),.069,.158,.008,hi,.024),K(n,$(e*l,u,d,-1,.108),.282,.168,.009,.004,.008,H,3,.021),!a)for(let t of[-1,1])n.pipe(r(e*.175,.062*t,.015),r(e*.175,.062*t,.023),.004,U,7)}if(o.lights===2)for(let t of[-1,1])cf(e,.269*t)}function uf(e){let{paint:t,trim:n,metal:r,decals:i,emissive:a,brakes:o,reversing:s,classic:c,wagon:l,size:u,low:d}=e,f=l?2.201:c?2.291:2.304,p=l?.318:0,m=$(0,.615,f,1,p);if(l){let e=$(0,.611,f-.005,1,p);K(n,e,1.117,.371,.022,.004,.002,B,3,.009),K(t,e,.665,.191,.022,.014,-.008,0xeeefed,4,.014),n.box(0,.754,2.156,.264,.052,.084,V,[-.31,0,0],.009),rf(i,$(0,.757,2.202,1,.318),.202,.027,fi(265,904,201,41)),r.box(0,.455,2.273,.14,.043,.036,U,[-.21,0,0],.005),n.box(0,.45,2.292,.104,.016,.014,B),r.pipe([0,.481,2.275],[0,.481,2.291],.012,H,10)}else{let t=(e,t,n)=>[e,t,u.rear+.028+n];W(n,[t(-.668,.795,-.031),t(-.669,.747,-.018),t(-.644,.722,0),t(-.421,.722,.002),t(-.336,.722,.005),t(.34,.722,.005),t(.627,.722,.002),t(.654,.735,-.007),t(.671,.792,-.031)],.0037,B,5);let a=$(0,.769,u.rear+.019);r.pipe(a(0,0,-.017),a(0,0,.006),.014,H,12),n.box(...a(0,0,.007),.004,.016,.002,B);let o=$(.473,.764,u.rear+.022,1,.246);if(G(r,o,.254,.041,.005,U,.006),rf(i,o,.241,.033,fi(265,904,201,41),.009),c&&!e.coachbuilt)af(n,m,1.453,.235,.03,-.064,.005,d),G(n,m,1.441,.218,.021,1909287,.005),K(r,m,1.453,.235,.03,.011,.01,H,4,.005),K(r,m,.558,.148,.011,.005,.01,U,3,.018);else if(!c){let t=q(e,0,`Rear apron`).paint;K(t,m,.654,.197,.017,.018,-.019,0xf1f2f3,3,.002),K(t,m,.616,.169,.012,.007,-.006,0xd9dadc,2,-.013)}}if(!e.coachbuilt)for(let e of[-1,1]){let t=l?.662:c?.521:.526,i=(n,r,i)=>m(e*(t+n),r,i-(l?.013:0)),u=l?.17:c?.341:.382,f=l?.261:c?.166:.174;af(n,i,u+.016,f+.016,.016,-.058,.015,d),G(n,i,u+.016,f+.016,.016,B,.013),K(c?r:n,i,u+.011,f+.011,.016,.007,.009,c?H:mi,3,.015),G(n,i,u-.004,f-.004,.009,4328978,.024);let p=(e,t,n,r,a,o=z)=>G(e,(e,r,a)=>i(e+t,r+n,a),r,a,.005,o,.029,d?1:3);if(l)p(o,0,.083,.144,.071),p(o,-.039,-.041,.068,.168),p(a,.035,-.014,.071,.11,hi),p(s,.035,-.099,.07,.05);else if(c){if(p(a,.113,0,.092,.143,hi),p(o,-.034,.046,.19,.054),p(s,-.006,-.014,.134,.059),p(o,-.102,-.017,.052,.101),p(o,-.031,-.058,.189,.026),!d){G(n,(e,t,n)=>i(e-.195,t,n),.061,.157,.009,mi,.023);for(let e=-3;e<=3;e++)r.box(...i(-.198,e*.019,.026),.036,.003,.005,U)}}else p(o,0,.04,.356,.072),p(a,.102,-.039,.152,.074,hi),p(s,-.033,-.039,.109,.074),p(o,-.137,-.039,.081,.074,0xbec2c5),K(r,i,u-.006,f-.006,.011,.003,.002,U,3,.023);if(!d)for(let e of[-1,1])r.pipe(i(e*(u*.5-.008),0,.021),i(e*(u*.5-.008),0,.031),.0039,U,7)}}function df(e){if(e.cfg.model===4){if(e.cfg.lights===2)for(let t of[-1,1])cf(q(e,0,`Rally lights`),.269*t);sf(q(e,0,`Front plate`),!0),sf(q(e,6,`Rear plate`),!1)}else{if(e.coachbuilt){let[,t,n]=e.size.lamp;if(rf(q(e,0,`Grille crest`).decals,$(0,t,n,-1,.055),.049,.077,fi(482,903,78,116),.041),e.cfg.lights===2)for(let t of[-1,1])cf(q(e,0,`Rally lights`),.269*t);if(e.cfg.vinyl!==2){let t=e.size.nose;e.trim.pipe([.442,.29,-1.577],[.442,.281,t+.014],.012,gi),e.metal.ring([.442,.248,t+.018],[0,0,1],.036,.008,0xde321c,14,5)}}else lf(e);uf(q(e,6,`Rear trim`));for(let t of[!0,!1])e.coachbuilt||of(e,t),sf(q(e,!t&&e.wagon?6:0,t?`Front plate`:`Rear plate`),t)}}var ff=[`paint`,`trim`,`metal`,`emissive`,`brakes`,`reversing`,`beam`],pf=Float32Array.from({length:256},(e,t)=>new N().setRGB(t/255,0,0).convertSRGBToLinear().r);function mf(e,t=!1){let n=new DataView(e);if(n.getUint32(0)!==(t?0x42415931:0x424c5432))throw Error(`Unknown panel library`);let r=[[],[],[],[],[]],i=6;for(let e=n.getUint16(4,!0);e>0;e--){let e=n.getUint8(i),a=n.getUint8(i+1),o=n.getUint8(i+2),s=n.getUint16(i+3,!0),c=n.getUint16(i+5,!0),l=n.getUint8(i+7);i+=8;let u=i,d=i+14*s;if((i=d+c*2)>n.byteLength||!s||!c||c%3||!ff[a]||(t?l<40||l>66:!l||l>33)||e<1||e>7||o>>2>(t?1:6)||o>>2==6&&l!==2&&l!==23||t&&a>2)throw Error(`Broken panel`);for(let e=u+6;e<d;e+=14)if(!(n.getUint8(e)|n.getUint8(e+1)|n.getUint8(e+2)))throw Error(`Missing normal`);let f={v:n,kind:ff[a],section:l,joint:o>>2,flags:o&3,count:s,length:c,start:u,indices:d};for(let e=0;e<c;e++)if(n.getUint16(d+2*e,!0)>=s)throw Error(`Broken index`);for(let t=0;t<3;t++)e&1<<t&&r[t].push(f)}let a=t?ff.slice(0,3):ff,o=t?[0,1]:[0,1,2,3,4,5,6];if(i!==n.byteLength||r.slice(0,3).some(e=>a.some(t=>!e.some(e=>e.kind===t))||o.some(t=>!e.some(e=>e.joint===t))))throw Error(`Incomplete panel library`);return r[3]=r[2],r[4]=t?r[1]:[],r}function hf(e,t,n=!1){let r=new N(e.cfg.lights===1?0xd2eeff:0xffdfa0);for(let{v:i,kind:a,section:o,joint:s,flags:c,count:l,length:u,start:d,indices:f}of t){if(c&1&&e.low&&!n||c&2&&e.cfg.vinyl===2)continue;let t=a===`beam`,p=e.piece?.(s,o)??e,m=t?p.emissive:p[a],h=m.p.length/3,g=d;for(let e=0;e<l;e++,g+=14){m.p.push(i.getInt16(g,!0)/1e4,i.getInt16(g+2,!0)/1e4,i.getInt16(g+4,!0)/1e4);let e=i.getInt8(g+6),n=i.getInt8(g+7),a=i.getInt8(g+8),o=1/Math.sqrt(e*e+n*n+a*a);m.n.push(e*o,n*o,a*o),t?m.col.push(r.r,r.g,r.b):m.col.push(pf[i.getUint8(g+9)],pf[i.getUint8(g+10)],pf[i.getUint8(g+11)]),m.uv.push(i.getUint8(g+12)/255,i.getUint8(g+13)/255)}for(let e=0;e<u;e++)m.idx.push(h+i.getUint16(f+2*e,!0))}}async function gf(e=!1,t=!1){if(typeof DecompressionStream!=`function`)return null;let n=new AbortController,r=setTimeout(()=>n.abort(),7500);try{let r=e?new URL(new URL(`service-bay-C8p_0K9s.bin`,import.meta.url).href,``+import.meta.url):new URL(new URL(`coachwork-at4IzDDx.bin`,import.meta.url).href,``+import.meta.url);t&&r.searchParams.set(`retry`,`1`);let i=await fetch(r,{signal:n.signal,cache:t?`reload`:`default`});if(!i.ok||!i.body)return null;let a=i.body.pipeThrough(new DecompressionStream(`gzip`));return mf(await new Response(a).arrayBuffer(),e)}catch{return null}finally{clearTimeout(r)}}function _f(e,t,n,r,i={}){let a=new fr({vertexColors:!0,side:2,envMap:e,combine:1,reflectivity:n,color:t,shininess:r,specular:6714234,...i});return a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <envmap_fragment>`,hn.envmap_fragment.replace(/reflectivity/g,`(reflectivity+(1.0-reflectivity)*0.76*pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),4.0))`))},a}function ep(){return P(256,512,e=>{let t=e.createImageData(256,512),n=t.data;for(let e=0;e<512;e++)for(let t=0;t<256;t++){let r=4*(e*256+t),i=Math.abs(t-128),a=Math.abs(e-256),o=Math.hypot(Math.max(0,i-56),Math.max(0,a-181)),c=1-s(6,68,o),l=1-s(5,20,Math.hypot(i-67,a-116));n[r]=n[r+1]=n[r+2]=255,n[r+3]=Math.round(255*Math.max(l,c))}e.putImageData(t,0,0)})}function tp(e,t,n){let r=new ht({uniforms:{sunShift:{value:new M},steering:{value:new _n(1,0,1,0)},shift:{value:new M},stripped:{value:!1}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 q;
      void main(){
        q=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 q;
      uniform vec3 sunShift;
      uniform vec4 steering;
      uniform vec3 shift;
      ${n?`uniform bool stripped;`:``}
      float contact(vec2 p,vec2 halfSize,float blur){
        vec2 d=max(vec2(0.),abs(p)-halfSize);
        return 1.-smoothstep(.0,blur*blur,dot(d,d));
      }
      void main(){
        vec2 floorPt=q-vec2(0.,${t.center});
        float soft=contact(floorPt+sunShift.xy,vec2(.55,1.57),.88);
        // The dark centre falls off before the reflection of the rocker.
        float ao=contact(floorPt,vec2(.418,1.531),.59);
        float front=q.y-${`(`+m[0]+`)`};
        float rear=q.y-${m[1]};
        ${n?`
        if(stripped){
          // Local occlusion follows the two axles, gearbox and centre shaft.
          // Only compile this code in the on-demand inspection shader.
          float beam=contact(vec2(q.x,min(abs(front),abs(rear))),vec2(.56,.02),.34);
          float motor=contact(vec2(q.x,front),vec2(.14,.29),.41);
          float gear=contact(floorPt+vec2(0.,.26),vec2(.045,1.15),.3);
          float diff=contact(vec2(q.x,rear),vec2(.09,.14),.28);
          ao=max(max(beam*.58,motor*.86),max(gear*.49,diff*.77));
          soft*=.26;
        }`:``}
        front-=shift.y;rear-=shift.z;
        bool turn=abs(front)<abs(rear);
        vec2 w=vec2(q.x-sign(q.x)*(shift.x+ (turn?${a[0]}:${a[1]})),turn?front:rear);
        if(turn){
          vec2 sc=q.x<0.?steering.xy:steering.zw;
          w=vec2(dot(sc,w),dot(vec2(-sc.y,sc.x),w));
        }
        vec2 tire=w*vec2(6.27,4.89);
        float r2=dot(tire,tire);
        float tyre=1./(1.+r2*r2);
        float footprint=contact(w,vec2(.096,.091),.078);
        float opacity=1.-(1.-.815*ao)*(1.-soft*sunShift.z)*(1.-.916*tyre)*(1.-.975*footprint);
        gl_FragColor=vec4(mix(vec3(.006,.009,.018),vec3(.0002,.0005,.001),tyre),opacity);
        #include <colorspace_fragment>
      }`}),i=new ft(n?5.2:3.92,5.98);i.rotateX(-Math.PI/2),i.translate(0,.018,t.center);let o=new ge(i,r);return o.renderOrder=1,e.add(o),o}function np(e,t,n,r=!1,a=!1,o=null){let s=new j,c=new j,l=new j,u=v(t),d=se(u),f=ce[u.paint][1],p=n.env,h=i(u.model),g=u.model===4?[]:n.coachwork?.[u.model],_={paint:new F(_f(p,f,.043,138,{specular:4608610})),trim:new F(o?new fr({vertexColors:!0,side:2,specular:4278610,shininess:36}):ri()),driver:new F(ri()),metal:new F(_f(p,0xffffff,.69,117,{specular:0x98a4ac})),size:h,glass:new F(_f(p,924978,.15,121,{transparent:!0,opacity:.649,depthWrite:!0,specular:3950418})),decals:new F(ri({map:di(u,a?`far`:r),alphaTest:.42,alphaToCoverage:!0,polygonOffset:!0,polygonOffsetFactor:-.3,polygonOffsetUnits:-1})),emissive:new F(I()),brakes:new F(I({color:0xd62012})),reversing:new F(I({color:0xbfc5c8})),classic:u.model===1,wagon:u.model===2||u.model===3,coachbuilt:!!g,workshop:!!(o&&g&&!r),low:r,cfg:u};g&&u.model!==4&&u.vinyl!==2&&(_.printOnSteel={value:_.decals.mat.map});let y=ru(_,n);au(_.emissive.mat,_.classic,n.ice,_.workshop),iu(_.brakes.mat),iu(_.reversing.mat);for(let e of[_.paint,_.trim,_.metal,_.glass,_.decals])hu(e.mat,n.ice);let b=gu(l,u,n.ice);s.add(c),c.add(l),e.add(s),c.position.z=-m[0]-ne*(1-d.front);let x=new j;l.add(x);let S=_.workshop?null:new nu(h,_.paint.mat),C=ed(l,_,a?n.ice:null,!0);for(let e of l.children)e.isMesh&&e!==b&&S?.attach(e);let w=r?null:gs(l,n),T,D,O,k,ee=()=>{if(a){let e=_.decals.mat.map;_.decals.mat.map=di(u,!0),_.printOnSteel&&(_.printOnSteel.value=_.decals.mat.map),e.dispose()}let e=_.workshop?o.movingPanels(_):null;ss(_),nf(_),df(_),g&&hf(_,g,r&&!a),e&&(o.furnish(_),hf(_,o.parts[u.model]),k=e(x,w.linkage));for(let t of Object.values(_)){if(!(t instanceof F))continue;let n=e?null:t.finish(x);n&&t!==_.driver&&t!==_.glass&&S?.attach(n),n&&t===_.driver&&(T=n,O=md(n,t.joints),t.joints=null),t.p=t.n=t.col=t.idx=t.uv=null}D=fd(c,u,nd(n,u.wheels===4),r,_.metal.mat,_.workshop)};a?(x.visible=!1,C(!0)):ee();let te=null;_.workshop&&o.light?.(c,[_.paint.mat,_.trim.mat,_.metal.mat,_.decals.mat],n.sunShadow.uniforms);let re=tp(c,h,_.workshop);s.name=d.brand?d.brand+` `+d.id:`ВАЗ-`+d.id;let ie=new M,ae={group:s,coachbuilt:_.coachbuilt,nearAllowed:!0,dents:S,swing:k,body:l,cfg:u,shadow:re,beams:b,center:c.position.z,windscreen:w,update(e,t,i,o=!1,c=0,d=null){S?.set(d?.show?d.inspection?0:d.parkedDents:e.dents),y(e,c,d?.show),d&&w?.update(c,o,d,e),o&&!r&&(te??(te=_l(l,n,u))),te?.update(e,o,d,c),T&&(T.visible=!o),_.decals.mat.visible=!o,_.glass.mat.visible=!o,s.position.set(e.x,0,e.z),s.rotation.y=-e.yaw;let f=E(e,u.springs);l.rotation.set(f.pitch,0,f.roll),l.position.y=f.y,ie.copy(t.position).sub(s.position);let p=ie.lengthSq();if(r){let e=d?.plan?.cars??d?.performance??2,n=a?[16,22,28][e]:e===0?20:32,r=(d?.px||0)*.5*t.projectionMatrix.elements[5],i=a?[68,51,42][e]:e===0?59:36,o=Math.max(n,r/i),s=ae.nearAllowed&&p<(x.visible?o*1.085:o)**2;s&&!D&&(!d||d.detailBudget>0?(d&&d.detailBudget--,ee()):s=!1),s!==x.visible&&(x.visible=s,C(!s))}D?.(e,x.visible&&!o,k?.axles),x.visible&&!o&&O?.(e);let m=Math.cos(e.yaw),h=Math.sin(e.yaw),g=Math.max(e.brake,e.hand);_.brakes.mat.color.set(k?.separation?9245198:g>.19?0xff4931:0xdc160d),_.reversing.mat.color.set(e.gear<0?0xfff9db:9149087);let v=n.ice.dusk.value;b.visible=!o&&p<115**2&&!k?.separation&&!k?.stripped;let ne=b.material.uniforms;ne.brake.value=g,ne.cones.value=+((!d?.show||v>.22)&&(!a||p<5625)),re.visible=p<9025&&!o;let oe=re.material.uniforms;k&&(oe.shift.value.fromArray(k.axles),oe.stripped.value=k.stripped),oe.sunShift.value.set(.47*(i.x*m+i.z*h),.47*(-i.x*h+i.z*m),(d?.plan?.shadow===0?.38:.16)-.092*v),oe.steering.value.set(Math.cos(e.steerL),Math.sin(e.steerL),Math.cos(e.steerR),Math.sin(e.steerR))},dispose(){w?.dispose(),te?.dispose?.(),ai(s)}};return ae}var rp={x:0,z:0,vx:0,vz:0,v:0,off:0,yaw:0,roll:0,pitch:0,steerL:-.27,steerR:-.25,frontSpin:0,rearSpin:0,brake:0,hand:0,gear:1,speed:0,spin:0,beta:0},ip=[{name:`Рассвет`,tint:0xfff8f2,fog:0xced7de,sun:0xffdbac,power:2.03,top:0xe6f1ff,fill:1.94,snow:0xcbdbec,dir:[.71,.117,.703],flakes:.34},{name:`День`,tint:0xc7e7ff,fog:0xb0cfe3,sun:0xfff6e3,power:1.58,top:0xd7eeff,fill:2.32,snow:0xccdfef,dir:[.6,.41,-.82],flakes:.87},{name:`Закат`,tint:0xffbca1,fog:0xf2bfa4,sun:0xffad70,power:2.32,top:0xc8daff,fill:1.75,snow:0xcfc9e0,dir:[-.34,.11,-.93],flakes:.22},{name:`Ночь`,tint:3493240,fog:3491938,sun:0xa4c5ff,power:.57,top:0xc1d5ff,fill:.58,snow:3162462,dir:[-.71,.263,.68],flakes:.67},{name:`Сумерки`,tint:0x98bdd9,fog:5401993,sun:0xffe6ce,power:1.42,top:0xdceaff,fill:1.51,snow:0x9aafc8,dir:[-.59,.23,-.78],flakes:.36}];function ap(e){if(e!==`lake`){let t=new cn(new Uint8Array([...e===`nor_gl`?[128,128,255]:[132,132,132],255]),1,1);return t.needsUpdate=!0,t}let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`),r=n.createLinearGradient(0,12,0,62);return r.addColorStop(0,`#5e82ac`),r.addColorStop(.7,`#c0d1df`),r.addColorStop(1,`#f4f3ec`),n.fillStyle=r,n.fillRect(0,0,256,128),new pn(t)}async function op(e,t){let n;try{return await Promise.race([e.loadAsync(`./`+t+`.webp`),new Promise((e,t)=>{n=setTimeout(t,4500)})])}catch{return ap(t)}finally{clearTimeout(n)}}async function sp(){let e=new on,[t,n,r]=await Promise.all([`lake`,`nor_gl`,`disp`].map(t=>op(e,t)));t.colorSpace=nt,t.wrapS=tr;for(let e of[n,r])e.wrapS=e.wrapT=tr,e.anisotropy=1;let i={sky:t,normal:n,disp:r,glow:ii(),contact:ep()};for(let e of Object.values(i))e.userData.shared=!0;return i}function cp(e,t){let n=new M,r=new he(0xd3ecff,9608117,1.65),i=new en(0xffd6a0,2),a=new en(0xc1defe,.64);e.add(r,i,a);let o=new ht({depthTest:!0,depthWrite:!1,side:1,uniforms:{panorama:{value:t.sky},uSun:{value:n},tint:{value:new N},fogTint:{value:new N},warm:{value:1},night:{value:0},twilight:{value:0}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      uniform sampler2D panorama;
      varying vec3 ray;
      uniform vec3 uSun,tint,fogTint;
      uniform float warm,night,twilight;
      float cellHash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float stars(vec2 sky){
        vec2 p=sky*vec2(163.,152.);
        vec2 cell=floor(p);
        float random=cellHash(cell);
        vec2 delta=fract(p)-.2-.6*vec2(cellHash(cell-4.1),cellHash(cell*.93+7.1));
        float size=.028+.091*pow(random,4.);
        float footprint=clamp(fwidth(p.y),.067,1.);
        float visibility=size/(size+footprint);
        return smoothstep(.891,1.,random)*(1.-smoothstep(0.,size+footprint*.82,length(delta)))*visibility;
      }
      void main(){
        vec3 d=normalize(ray);
        vec3 center=normalize(vec3(uSun.x,0.,uSun.z));
        float ang=atan(dot(d,vec3(-center.z,0.,center.x)),dot(d,center));
        float el=asin(clamp(d.y,-1.,1.));
        vec3 tex=texture2D(panorama,vec2(.604-ang*.15915494,.552+max(el,0.)*.281)).rgb;
        vec3 base=tex*tint*1.21;
        vec3 sky=mix(base, vec3(.20,.40,.71)*tint, smoothstep(.06,.59,d.y)*.47);
        float dl=distance(d,uSun);
        float strip=exp(-abs(el)*6.);
        sky+=vec3(.98,.32,.09)*strip*warm*(.04+.32*exp(-dl*2.));
        sky=mix(sky,fogTint,.76*(1.-smoothstep(-.05,.082,d.y)));
        float aa=max(.001,fwidth(dl)*.67);
        float size=mix(.017,.024,night);
        float disk=1.-smoothstep(size-aa,size+aa,dl);
        vec3 shine=vec3(1.,.53,.19);
        sky+=mix(shine,vec3(.6,.75,1.),night)*((exp(-dl*8.)*.74+exp(-dl*29.)*.8)*warm + .17*exp(-dl*11.));
        sky+=disk*vec3(2.,1.27,.86);
        sky+=vec3(1.,.61,.26)*exp(-length(vec2(ang*1.7,(d.y-uSun.y)*25.))*1.6)*warm*.13;
        if(twilight>.5) {
          float band=1.-smoothstep(.012,.59,d.y);
          vec3 blue=mix(vec3(.029,.082,.163),vec3(.158,.247,.338),band);
          float cloud=dot(tex,vec3(.26,.61,.13));
          sky=blue*(.65+.69*cloud)+tex*vec3(.054,.058,.062);
          sky+=vec3(.29,.127,.052)*exp(-abs(d.y-.055)*12.)*exp(-dl*1.75);
          sky=mix(sky,fogTint,.68*(1.-smoothstep(.0,.095,d.y)));
        }
        if(night>.5) {
          float lift=1.-smoothstep(.03,.62,d.y);
          vec3 dark=mix(vec3(.002,.005,.019),vec3(.021,.05,.117),lift);
          dark+=tex*vec3(.018,.025,.042)*(.55+.45*lift);
          // A quiet band of winter sky, fixed to the horizon as the camera turns.
          float band=.265+.096*sin(ang*3.+.8)+.042*sin(ang*7.-.61)+.018*sin(ang*14.);
          float curtain=.5+.21*sin(ang*13.)+.09*cos(ang*23.)+.035*sin(ang*71.+d.y*5.);
          float glow=exp(-max(d.y-band,0.)*6.-abs(min(d.y-band,0.))*37.);
          dark+=vec3(.012,.079,.071)*glow*curtain*(.5+.5*cos(ang-1.));
          dark+=vec3(.66,.79,1.)*stars(vec2(ang,el))*.81*smoothstep(.09,.37,d.y);
          sky=mix(dark,fogTint,.72*(1.-smoothstep(.005,.148,d.y)));
          sky+=vec3(.33,.56,1.)*(.084*exp(-dl*4.)+.24*exp(-dl*22.)+.35*exp(-dl*58.));
          float detail=.83+.10*sin(d.z*411.+sin(d.x*233.))*cos(d.y*265.);
          sky=mix(sky,vec3(.86,.93,1.)*detail+.135,disk);
        }
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }`}),s=new ge(new ue(1,32,16),o);s.renderOrder=20,s.frustumCulled=!1,e.add(s);let c=new nr(128,{generateMipmaps:!0,minFilter:at});t.env=c.texture,t.env.userData.shared=!0;let l=new er(.15,1100,c);function u(t=0){let s=ip[t];e.fog=new dt(s.fog,[.00365,.00451,.00372,.00515,.00528][t]),e.background=new N(s.fog),n.set(...s.dir).normalize(),i.color.set(s.sun),i.intensity=s.power,i.position.set(n.x,Math.max(.31,n.y),n.z).normalize().multiplyScalar(150),a.position.set(-n.x,.4,-n.z).multiplyScalar(80),r.color.set(s.top),r.intensity=s.fill,a.intensity=t===3?.42:.64;let c=o.uniforms;c.tint.value.set(s.tint),c.fogTint.value.set(s.fog),c.warm.value=[.63,.18,1.08,0,.08][t],c.night.value=+(t===3),c.twilight.value=+(t===4)}return u(0),{sun:n,set:u,sky:s,capture:l,cube:c}}var lp=ce.map(([,e])=>new N(e));function up(e,t,n,r,i){e.set(-n/r,t/r,t/i,n/i)}function dp(e,t,n,r,a=0){let o=e.carLight.value[t],c=e.headSpot.value[t],l=i(n),u=(r.x-o.x)*o.z+(r.z-o.y)*o.w,d=u>0,[f,p,m]=d?l.lamp:l.tailLamp,h=o.x-m*o.z-r.x,g=o.y-m*o.w-r.z,_=Math.sqrt(h*h+g*g),v=lp[a]??lp[0],y=(o.x-r.x)**2+(o.y-r.z)**2,b=s(.62,4.6,y)*(1-s(961,4225,y));e.coats.value[t].set(v.r,v.g,v.b,b);let x=(d?1:-1)*(u+m)/Math.max(.01,_),S=s(.01,.57,x)*(1-s(23,47,_));if(c.set(0,0,0,0),!S||r.y<=0)return;let C=r.y/(r.y+p);c.set(r.x+C*h,r.z+C*g,C*f,(d?1:-1)*S);let w=_/(r.y+p);up(e.headAxes.value[t],h/_,g/_,.086+C*.112+_*.006,.17+Math.min(2.4,.065*w+.012*w*_))}function fp(e,t,n,r,i,a){let o=t.y/(t.y+.53),s=t.x+(n.x-t.x-.28*n.z)*o,c=t.z+(n.y-t.z-.28*n.w)*o;if(a.set(0,0,0),i){e.iceX=s,e.iceZ=c;return}let l=e.iceX-s,u=e.iceZ-c;if(!(l*l+u*u<2.25))return;let d=r.elements;a.set(d[0]*l+d[8]*u,d[1]*l+d[9]*u,d[3]*l+d[11]*u)}var pp=class{constructor(){this.local=[],this.visible=[]}update(e,t,n,r){let i=this.local,a=this.visible;i.length=a.length=0;let o=n.position;n.updateMatrixWorld();let c=n.matrixWorldInverse.elements,l=n.projectionMatrix.elements,u=r.dusk.value;for(let n of e){let e=(n.x-t.x)**2+(n.z-t.z)**2;if(n.d2=e,i.length<3||e<i[2].d2){let t=Math.min(i.length,2);for(;t&&e<i[t-1].d2;)i[t]=i[t-1],t--;i[t]=n}if(u<=.2||o.y<=0)continue;let r=n.x-o.x,d=n.z-o.z,f=o.y/(n.h+o.y),p=f*r,m=f*d,h=-(c[2]*p-c[6]*o.y+c[10]*m);if(h<.01)continue;let g=l[0]*(c[0]*p-c[4]*o.y+c[8]*m)/h-l[8];if(Math.abs(g)>1.65)continue;let _=l[5]*(c[1]*p-c[5]*o.y+c[9]*m)/h-l[9],v=Math.sqrt(r*r+d*d),y=(1-s(.89,1.65,Math.abs(g)))*(1-s(.94,2.7,Math.abs(_)))*(1-s(56,165,v))/(1+157e-6*v*v+.16*g*g);if(!y||v<.02||a.length>=5&&y<=a[4].brightness)continue;n.brightness=y,n.range=v,n.project=f;let b=Math.min(a.length,4);for(;b&&y>a[b-1].brightness;)a[b]=a[b-1],b--;a[b]=n}for(let e=0;e<2;e++){let t=i[e],n=r.fixtures.value[e];t?n.set(t.x,t.h,t.z):n.set(0,120,0)}let d=a[4]?.brightness||0;r.towers.value=Math.min(4,a.length);for(let e=0;e<r.towers.value;e++){let t=a[e],n=t.range,i=t.project,c=t.x-o.x,l=t.z-o.z,u=n*i,f=t.brightness*s(0,.056,t.brightness-d);r.towerSpot.value[e].set(o.x+i*c,o.z+i*l,f,+!!t.cool),up(r.towerAxes.value[e],c/n,l/n,.073+.48*i+.016*u,.59+.173*u+Math.min(9,.057*u*n/(t.h+o.y)))}}};function mp(){return P(1024,1024,(e,t,n)=>{let r=o(432);e.fillStyle=`#7f0000`,e.fillRect(0,0,t,n);for(let i=0;i<14e3;i++){let i=r()*t,a=r()*n,o=r()**4*10+.7;e.fillStyle=`rgba(`+(r()<.54?255:0)+`,0,0,`+(.03+r()*.22)+`)`,e.fillRect(i,a,o*.5,o*.6)}e.lineCap=`round`;for(let i=0;i<178;i++){let i=r()*t,a=r()*n,o=r()*T,s=Math.cos(o),c=Math.sin(o),l=20+r()**2*234,u=(r()-.5)*l*.16,d=2+Math.floor(r()*6);for(let t=0;t<d;t++){let n=t*1.97+r()*1.84,o=r()*.56,d=Math.min(1,o+.16+r()*.71);e.beginPath();for(let t=0;t<7;t++){let f=o+(d-o)*t/6,p=n+u*f*f+.34*r();e.lineTo(i+s*f*l-c*p,a+c*f*l+s*p)}e.lineWidth=.54+r()*.76,e.strokeStyle=`rgba(178,255,0,`+(.11+r()*.52)+`)`,e.stroke()}}function i(t,n,a,o,s){for(let c=0;c<o;c++){let l=1-c/o,u=(3+r()*24)*Math.min(s,1.4);a+=(r()-.5)*.87;let d=Math.sin(a)*u,f=Math.cos(a)*u;e.beginPath(),e.moveTo(t,n),e.lineTo(t+d,n+f),e.lineWidth=.55+s*l*2.3,e.strokeStyle=`rgba(28,0,88,`+.59*l+`)`,e.stroke(),e.lineWidth=.41+s*l*.7,e.strokeStyle=`rgba(198,255,0,`+.82*l+`)`,e.stroke(),t+=d,n+=f,s>1&&r()<.32&&i(t,n,a+(r()<.5?-1:1)*(.61+r()),6,s*.42)}}for(let e=0;e<11;e++){let e=90+r()*(t-180),a=90+r()*(n-180),o=r()*T;i(e,a,o,12,1.62),i(e,a,o+Math.PI*.92,9,1.15),i(e,a,o+Math.PI*1.35,6,.83)}for(let i=0;i<108;i++){let i=r()*t,a=r()*n;for(let t=0;t<19;t++){let t=r()*T,n=r()**2*24,o=.36+1.98*r()**4;e.beginPath(),e.arc(i+Math.cos(t)*n,a+Math.sin(t)*n,o,0,T),e.fillStyle=`rgba(206,235,0,`+(.08+.45*r())+`)`,e.fill()}}for(let i=0;i<18;i++){let i=380+r()*1700,a=r()*T,o=r()*t+Math.cos(a)*i,s=r()*n+Math.sin(a)*i;for(let t=0;t<6;t++)e.beginPath(),e.arc(o,s,i+t*2.5,0,T),e.strokeStyle=`rgba(90,0,255,`+(.047+r()*.15)+`)`,e.lineWidth=1+r()*4,e.stroke()}},{srgb:!1,repeat:!0})}var hp=`
  uniform mat4 uMatrix;
  varying vec2 vUv;
  varying vec3 p;
  varying vec4 refl;
  void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    vUv=uv;
    refl=uMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,gp=`
  varying vec2 vUv;
  varying vec3 p;
  varying vec4 refl;
  uniform sampler2D scratches, snowNormal, heightTex, mirrorTex;
  uniform vec3 sun, snowColor,fogColor,sunTint;
  uniform float surface,mirrorPower,haze;
  ${mu}
  ${so}
  uniform vec3 poles, rink, fixtures[2];
  uniform float clock;

  
  uniform int towers;
  uniform float glints,held;
  uniform vec3 shifts[4];
  uniform vec4 coats[4],towerSpot[4],towerAxes[4],headSpot[4],headAxes[4];
  vec2 localSpot(vec2 d,vec4 axis){
    return vec2(dot(d,axis.xy),dot(d,axis.zw));
  }
  float filament(vec2 q){
    float r2=dot(q,q);
    float center=1./(1.+r2);
    return center*(.18+.82*center);
  }
  // A two-height approximation to the reflected floor pan and beltline.
  // On low settings the ice shader needs no second scene render. On other
  // tiers the same mask keeps a bright tower from shining through a car.
  vec4 chassisReflection(vec2 p, vec2 noise, out vec3 shift){
    shift=vec3(0.);
    vec4 body=vec4(0.);
    vec2 slope=(p-cameraPosition.xz)/max(.33,cameraPosition.y);
    vec2 low=p+.207*slope+.107*noise;
    vec2 high=p+.59*slope+.179*noise;
    for(int i=0;i<4;i++){
      if(i>=lightsOn)break;
      vec4 car=carLight[i];
      vec2 right=vec2(-car.w,car.z);
      vec2 d=low-car.xy;
      vec2 e=high-car.xy;
      vec2 bed=vec2(dot(d,right),dot(d,car.zw)+.28);
      vec2 belt=vec2(dot(e,right),dot(e,car.zw)+.28);
      vec2 engine=max(abs(bed)-vec2(.51,1.53),0.);
      vec2 skin=max(abs(belt)-vec2(.439,1.515),0.);
      float under=1.-smoothstep(.0,.59,dot(engine,engine));
      float panel=1.-smoothstep(.0,.73,dot(skin,skin));
      float visible=max(under,panel)*coats[i].w;
      if(visible>body.w){
        if(held>.5)shift=shifts[i]*smoothstep(.0,.54,visible);
        float paint=panel*(1.-.83*under);
        vec3 shade=vec3(.013,.022,.039)*(1.-.58*dusk);
        body=vec4(shade+coats[i].rgb*paint*(.64-.33*dusk),visible);
      }
    }
    return body;
  }
  vec3 iceGlints(vec2 p, vec2 flurry, float occlusion){
    vec3 light=vec3(0.);
    for(int i=0;i<4;i++){
      if(i>=towers)break;
      vec4 spot=towerSpot[i];
      vec2 d=localSpot(p-spot.xy,towerAxes[i])+flurry;
      float glare=filament(d);
      vec3 lamp=mix(vec3(1.,.61,.297),vec3(.64,.819,1.),spot.w);
      light+=mix(lamp,vec3(1.),glare*.46)*glare*spot.z*dusk*3.85;
    }
    light*=1.-.95*occlusion;
    for(int i=0;i<4;i++){
      if(i>=lightsOn)break;
      vec4 spot=headSpot[i];
      if(spot.w==0.)continue;
      vec4 ax=headAxes[i];
      vec2 d=localSpot(p-spot.xy,ax)+flurry*.83;
      vec2 space=localSpot(vec2(-carLight[i].w,carLight[i].z)*spot.z,ax);
      float streak=filament(d+space)+filament(d-space);
      vec4 bulb=beam[i];
      vec3 lit=spot.w>0.?
        mix(vec3(1.,.805,.571),vec3(.52,.815,1.),bulb.x)*bulb.y*(.73+1.65*dusk):
        vec3(1.,.029,.007)*(.183+.53*dusk+.96*bulb.z)+vec3(.89,.86,.635)*bulb.w;
      light+=lit*(abs(spot.w)*streak);
    }
    return light;
  }


  // Overlapping headlights can easily exceed the display's white point.
  // A smooth shoulder leaves the dark lake and the falloff of one beam
  // intact while preserving the colour and texture between two cars.
  vec3 exposeSnow(vec3 color){
    if(dusk<.5)return color;
    vec3 over=max(color-.46,vec3(0.));
    return color-over*over/(over+.54);
  }

  void main(){
    vec3 cam=cameraPosition-p;
    float dist=length(cam);
    vec3 eye=cam/max(.001,dist);
    vec2 q=p.xz;
    vec2 tiny=texture2D(snowNormal,q*.53).xy*2.-1.;
    vec2 n=texture2D(snowNormal,q*.0881).xy*2.-1.;
    float flake=texture2D(heightTex,q.yx*.066).r;
    float h=texture2D(heightTex,q*.0165).r;
    vec3 snowN=normalize(vec3(tiny.x*.76+n.x,1.,-(tiny.y*.76+n.y)));
    float lit=dot(sun,snowN)*.59+.748;
    vec3 diffuse=snowColor*(.95+.29*(flake-.47)+.24*(h-.55))*lit;
    float fog=1.-exp(-haze*haze*dist*dist);
    vec3 shade=1.-vec3(1.,.87,.68)*castShade(p);
    // Beyond the banks there is no exposed ice. Skip the mirror, cracks,
    // stud marks and specular work for the entire snow-covered lake.
    if(surface<.5){
      vec3 plain=diffuse*shade+lightSpill(p,snowN,1.)*(.72+.45*flake);
      gl_FragColor=vec4(mix(exposeSnow(plain),fogColor,fog),1.);
      #include <colorspace_fragment>
      return;
    }

    vec3 grain=texture2D(scratches,q*.082).rgb;
    vec3 micro=texture2D(scratches,mat2(.203,.174,-.174,.203)*q+vec2(.41,.09)).rgb;
    float edge=abs(vUv.x*2.-1.);
    float worn=texture2D(scratches,vUv*vec2(.92,1.26)).b;
    // Hoarfrost collects at the snowbank and in shallow hollows. A thin
    // film remains translucent. Packed tyre lanes expose the darker ice.
    float crust=.56*flake+.38*h+.045*grain.r+.03*micro.r+tiny.y*.21;
    float bank=smoothstep(.49,.99,edge);
    float powder=smoothstep(.458,.826,crust+.272*bank);
    if(surface>1.5)powder=smoothstep(.405,.804,crust)*.87;
    float outside=0.;
    if(surface>2.5) {
      vec2 margin=abs(q)-rink.xy+rink.z;
      outside=length(max(margin,vec2(0.)))+min(max(margin.x,margin.y),0.)-rink.z;
      powder=mix(.68*powder+grain.b*.045,1.,smoothstep(-3.6,.5,outside+flake*1.2));
    }
    if(surface<1.5)powder=max(powder,smoothstep(.87,1.,edge));
    float strata=clamp(.31+.77*(flake-.50)+.47*(h-.5)+.24*grain.b,.0,1.);
    vec2 tilt=n*(.034+strata*.061)+tiny*(.019+.048*strata);
    vec3 iceN=normalize(vec3(tilt.x,1.,tilt.y));
    vec3 base=snowColor*mix(vec3(.075,.15,.274),vec3(.504,.65,.811),strata);
    base*=1.+.54*(grain.r-.5)+.33*(micro.r-.5);
    float view=clamp(dot(eye,iceN),0.,1.);
    float fres=(1.-view)*(1.-view)*(1.-view);
    vec2 broken=tilt*14.4+(vec2(grain.r,micro.r)-.5)*1.19;
    vec4 hull=vec4(0.);
    vec3 shift=vec3(0.);
    if(glints>.5 && (mirrorPower<.5 || towers>0 || held>.5))
      hull=chassisReflection(q,broken,shift);
    vec3 reflection=fogColor;
    float polish=.504+.449*fres-.186*strata;
    if(mirrorPower>.5){
      vec2 st=(refl.xy+shift.xy)/max(refl.w+shift.z,.0001);
      // Ripple-free distortion fixed to the ice. Use the mip chain for
      // roughness instead of a separate full-screen blur on each frame.
      st+=(iceN.xz+vec2(micro.r-.5,grain.r-.5)*.034)*vec2(.286,.44);
      vec2 crop=min(st,1.-st);
      polish*=smoothstep(-.005,.033,min(crop.x,crop.y));
      float lod=1.58+powder*1.72+strata*3.07+.36*grain.r;
      reflection=textureLod(mirrorTex,clamp(st,.003,.997),lod).rgb;
    }
    vec3 R=reflect(-eye,iceN);
    float sunD=max(dot(R,sun),0.);
    float spec=pow(sunD,102.)*.47+pow(sunD,420.)*.86+pow(sunD,14.)*.136;
    // A translucent layer of air bubbles just below the polished
    // surface diffuses bright skylight through the streaks of old snow.
    float air=smoothstep(.24,.79,.44*strata+.37*flake+.19*h);
    float blueHour=smoothstep(.19,.69,dusk)*(1.-smoothstep(.71,.98,dusk));
    vec3 bloom=snowColor*(.09+.35*blueHour)*(.33+.94*air);
    vec3 ice=mix(base,reflection,polish*mirrorPower)+bloom*(.86-.54*fres);
    ice+=sunTint*spec*(.5+micro.r*.44)*(1.05-.53*strata);
    float highlights=(grain.g+.35*micro.g);
    ice+=vec3(.31,.41,.47)*highlights*(1.+spec*.65-.82*dusk);
    ice*=1.-.21*grain.b-.092*micro.b;
    if(surface<1.5) {
      // Bands follow the track. Pairs of ruts polish the ice, with a rim
      // of loose snow that breaks up across each side of the wheel path.
      float path=vUv.x+.097*sin(vUv.y*1.42)+.052*sin(vUv.y*.73+1.);
      float width=clamp(fwidth(path),.001,.058);
      float gap=abs(abs(path-.50)-.029)+.0019*tiny.x;
      float second=abs(abs(path-.624+.027*cos(vUv.y*2.1))-.031);
      float groove=min(gap,second);
      float rut=1.-smoothstep(.003,.013+width,groove);
      float lip=1.-smoothstep(.0,.006+width,abs(groove-.009));
      float sharp=1.-smoothstep(.002,.025,width);
      ice*=1.-.24*worn-(.098*rut-.054*lip)*sharp*(.43+grain.r);
      powder=clamp(powder*(1.-.38*rut*sharp)+lip*sharp*(.006+.041*flake),0.,1.);
    }
    if(surface>2.5){
      // Polished wheel paths, with separate braking patches and arcs.
      float radial=length(vec2(abs(q.x)-116.,q.y+1.));
      float r=radial+.54*sin(q.x*.25)+.29*sin(q.y*.41);
      float lane=1.-smoothstep(3.,12.,abs(r-32.));
      float skid=1.-smoothstep(.09,.38,abs(mod(r+.11*grain.r,1.51)-.75));
      float straight=1.-smoothstep(.1,.24,abs(mod(q.x+q.y*.021+grain.b*.042,1.516)-.75));
      float chute=(1.-smoothstep(7.,12.,abs(q.x)))*smoothstep(45.,94.,q.y);
      ice*=1.-(lane*(.09+.19*skid)+chute*.21*straight)*(.68+.55*flake);
      powder*=1.-lane*.53-.31*chute;
    }
    vec3 finalColor=mix(ice,diffuse*(1.+.139*blueHour),powder*mix(.87,1.,powder));
    if(surface>2.5){
      float foot=mod(q.x+11.,22.)-11.;
      float pool=length(vec2(foot,(q.y-136.)*.68));
      float lamp=1.-smoothstep(2.,18.,pool);
      vec2 tower=vec2(abs(q.x)-13.,q.y-96.);
      lamp+=1.-smoothstep(0.,15.,length(tower));
      lamp+=exp(-.4*abs(tower.x+iceN.x*14.))*exp(-.065*abs(tower.y))*(.6+grain.r);
      finalColor+=vec3(1.,.67,.32)*poles.z*lamp*(.67+.32*flake);
    }
    if(surface>.5 && surface<1.5){
      // Pole positions are periodic along the centreline. Their soft spill and
      // long, broken highlights need no per-pole lighting or extra render pass.
      float s=vUv.y*24.+6.;
      float ds=mod(s+poles.x*.5,poles.x)-poles.x*.5;
      float dx=(1.-edge)*poles.y;
      float pool=1.-smoothstep(1.,13.2,length(vec2(ds,(dx-2.)*1.06)));
      float glint=exp(-abs(ds)*.12)*exp(-abs(dx-2.+n.x*3.1)*.82)*(.32+grain.r+.33*grain.g);
      finalColor+=vec3(1.,.69,.37)*poles.z*(pool*.28+glint);
      float lip=1.-smoothstep(.0,2.13,dx-1.6+tiny.x*.55);
      finalColor*=1.-.29*lip;
    }
    finalColor*=shade;
    if(glints>.5){
      float gloss=hull.w*(1.-.91*powder);
      finalColor=mix(finalColor,hull.rgb,gloss*mix(.481+.24*fres,.09,mirrorPower));
      vec3 gleam=iceGlints(q,broken,hull.w);
      finalColor+=gleam*(.27+.89*grain.r+.53*micro.r)*(1.-.91*powder);
    }
    vec3 litPool=lightSpill(vec3(q.x+.039*tiny.x, p.y,q.y+.039*tiny.y),iceN,1.);
    finalColor+=litPool*(.246+.57*grain.r+.52*powder+.47*highlights+.315*flake);
    gl_FragColor=vec4(mix(exposeSnow(finalColor),fogColor,fog),1.);
    #include <colorspace_fragment>
  }`;function _p(e,t,n,r){e.scratches=mp(),e.scratches.anisotropy=1,e.scratches.userData.shared=!0,e.poles={value:[new M(0,120,0),new M(0,120,0)]};let i={clock:{value:0},fixtures:e.poles,scratches:{value:e.scratches},snowNormal:{value:e.normal},heightTex:{value:e.disp},mirrorTex:{value:n.rt.texture},uMatrix:{value:n.matrix},sun:{value:t.sun},surface:{value:0},snowColor:{value:new N},fogColor:{value:new N},sunTint:{value:new N},haze:{value:.003},...function(){let e=()=>Array.from({length:4},()=>new _n);return{carLight:{value:e()},beam:{value:e()},blocker:{value:e()},lightsOn:{value:0},dusk:{value:0}}}(),...function(){let e=()=>({value:Array.from({length:4},()=>new _n)});return{coats:e(),shifts:{value:Array.from({length:4},()=>new M)},held:{value:0},headSpot:e(),headAxes:e(),towerSpot:e(),towerAxes:e(),towers:{value:0},glints:{value:1}}}(),...e.sunShadow.uniforms,poles:{value:new M},rink:{value:new M},mirrorPower:{value:1}};e.ice=i;let a=new ht({uniforms:i,vertexShader:hp,fragmentShader:gp,side:2}),o=new ht({uniforms:{...i,surface:{value:1}},vertexShader:hp,fragmentShader:gp,side:2}),s=new ge(new ft(1700,1700),a);s.rotation.x=-Math.PI/2,s.renderOrder=8,r.add(s);let c=new ge(new rn,o);return c.renderOrder=7,r.add(c),{road:c,ground:s,set:function(e,t,n){let a=ip[t],l=e.arena&&!n;if(i.surface.value=n?2:l?3:0,l&&i.rink.value.set(e.width/2,e.depth/2,e.radius),s.position.set(n?0:e.cx,n||l?0:-.064,n?0:e.cz),i.snowColor.value.set(a.snow),i.fogColor.value.set(a.fog),i.haze.value=r.fog.density,i.sunTint.value.set(a.sun).multiplyScalar(t===3?.34:1),i.dusk.value=[.18,0,.38,1,.68][t],i.lightsOn.value=i.towers.value=0,i.poles.value.set(e.spacing*(t>=3?1:2),e.half+1.72,[.024,.024,.105,.276,.183][t]),c.visible=!n&&!l,c.visible){let t=new F(o),n=(t,n)=>{let r=e.at(t*e.ds,(e.half+1.72)*n);return[r.x,0,r.z]};for(let r=0;r<e.n;r++){let i=r*e.ds/24,a=(r+1)*e.ds/24;t.quad(n(r,-1),n(r,1),n(r+1,1),n(r+1,-1),0xffffff,[[0,i],[1,i],[1,a],[0,a]])}c.geometry.dispose(),c.geometry=t.make()}},light:function(e,t,r,a=0){fu(i,a,e,t.cfg,t.center),dp(i,a,t.cfg.model,r.position,t.cfg.paint),(t.swing?.stripped||t.swing?.separation)&&(i.lightsOn.value=0),n.enabled&&fp(t,r.position,i.carLight.value[a],n.matrix,!i.held.value,i.shifts.value[a])},uniforms:i}}var em=class{constructor(e,t){this.renderer=e,this.scene=t,this.rt=new ar(512,256,{minFilter:at,generateMipmaps:!0}),this.cam=new et,this.matrix=new ct,this.dir=new M,this.enabled=!0,this.restore=[],this.dirty=!0}resize(e,t,n){let r=Math.min(1,(n?1024:560)/Math.max(e,t)),i=Math.max(2,Math.round(e*r)),a=Math.max(2,Math.round(t*r));(this.rt.width!==i||this.rt.height!==a)&&(this.rt.setSize(i,a),this.dirty=!0)}draw(e,t,n){if(!this.enabled)return;let r=this.cam,i=this.dir;r.position.copy(e.position),r.position.y*=-1,e.getWorldDirection(i),i.y*=-1,r.up.set(0,1,0).applyQuaternion(e.quaternion),r.up.y*=-1,r.lookAt(i.add(r.position)),r.projectionMatrix.copy(e.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix.multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let a=this.restore,o=this.renderer.getRenderTarget();for(let e of t)e?.visible&&(a.push(e),e.visible=!1);n?.visible&&(a.push(n),n.visible=!1);try{this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,r),this.dirty=!1}finally{this.renderer.setRenderTarget(o);for(let e of a)e.visible=!0;a.length=0}}};function tm(e,t,n,r=1,i=1){let a=[[-.48,-.085],[-.16,.017],[.08,.124],[.31,.38],[.58,.595],[1.02,.69],[1.58,.55],[2.13,.31],[3.32,.123],[4.95,-.118]],s=t.length-1,c=a.length,l=e.p.length/3,u=o(198+Math.round(t[0].rx*30)),d=new me(1,0),f=[];for(let o=0;o<s;o++){let d=t[o],p=(.78+n()*.23+.145*Math.sin(d.s*.56)+.09*Math.sin(d.s*.204))*r;for(let t=0;t<c;t++){let[r,u]=a[t],f=(r+(n()-.5)*.228)*i;e.p.push(d.x+f*d.rx,u*p*(.88+.21*n()),d.z+f*d.rz);let m=.885+.13*n();if(e.col.push(m,m,m),e.uv.push(0,0),t<c-1){let n=l+o*c+t,r=l+(o+1)%s*c+t;e.idx.push(n,r,n+1,r,r+1,n+1)}}if(u()<(s>300?.29:.56)){let e=1+Math.floor(u()*5);for(let t=0;t<e;t++){let e=u()*.78-.63,t=u()*1.27-.63,n=.046+u()**2*.151;f.push([d.x+e*d.rx-t*d.rz,Math.max(0,e*.49)+.02,d.z+e*d.rz+t*d.rx,n])}}}let p=(t,n)=>new M().fromArray(e.p,(l+(t+s)%s*c+n)*3),m=e.opticalIndices??(e.opticalIndices=[]),h=s>500?3:2,g=[0,3,5,7,9];for(let e=0;e<s;e+=h){let t=l+e*c,n=l+(e+h>=s?0:e+h)*c;for(let e=1;e<g.length;e++){let r=g[e-1],i=g[e];m.push(t+r,n+r,t+i,n+r,n+i,t+i)}}for(let t=0;t<s;t++)for(let n=0;n<c;n++){let r=p(t+1,n).sub(p(t-1,n)),i=p(t,Math.min(c-1,n+1)).sub(p(t,Math.max(0,n-1))),a=r.cross(i).normalize();a.y<0&&a.negate(),e.n.push(a.x,a.y,a.z)}for(let[t,n,r,i]of f)e.add(d,0xfafcff,t,n,r,[.37,u()*6.28,0],new M(1.2*i,.66*i,i));d.dispose()}var nm=5,rm=class{constructor(e){this.position=e.attributes.position,this.pressure=e.attributes.uv.setUsage(cr),this.pressure.array.fill(0),this.cells=new Map,this.changed=!1;let t=this.position;for(let e=0;e<t.count;e++){if(t.getY(e)<-.045)continue;let n=Math.floor(t.getX(e)/nm)*2048+Math.floor(t.getZ(e)/nm),r=this.cells.get(n);r||this.cells.set(n,r=[]),r.push(e)}}clear(){this.changed&&(this.pressure.array.fill(0),this.pressure.clearUpdateRanges(),this.pressure.needsUpdate=!0,this.changed=!1)}press(e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=e.spec?.bodyOffset||0,i=e.x-t*r,a=e.z+n*r,o=this.position,c=this.pressure,l=0,u=0,d=0;for(let r=Math.floor((i-3.12)/nm);r<=Math.floor((i+3.12)/nm);r++)for(let f=Math.floor((a-3.12)/nm);f<=Math.floor((a+3.12)/nm);f++){let p=this.cells.get(r*2048+f);if(!p)continue;let m=1/0,h=-1;for(let r of p){let f=o.getX(r)-i,p=o.getZ(r)-a,g=Math.abs(f*t-p*n)-.5*(e.spec?.bodyLength??4.13),_=Math.abs(f*n+p*t)-.832,v=Math.max(g,_);if(v>.57)continue;let y=1-s(-.13,.34,v),b=1-s(0,.29,Math.abs(v-.28));if(y<=c.getX(r)+.004&&b<=c.getY(r)+.008)continue;let x=(y-c.getX(r))*Math.min(1,o.getY(r)*6);x>l&&(l=x,u=o.getX(r),d=o.getZ(r)),c.setXY(r,Math.max(y,c.getX(r)),Math.max(b,c.getY(r))),m=Math.min(m,r),h=r}h>=m&&(c.addUpdateRange(m*2,(h-m+1)*2),c.needsUpdate=!0,this.changed=!0)}return l>.042?{x:u,z:d,strength:l}:null}},im=1385017,am=4477286,om=0xeff6ff,sm=0xf64412,cm=0xffcf7a,lm=2542018,um=1845300,dm=[`БОЛЬШОЙ  ЛЁД`,`СТОЯНКА`,`ЗМЕЙКА`,`КАФЕ  •  ЧАЙ`,`ТЁПЛЫЙ БОКС`,`ОЗЕРО БАЛТЫМ`];function fm(){return P(1024,1024,(e,t,n)=>{for(let[n,r]of dm.entries()){let i=n*124;e.fillStyle=n===1?`#1360ab`:n===2?`#116768`:`#101e35`,e.fillRect(0,i,t,124),e.fillStyle=`#ff5819`,e.fillRect(0,i,9,124),e.fillRect(t-9,i,9,124);for(let n of[-1,1]){e.save(),e.translate(t/2+n*445,i),e.transform(1,0,-.32,1,0,0);for(let t=0;t<3;t++)e.fillStyle=t%2?`#ff7545`:`#fa4211`,e.fillRect(32*t-23,9,19,106);e.restore()}e.font=`88px "Russo One", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fafaff`,e.fillText(r,512,i+68,740)}e.clearRect(0,744,t,280),e.font=`94px "Russo One", sans-serif`,e.fillStyle=`#e0f1fc`;for(let t=0;t<te.length;t++)e.fillText(String(t+1).padStart(2,`0`),(t%10+.5)*102,817+Math.floor(t/10)*134,96)})}function pm(e){let t=new F(I({map:fm(),alphaTest:.46}));return{text:function(e,n,r,i,a,o,s=1,c=0){let l=(e,t)=>[n+Math.cos(c)*e*s*a,r+t*o,i+Math.sin(c)*e*s*a],u=1-(e*124+2)/1024,d=u-.1171875;t.quad(l(-.5,-.5),l(.5,-.5),l(.5,.5),l(-.5,.5),0xffffff,[[0,d],[1,d],[1,u],[0,u]])},number:function(e,n){let r=e%10*102/1024,i=1-(752+Math.floor(e/10)*134)/1024,a=.116,o=100/1024;t.quad(n(-.7,-3.06),n(.7,-3.06),n(.7,-4.4),n(-.7,-4.4),0xb6cede,[[r,i-a],[r+o,i-a],[r+o,i],[r,i]])},finish:()=>t.finish(e.root)}}function mm(e){let{plain:t,root:n}=e,r=new F(I({toneMapped:!1})),i=[];for(let e of[0,-13,13,-51.4,51.4]){let n=Math.abs(e)>25,a=n?4.52:5.28,o=96+(n?2:0)+.4;if(e===0)for(let e of[-1,1])t.box(e*1.24,5.79,o-.22,.125,.72,.12,am);t.box(e,a,o,3.98,1.02,.29,um,null,.094),t.box(e,a+.53,o,4.04,.084,.58,om);for(let n=0;n<4;n++){let s=e+.94*(n-1.5);t.pipe([s,a,o+.135],[s,a,o+.29],.414,396564,18),t.pipe([s,a,o+.29],[s,a,o+.33],.378,am,18);let c=r.p.length/3;r.pipe([s,a,o+.325],[s,a,o+.348],.334,um,20);let l=r.p.length/3;r.pipe([s,a,o+.347],[s,a,o+.366],.25,am,16),i.push({start:c,inner:l,end:r.p.length/3,k:n})}}let a=r.finish(n).geometry.attributes.color,o=-1;n.userData.signal=e=>{if(e!==o){o=e;for(let{start:t,inner:n,end:r,k:o}of i)for(let i=t;i<r;i++){let t=i>=n;o>=e?a.setXYZ(i,.019,.025,t?.06:.034):e===5?a.setXYZ(i,t?.31:.003,1,t?.6:.28):a.setXYZ(i,1,t?.13:.012,t?.04:.001)}a.needsUpdate=!0}},n.userData.signal(0)}function hm(e,t){let{plain:n,lit:r,shade:i,tires:a,flag:o,lamp:s}=e;for(let e of O){let t=e.x,c=e.z;i(t,c,3.8,3);let l=Math.abs(t)===13;if(a(t,c,l?2.15:1.85),o(t,c,t<0?.31:2.85,l?1.08:1.37,t<0?0:1),!l)s(t,c,8.8);else{for(let e of[-1,1])n.pipe([t+.28*e,.6,c],[t+.28*e,6.61,c],.085,im,7);for(let e=0;e<8;e++)n.pipe([t+(e%2?.28:-.28),1.32+.63*e,c],[t-(e%2?.28:-.28),1.95+.63*e,c],.052,am,6);for(let e=0;e<3;e++)r.box(t,2.04+.38*e,c,.73,.194,.742,e%2?om:sm);for(let e of[-1,1])n.pipe([t,5.25,c],[t-Math.sign(t)*2.84,6.45,c+e*.295],.081,am),r.box(t,6.18,c+.38*e,.833,.206,.257,cm)}}for(let e of[-1,1]){n.pipe([-13.48,6.54,96+e*.28],[13.48,6.54,96+e*.28],.126,am),n.pipe([-13.48,7.48,96+e*.28],[13.48,7.48,96+e*.28],.093,am);for(let t=0;t<26;t++)n.pipe([-13+t,6.58+t%2*.9,96+e*.28],[-12+t,7.48-t%2*.9,96+e*.28],.048,am,5);t.text(e>0?0:1,0,6.95,96+e*.425,15.9,2.07,e);for(let t of[-1,1])for(let n=0;n<4;n++)r.box(t*(8.58+.55*n),6.49,96+e*.318,.34,.18,.18,e>0?lm:cm)}n.box(0,6.95,96,16.03,2.142,.8,im),n.box(0,8.04,96,16.06,.115,.858,om);let c=(e,t,i,a,o)=>{let s=Math.ceil(Math.hypot(i-e,a-t)/1.06),c=n=>[e+(i-e)*n,o-4*n*(1-n)*1.02,t+(a-t)*n];for(let e=0;e<s;e++){let t=c(e/s),i=c((e+1)/s);n.pipe(t,i,.021,um,4),n.box(t[0],t[1]-.077,t[2],.056,.15,.056,um),r.pipe([t[0],t[1]-.092,t[2]],[t[0],t[1]-.276,t[2]],.078,e%7?cm:0xff7644,6,.064)}};for(let e of[-1,1])c(13*e,96,52*e,98,6.41);for(let e=-3;e<=3;e++){let t=e*22;s(t,141,8.83),e<3&&c(t,141,t+22,141,6.8),Math.abs(e)<3&&(o(t-2,140.69,.16,1.35,e%2?1:0),o(t+2,140.69,3.05,1.35,e%2?0:1))}for(let e of[-1,1]){let i=e*11;n.box(i,1.79,146,16.6,3.72,6.55,e<0?7751482:3226965),n.box(i,3.67,146,17.39,.27,7.45,um),n.box(i,3.9,146,17.48,.257,7.46,om,null,.105);for(let t=-2;t<=2;t++){let a=i+3.17*t;if(e>0){n.box(a,1.34,142.68,2.94,2.94,.088,6911113);for(let e=0;e<6;e++)n.box(a,.266+.423*e,142.614,2.94,.032,.04,am)}n.box(a,1.97,142.566,2.8,1.3,.058,um);for(let e=-1;e<=1;e++)r.box(a+.886*e,1.97,142.519,.82,1.06,.066,e?0xffcd74:0xffe7a3);r.box(a,3.33,142.2,2.68,.078,.228,cm)}n.box(i,4.63,143.67,10.08,1.38,.44,im),t.text(e<0?3:4,i,4.63,143.427,10,1.29,-1);for(let t=0;t<3;t++){let i=e*(28+t*9);n.box(i,1.046,147,5,.173,2.19,im),r.box(i,1.27,145.98,4.8,.22,.19,e>0?lm:sm),n.box(i,2.587,147,6.37,.237,4.21,e>0?im:sm),n.box(i,2.751,147,6.37,.112,4.21,om);for(let e of[-1,1])for(let t of[-1,1])n.box(i+e*2.7,1.25,147+1.73*t,.065,2.51,.076,um)}}}function gm(e,t,n){let r=new F(ri({transparent:!0,depthWrite:!1,opacity:.52,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));r.mat.forceSinglePass=!0,hu(r.mat,n.ice);function i(e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);return(r,i)=>[e.x+r*n-i*t,.011,e.z+r*t+i*n]}let a=(e,t,n,i,a,o)=>r.quad(e(t,n),e(t+i,n),e(t+i,n+a),e(t,n+a),o);for(let[e,n]of te.entries()){let r=i(n);for(let e of[-1,1])a(r,e*1.701-.063,-2.77,.126,5.78,om),a(r,e===1?.8:-1.77,-2.85,.97,.184,lm);a(r,-1.764,2.76,3.52,.164,om),t.number(e,r)}for(let e of[0,-32,32]){let t=i({x:e,z:95,yaw:0});for(let e=0;e<3;e++)for(let n of[-1,1]){let i=6+e*2.41;r.quad(t(0,i),t(2.71*n,i+1.43),t(2.71*n,i+2.17),t(0,i+.75),e===0?sm:om)}}for(let e of[-1,1])for(let t=0;t<5;t++)a(i({x:0,z:0,yaw:0}),e*6.113-.113,40+t*9,.226,3.7,om);function o(e,t,n,i,a,o){let s=(t,n)=>[e.x+Math.cos(t)*n,.008,e.z+Math.sin(t)*n];r.quad(s(n,t),s(n,t+a),s(i,t+a),s(i,t),o)}for(let e of C)for(let t=0;t<128;t++){let n=T/128;for(let r of[e.r-8,e.r+8])o(e,r,t*n,(t+.77)*n,.265,t%8<2?sm:om);t%2==0&&o(e,e.r,t*n,(t+1)*n,.21,om),o(e,4,t*n,(t+1)*n,.87,t%16>=8?sm:om)}for(let e of S)for(let t=0;t<24;t++)o(e,1.04,t*T/24,(t+1)*T/24,.215,t%8<4?om:lm);r.finish(e.root,{renderOrder:12})}function _m(e,t,n){let r=o(17012),{plain:i,lit:a,flag:s,tires:c,stake:l,lamp:u,hills:d,shade:f,cone:p}=t,m=pm(t),h=[];for(let t=0;t<=e.n*2;t++){let n=t*e.ds/2;h.push({...e.edge(n),s:n})}tm(d,h,r,1.25);let g=Math.ceil(e.length/10);for(let t=0;t<g;t++){let n=e.at(e.length*t/g,.34);l(n.x,n.z,1.56,t%5?0xe24a16:2591672),t%4==1&&p(n.x,n.z,1.3);let r=e.at(e.length*t/g,1.95);r.z>136&&Math.abs(r.x)<82||(t%5==0&&u(r.x,r.z,8.4),t%7==1&&s(r.x,r.z,r.yaw-1.35,1.61,t%2))}for(let e of C){let{x:t,z:n}=e;f(t,n,6,6);for(let e=0;e<6;e++)c(t+Math.cos(e*T/6)*.84,n+Math.sin(e*T/6)*.84,1.26);u(t,n,7.6),s(t+.66,n,0,1.25,t<0?0:1),s(t-.66,n,Math.PI,1.25,t>0?0:1)}t.markers.push(...S);for(let e of[-95,0,95]){let t=-141;i.box(e,3.88,t,14.2,2.31,.34,im);for(let n of[-1,1])i.box(e+n*5,.97,t,.28,4.5,.28,am);m.text(e===0?2:5,e,3.88,-140.803,14,2.19),a.box(e,2.667,-140.94,14,.078,.13,lm)}return gm(t,m,n),hm(t,m),mm(t),m.finish(),t.finish()}function eh(e,t,n){if(!t.length)return;let r=[],i=[],a=[];for(let{x:e,z:n,h:o}of t)for(let t=0;t<2;t++){let s=r.length/3;for(let[a,s]of[[-1,0],[1,0],[1,1],[-1,1]])r.push(e,o,n),i.push(a,s,t);a.push(s,s+1,s+2,s+2,s+3,s)}let o=new rn;o.setAttribute(`position`,new ur(r,3)),o.setAttribute(`corner`,new ur(i,3)),o.setIndex(a);let s=new ht({transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,uniforms:{dusk:n.dusk,clock:n.clock},vertexShader:`
      attribute vec3 corner;
      uniform float dusk;
      varying vec2 st;
      varying vec3 power;
      void main() {
        vec3 ray=cameraPosition-position;
        float range=length(ray);
        float light=smoothstep(.0,.58,dusk)*(1.-smoothstep(66.,239.,range));
        float height=corner.y;
        float spread=1.+.0035*range;
        vec4 mv;
        if(corner.z<.5) {
          st=vec2(corner.x,2.*height-1.);
          mv=viewMatrix*vec4(position,1.);
          mv.xy+=vec2(8.,6.)*spread*st;
          mv.z+=min(.82,range*.05);
        } else {
          st=corner.xy;
          vec2 right=vec2(ray.z,-ray.x)/max(.01,length(ray.xz));
          vec3 p=position;
          p.xz+=right*corner.x*mix(5.9,1.04,height);
          p.y=mix(.018,position.y-.11,height);
          mv=viewMatrix*vec4(p,1.);
          light*=1.-smoothstep(37.,104.,range);
        }
        power=vec3(light,corner.z,dot(position.xz,vec2(.65,.173)));
        gl_Position=projectionMatrix*mv;
        if(light<.001)gl_Position=vec4(-2.,0.,0.,1.);
      }`,fragmentShader:`
      uniform float clock;
      varying vec2 st;
      varying vec3 power;
      void main() {
        float a;
        if(power.y<.5) {
          vec2 q=st*vec2(1.33,1.);
          float r2=dot(q,q);
          float core=.86/(1.+r2*1300.);
          float haze=.32/(1.+r2*11.);
          float streak=.26/(1.+abs(st.y)*169.)*(1.-smoothstep(.04,.91,abs(st.x)));
          a=(core+haze)*(1.-smoothstep(.17,1.,r2))+streak;
        } else {
          float eddy=sin(st.x*4.1+st.y*3.3+power.z-clock*.49);
          float side=1.-smoothstep(.02,.98,abs(st.x+.036*eddy));
          float fall=smoothstep(.0,.26,st.y)*(.46+st.y*.49);
          a=side*side*fall*(.131+.025*eddy);
        }
        vec3 amber=mix(vec3(1.,.73,.43),vec3(1.,.93,.79),smoothstep(.08,.8,a));
        gl_FragColor=vec4(amber,a*power.x);
      }`}),c=new ge(o,s);return c.frustumCulled=!1,c.renderOrder=4,e.add(c),c}function th(e,t,n=S){let r=new F(hu(ri(),t.ice)),i=n.map(({x:t,z:n,scale:i})=>{let a=r.p.length/3,o=i||1,s=i?.068*o:.086,c=i?.141*o:.188,l=i?.144*o:.211,u=i?.04*o:.046,d=i?.35*o:.595;e.shade(t,n,d*2.44,d*2.15),e.plain.box(t,s*.56,n,d,s,d,1580585);for(let e=0;e<(i?3:4);e++){let a=l-e*u;r.pipe([t,s+e*c,n],[t,s+(e+1)*c,n],a,(e+ +!!i)%2?0xff4211:0xfff6e7,i?8:10,a-u)}return{x:t,z:n,base:s,start:a,end:r.p.length/3,lean:0,velocity:0,dx:0,dz:1}}),a=oo(r.finish(e.root)),{position:o,normal:s}=a.geometry.attributes;o.setUsage(cr),s.setUsage(cr);let c=o.array.slice(),u=s.array.slice();a.geometry.boundingSphere.radius+=1;function d(e,t){let n=e.x-t.x,r=e.z-t.z;if(Math.abs(n)>3||Math.abs(r)>3)return!1;let i=Math.sin(t.yaw),a=Math.cos(t.yaw),o=n*i-r*a+(t.spec?.bodyOffset||0),s=n*a+r*i;if(Math.abs(o)>(t.spec?.bodyLength||4.14)*.5+.13||Math.abs(s)>.98)return!1;if(e.lean<.15){let n=Math.hypot(t.vx,t.vz);e.dx=n>.4?t.vx/n:i,e.dz=n>.4?t.vz/n:-a,e.velocity=Math.max(e.velocity,Math.min(31,9+n))}return!0}function f(e,t,n,r,i){let a=n[r*3],o=n[r*3+1],s=n[r*3+2];i&&(a-=e.x,o-=e.base,s-=e.z);let c=a*e.dx+s*e.dz,l=Math.sin(e.lean),u=Math.cos(e.lean),d=c*(u-1)+o*l;a+=d*e.dx,s+=d*e.dz,o=o*u-c*l,i&&(a+=e.x,o=Math.max(.024,o+e.base),s+=e.z),t.setXYZ(r,a,o,s)}return(e,t,n,r)=>{let a=!1;for(let p of i){let i=p.lean,m=d(p,t);for(let e=0;!m&&e<n.length;e++)m=d(p,n[e]);if(r&&(p.lean=m?1.48:0,p.velocity=0),!m&&!i&&p.lean===0)continue;let h=m?1.48:0,g=Math.ceil(e*120);for(let t=0;t<g;t++){let t=e/g;p.velocity+=((h-p.lean)*(m?1150:138)-p.velocity*(m?46:11))*t,p.lean=l(p.lean+p.velocity*t,-.38,1.52)}if(!m&&Math.abs(p.lean)<.003&&Math.abs(p.velocity)<.025&&(p.lean=p.velocity=0),i!==p.lean){a=!0;for(let e=p.start;e<p.end;e++)f(p,o,c,e,!0),f(p,s,u,e,!1);o.addUpdateRange(p.start*3,(p.end-p.start)*3),s.addUpdateRange(p.start*3,(p.end-p.start)*3)}}a&&(o.needsUpdate=s.needsUpdate=!0)}}function nh(e){let t=[];for(let n=2;n<e.gates;n+=2){let r=(n-.12)*e.spacing,i=e.at(r),a=Math.sign((i.x-e.cx)*Math.cos(i.yaw)+(i.z-e.cz)*Math.sin(i.yaw))||1;for(let i of[a,-a]){let a=e.at(r,i*(e.half+15+n*11%16));if(Math.hypot(a.x-e.cx,a.z-e.cz)>181)continue;let o=e.nearest(a.x,a.z);if(!(o.s<34||e.length-o.s<18)&&!(Math.hypot(a.x-o.x,a.z-o.z)<e.half+13)&&!t.some(({x:e,z:t})=>Math.hypot(a.x-e,a.z-t)<63)){t.push({...a,side:i});break}}}return t}function rh(e,{plain:t,lit:n,shade:r},i){let a=2371652,o=0xf6f3e7,s=7701130;for(let[c,l]of nh(e).entries()){let{x:e,z:u,yaw:d,side:f}=l,p=Math.cos(d),m=Math.sin(d),h=(t,n,r)=>[e+t*m+r*p*f,n-.061,u-t*p+r*m*f],g=(e,n,r,i)=>t.pipe(h(...e),h(...n),r,i,5),_=(e,n,r,i,a,o,s)=>t.box(...h(e,n,r),o,a,i,s,[0,-d,0]),v=(e,t,n,i)=>{let[a,,o]=h(e,0,t);r(a,o,n,i,-.051)};function y(e,r,c,l){let u=(t,n,i)=>h(e+t*c,n*c,r+i*c),d=1.44,f=[[-1.44,-1.44],[d,-1.44],[d,d],[-1.44,d]],p=u(0,2.57,0);v(e,r,6.25*c,6*c);for(let e=0;e<4;e++){let[r,d]=f[e],[m,h]=f[(e+1)%4],g=(e,t,n)=>u((r+(m-r)*e)*n,t,(d+(h-d)*e)*n);t.quad(g(0,0,1.13),g(1,0,1.13),g(1,.24,1),g(0,.24,1),a),t.quad(g(0,.24,1),g(1,.24,1),g(1,.54,.98),g(0,.54,.98),l);let _=g(.5,1.33,1.079),v=[g(0,.54,.98),g(1,.54,.98),g(1,2.04,.858),g(0,2.04,.858)];for(let e=0;e<4;e++){let n=v[(e+1)%4];t.tri(v[e],n,_,e%2?o:0xd8e0e5),t.pipe(v[e],_,.013*c,s,4)}let y=g(0,2.17,.795),b=g(1,2.17,.795);t.quad(v[3],v[2],b,y,l),t.tri(y,b,p,0xe9eff2),t.pipe(g(0,2.04,.858),g(0,.02,1.68),.011,a,4),t.pipe(g(0,.23,1),g(0,2.04,.858),.023*c,l,5);let x=(e,t,n,r,i)=>e.quad(g(.5-t,n,1.099),g(.5+t,n,1.099),g(.5+t,r,1.059),g(.5-t,r,1.059),i);x(t,.161,1.28,1.78,a),x(n,.136,1.329,1.74,i>=3?0xffba5e:i===2?0xffd99a:8886435)}let m=u(-.7,2.32,.65);t.pipe(m,u(-.7,3.09,.65),.056*c,a,6),t.pipe(u(-.7,3.015,.65),u(-.7,3.13,.65),.115*c,s,6)}let b=[0xee581f,1867920,0xf3a726,2318492][c%4];y(0,0,1,b),c%2||y(-4.47,2.44,.78,2713492),v(3.61,.41,2.81,2.54),_(3.61,.117,.41,1.82,.207,.66,a),_(3.36,.351,.41,.67,.36,.48,b),_(3.36,.557,.41,.69,.08,.51,o);for(let e of[-1,1])g([4.51,.125,.41+e*.29],[5.67,.014,.64],.016,s),g([2.76,.218,.41+e*.23],[3.66,1.21,.41+e*.31],.014,a);g([2.93,0,-1.06],[2.93,1.68,-1.06],.028,s);for(let e=0;e<9;e++)g([2.84,.063*e,-1.06],[3.02,.063*e+.046,-1.06],.038,2255522);g([2.93,1.36,-1.06],[3.21,1.36,-1.06],.017,a),g([3.21,1.31,-1.06],[3.21,1.5,-1.06],.031,b);let x=c%2?6058841:2641015;v(-2.84,-1.56,2.26,1.65),_(-2.84,.22,-1.52,.49,.45,.39,a);for(let e of[-1,1]){let t=-2.84+e*.13;g([t,.48,-1.51],[t,.45,-1.86],.109,x),g([t,.45,-1.86],[t,.09,-1.95],.101,a),_(t,.065,-2.027,.176,.142,.325,a),g([t,.958,-1.59],[t,.693,-1.946],.089,x)}g([-2.84,.51,-1.52],[-2.84,1.004,-1.651],.233,x),g([-2.84,1.014,-1.67],[-2.84,1.219,-1.727],.152,a),g([-2.84,1.179,-1.71],[-2.84,1.277,-1.72],.153,b),g([-2.706,.73,-1.94],[-2.6,.59,-2.66],.009,a)}}var ih=1122096,ah=0xf3f5ff,oh=0xfa481d,sh=2569033,ch=0xabb9c7;function lh(e,{plain:t,lit:n,banner:r,shade:i,flag:a,tires:o}){let s=e.at(18,-e.half-9.5),c=Math.cos(s.yaw),l=Math.sin(s.yaw),u=(e,t,n)=>[s.x+e*c+n*l,t,s.z+e*l-n*c],d=(e,n,r,i,a,o,c,l=t)=>l.box(...u(e,n,r),i,a,o,c,[0,-s.yaw,0]),f=(e,n,r,i,a=r,o=7)=>t.pipe(u(...e),u(...n),r,i,o,a),p=(e,t,n,i,a)=>r.quad(u(e,t,n-i*.5),u(e,t,n+i*.5),u(e,t+a,n+i*.5),u(e,t+a,n-i*.5),ah);function m(e,r){let a=u(0,3.91,e),[s,,c]=u(0,0,e);i(s,c,7.2,8.2,-.051);let l=[[-2.7,-3.12],[2.7,-3.12],[2.7,3.12],[-2.7,3.12]];for(let n=0;n<4;n++){let[i,o]=l[n],[s,c]=l[(n+1)%4],f=u(i,2.73,o+e),p=u(s,2.73,c+e),m=u((i+s)*.5,2.63,(o+c)*.5+e);t.tri(f,m,a,r),t.tri(m,p,a,r),t.quad(f,p,u(s,2.25,c+e),u(i,2.25,o+e),ih),d(i*.964,1.23,e+o*.965,.068,2.62,.068,ch),d(i*.964,.13,e+o*.965,.22,.3,.22,sh)}d(-2.56,1.21,e,.066,2.56,5.93,sh),d(-1.06,.47,e,1.16,.91,3.52,ih),d(-1.06,.91,e,1.2,.093,3.66,ch),d(-.46,.72,e,.033,.19,3.48,oh),p(2.71,2.264,e,3.59,.447),d(1.09,2.46,e,.052,.055,3.83,0xffde98,n);for(let t of[-1,1]){let[n,,r]=u(1.31,0,e+2.38*t);o(n,r,1.29)}}m(1.57,oh),m(8.32,1723516);let h=-5.25,[g,,_]=u(.18,0,h);i(g,_,5.87,7.65,-.05),d(0,1.33,h,3.47,2.79,5.64,ih),d(0,1.3,h,3.5,.21,5.67,oh),d(0,3.21,h,3.55,1.92,5.85,3429227),d(0,2.38,h,3.6,.46,5.96,ch),d(0,3.93,h,4.12,.31,6.47,ih),d(0,4.16,h,4.32,.22,6.69,ah);for(let e=-2;e<=2;e++)if(d(1.795,3.186,h+e*1.413,.079,1.22,.066,ih),e===2||e===-2)for(let t=-1;t<=1;t++)d(t*1.64,3.185,h+e*1.48,.088,1.22,.12,ih);d(1.785,3.644,h,.024,.117,5.64,0xffde9d,n),p(1.74,1.48,h,5.32,.67),f([.93,4.26,-6.75],[.93,6.77,-6.75],.033,ih,.017),f([-.26,4.26,-6.75],[-.26,6.31,-6.75],.046,ih,.028),d(.93,6.79,-6.75,.092,.117,.09,0xff3322,n);for(let e of[-8.64,-1.77,5,11.8]){let[t,,n]=u(2.77,0,e);a(t,n,s.yaw-Math.PI*.46,1.29,e>2?0:1)}function v(e,t,n,r=0){let a=2437188,o=1841952,[s,,c]=u(e,0,t);i(s,c,1.14,1.3,-.046);for(let i of[-1,1]){let s=t+.118*i;f([e,.89,s],[e,.08,s+.04*i],.111,a,.078),d(e+.043,.021,s+.04*i,.28,.155,.181,o);let c=r&&i<0?[e+.245,1.78,s-.38]:[e+.276,1.054,s+.087*i],l=[e+.026,r&&i<0?1.47:1.12,s+.182*i];f([e,1.341,s+.066*i],l,.096,n,.091),f(l,c,.094,n,.069),d(...c,.139,.142,.14,o)}f([e,.78,t],[e,1.392,t],.243,n,.226,9),f([e,.958,t],[e,1.019,t],.246,ah,.246,9),f([e,1.239,t],[e,1.282,t],.239,ah,.237,9),f([e,1.33,t],[e,1.481,t],.192,a,.15),f([e,1.414,t],[e,1.678,t],.113,0xb87855,.124),f([e,1.595,t],[e,1.711,t],.144,ih,.101),d(e+.116,1.575,t,.043,.065,.218,sh)}for(let e=0;e<6;e++){let t=-6.5+e*3.19;d(4.82,.476,t,.23,1.054,3.22,e%2?ah:oh),d(4.82,.99,t,.31,.15,3.24,ah),d(4.82,.557,t,.26,.14,3.22,ih)}v(3.73,-5.91,oh,1),v(3.52,-4.77,0xfeac25),v(3.75,2.31,3499922),v(3.42,3.15,oh),v(3.74,9.17,0xfcc927)}var uh=1318963,dh=2503233,fh=0xfa3d17,ph=0xe2ebf1,mh=1449252;function hh(e,t,n,r,i,a,o=`#f8fafc`){e.font=i+`px "Russo One", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=o,e.save(),e.translate(n,r),e.transform(1,0,-.16,1,0,0),e.fillText(t,0,0,a),e.restore()}function gh(){return P(1024,512,e=>{for(let t=0;t<2;t++){e.save(),e.translate(0,t*256),e.fillStyle=t?`#ff451a`:`#142033`,e.fillRect(0,0,1024,256),e.fillStyle=t?`#cb230a`:`#293649`;for(let t=0;t<4;t++)e.beginPath(),e.moveTo(45*t,256),e.lineTo(124+45*t,0),e.lineTo(155+45*t,0),e.lineTo(30+45*t,256),e.fill();hh(e,t?`ДРИФТ`:`БАЛТЫМ`,601,139,182,747),e.restore()}})}function _h(){return P(2048,256,e=>{e.fillStyle=`#111d2e`,e.fillRect(0,0,2048,256),e.fillStyle=`#ff491e`,e.fillRect(0,232,2048,24);for(let t=0;t<6;t++)for(let n=0;n<7;n++){e.fillStyle=(n+t)%2?`#fffdf5`:`#111d2e`;for(let r of[0,1775])e.fillRect(r+n*39,t*39,39,39)}ui(e,362,63,2.38,`#ff4514`),hh(e,`БАЛТЫМ`,944,134,171,589),hh(e,`ДРИФТ`,1482,134,173,454,`#ff5125`)})}function eg(e,t,n=!1){e.flags??(e.flags=gh()),e.flags.userData.shared=!0,e.gate??(e.gate=_h()),e.gate.userData.shared=!0;let r=new j;r.userData.lamps=[];let i=[],a=new F(ri()),o=new F(I()),s=new F(ri({map:e.flags})),c=new F(ri({map:e.gate,side:0,transparent:!0,depthWrite:!1})),l=new F(function(e){let{snowNormal:t,heightTex:n,snowColor:r,sun:i,sunTint:a,fogColor:o,haze:s,carLight:c,beam:l,blocker:u,lightsOn:d,dusk:f}=e.ice;return new ht({side:2,vertexColors:!0,uniforms:{...e.sunShadow.uniforms,snowNormal:t,heightTex:n,snowColor:r,sun:i,sunTint:a,fogColor:o,haze:s,carLight:c,beam:l,blocker:u,lightsOn:d,dusk:f,fixtures:e.ice.fixtures},vertexShader:`
      varying vec3 p,n,col;
      varying vec2 compaction;
      void main(){
        p=position;
        compaction=uv;
        // Snow bulges along the lip, then settles when the car runs over it.
        float ridge=uv.y*(1.-uv.x);
        p.y-=max(0.,p.y-.013)*.86*uv.x;
        p.y+=ridge*.081;
        n=normal;
        col=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p,n,col;
      varying vec2 compaction;
      uniform sampler2D snowNormal,heightTex;
      uniform vec3 snowColor,sun,sunTint,fogColor;
      uniform vec3 fixtures[2];
      uniform float haze;
      ${mu}
      ${so}
      void main(){
        vec2 q=p.xz+p.y*vec2(.21,.39);
        vec2 micro=texture2D(snowNormal,q*.51).xy*2.-1.;
        vec2 grain=texture2D(snowNormal,q*.165).xy*2.-1.;
        float h=texture2D(heightTex,q*.282).r;
        vec3 face=normalize(cross(dFdx(p),dFdy(p)));
        vec3 normal=normalize(mix(n,face,.72*max(compaction.x,compaction.y)));
        vec3 slope=normalize(normal+vec3(micro.x+grain.x,0.,micro.y+grain.y)*(.72-.3*compaction.x));
        float light=dot(slope,sun);
        float ao=.69+.32*smoothstep(.0,.36,p.y+.26*(h-.49));
        vec3 snow=snowColor*col*ao*(.88+.33*h);
        snow*=vec3(.68,.74,.85)+sunTint*(.065+.47*max(0.,light))+.13*light;
        snow*=1.-.20*compaction.x+.16*compaction.y*(1.-compaction.x);
        snow*=1.-vec3(1.,.87,.68)*castShade(p);
        if(dusk>.23){
          for(int i=0;i<2;i++){
            vec3 light=fixtures[i]-p;
            float d2=dot(light,light);
            float pool=1.-smoothstep(42.,258.,d2);
            float incidence=max(.0,dot(slope,normalize(light)));
            snow+=vec3(.23,.14,.069)*pool*dusk*(.27+.73*incidence)*ao;
          }
        }
        snow+=lightSpill(p,normal,.44)*(.5+h);
        float d=length(cameraPosition-p);
        gl_FragColor=vec4(mix(snow,fogColor,1.-exp(-haze*haze*d*d)),1.);
        #include <colorspace_fragment>
      }`})}(e));s.mat.onBeforeCompile=t=>{t.uniforms.clock=e.ice.clock,t.vertexShader=`uniform float clock;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float freeEdge=clamp((fract((1.-uv.y)*2.)-.01)/.98,0.,1.);
      float gust=clock*3.06+dot(position.xz,vec2(.29,.16))-uv.x*5.;
      float curl=sin(gust)+.35*sin(gust*2.16+uv.x*12.);
      transformed+=vec3(.036*curl,.012*sin(gust),.086*curl)*freeEdge*freeEdge;`)};for(let t of[a,s,c])hu(t.mat,e.ice);let u=new F(I({transparent:!0,opacity:.27,depthWrite:!1,map:e.contact})),d=ip[t],f=t>=3;u.mat.forceSinglePass=!0;function p(e,t,n,r,i=.009){let a=n*.5,o=r*.5;u.quad([e-a,i,t-o],[e+a,i,t-o],[e+a,i,t+o],[e-a,i,t+o],3557211)}return{root:r,plain:a,lit:o,flags:s,banner:c,shade:p,cone:function(e,t,r=1){if(n)i.push({x:e,z:t,scale:r});else{a.box(e,.045*r,t,r*.35,.067*r,r*.35,mh);for(let n=0;n<3;n++)a.pipe([e,(.068+.141*n)*r,t],[e,(.209+.141*n)*r,t],(.144-n*.04)*r,n===1?0xfffdfa:fh,7,(.104-n*.04)*r);p(e,t,+r,.75*r)}},flag:function(e,t,n,r=1,i=1){a.pipe([e,.05,t],[e,4.51*r,t],.031*r,dh,6);let o=(i,a)=>{let o=r*(i*.879+Math.sin(a*4.91+.39)*a*.094);return[e+o*Math.cos(n)+i*.09*Math.sin(a*8),(.77+3.7*a-i*i*.245*a)*r,t+o*Math.sin(n)+Math.cos(a*4.43)*i*r*.13]},c=(e,t)=>[t*.992+.004,1-(i+e*.98+.01)*.5];for(let e=0;e<8;e++){let t=e/8,n=(e+1)/8;s.quad(o(0,t),o(1,t),o(1,n),o(0,n),0xffffff,[c(0,t),c(1,t),c(1,n),c(0,n)])}p(e,t,1.44,.88)},tires:function(e,t,n=1){for(let r=0;r<3;r++){let i=n*(.346-.009*r),o=e+Math.sin(r*6)*.1;a.pipe([o,r*.193*n,t],[o,n*(r*.193+.18),t],i,r===1?3681580:2172720,12),a.pipe([o,n*(r*.193+.18),t],[o,n*(r*.193+.193),t],i*.91,r===2?ph:1316637,12)}a.pipe([e,.58*n,t],[e,.586*n,t],.182*n,mh,12),p(e,t,1.72*n,1.42*n)},stake:function(e,t,n=1,r=fh){a.box(e,n*.5,t,.055,n,.055,5858420),o.box(e,n*.84,t,.092,n*.32,.093,r),o.box(e,n*.827,t,.094,n*.056,.095,0xffffed)},lamp:function(e,t,n=7.8){let i=f&&e<0;r.userData.lamps.push({x:e,z:t,h:n,cool:i}),a.pipe([e,0,t],[e,n,t],.088,dh,7,.045),a.box(e,n+.1,t,1.64,.31,.34,mh),a.box(e,n+.276,t,1.67,.054,.38,ph);for(let r of[-1,1])o.box(e+r*.412,n-.04,t,.717,.222,.368,i?0xe0eeff:f?0xfff9e1:0xffebbf),a.pipe([e,n-.83,t],[e+r*.62,n,t],.026,dh,5);a.box(e,.6,t,.47,1.2,.47,fh),a.box(e,1.025,t,.48,.106,.48,0xfefefe)},hills:l,markers:i,finish:()=>{i.length&&(r.userData.bend=th({root:r,shade:p,plain:a},e,i));for(let e of[a,o,s,c]){let t=oo(e.finish(r));n&&du(t)}let d=l.finish(r);return n?r.userData.snow=new rm(d.geometry):d.geometry.attributes.uv.array.fill(0),du(d,18,l.opticalIndices),u.finish(r,{renderOrder:1}),n&&t===1||eh(r,r.userData.lamps,e.ice),r},wx:d}}function tg(e,t,n=e.theme){let r=eg(t,n,!0);if(e.arena)return _m(e,r,t);let{plain:i,lit:a,banner:c,shade:l,cone:u,flag:d,stake:f,tires:p,lamp:m,hills:h}=r,g=o(136+e.id),_=(t,n,r=0)=>e.at(t,n*(e.half+r));for(let t of[-1,1]){let r=[];for(let n=0;n<=e.n*2;n++){let i=n*e.ds*.5,a=_(i,t);r.push({...a,rx:t*Math.cos(a.yaw),rz:t*Math.sin(a.yaw),s:i})}tm(h,r,g,1.1);for(let n=0;n<Math.ceil(e.length/10);n++){let r=n*e.length/Math.ceil(e.length/10);if(r<6||r>e.length-5)continue;let i=_(r,t,n%4==1?-.56:.22);n%4==1?u(i.x,i.z,1.22):f(i.x,i.z,1.24,t<0?0xff4818:2324414)}for(let r=0;r<e.gates;r++){let i=r*e.spacing;if(r>0){let e=_(i,t,.6);d(e.x,e.z,e.yaw+(t===1?0:Math.PI),.775,(r+1)%2)}if(r%2==0||n>=3){let e=_(i-6,t,3);m(e.x,e.z,6.86+g()*2.4)}}}for(let t of e.clips){let e=t.side,n=t.s;for(let t=-3;t<=3;t++){let r=_(n+t*2,e,-.29);if(f(r.x,r.z,1.23,0xffb21a),t<3){let i=_(n+(t+1)*2,e,-.29);a.quad([r.x,.23,r.z],[i.x,.23,i.z],[i.x,.45,i.z],[r.x,.45,r.z],t%2?0xff7821:0xffce4c)}}for(let t=-1;t<=1;t++){let r=_(n+t*4.1,e,1),o=r.yaw+e*1.04,s=(e,t,n=.03)=>[r.x+Math.cos(o)*e-n*Math.sin(o),t,r.z+Math.sin(o)*e+Math.cos(o)*n];i.box(r.x,.8,r.z,.085,1.65,.081,uh),i.quad(s(-1.55,.92,0),s(1.55,.92,0),s(1.55,2.32,0),s(-1.55,2.32,0),uh);for(let t=-1;t<=1;t++){let n=(n,r)=>s(t*.97-n*e,r);a.quad(n(-.43,1.06),n(-.04,1.06),n(.45,1.62),n(.06,1.62),0xff6124),a.quad(n(-.43,2.18),n(-.04,2.18),n(.45,1.62),n(.06,1.62),0xff6124)}}}lh(e,r),rh(e,r,n);let v=e.at(0),y=v.x,b=v.z,x=e.half+.6,S=(e,t,n=0)=>[y+Math.cos(v.yaw)*e+Math.sin(v.yaw)*n,t,b+Math.sin(v.yaw)*e-Math.cos(v.yaw)*n];for(let e of[-1,1]){let t=S(e*x,0);i.box(t[0],2.955,t[2],.72,5.91,.79,uh),i.box(t[0],1.125,t[2],.87,2.25,.91,fh),i.box(t[0],2.024,t[2],.88,.123,.94,ph);for(let t=0;t<4;t++){let n=_(-4.8-t*4.63,e,1.02);d(n.x,n.z,n.yaw+Math.PI*(e<0),1.05,t%2);let r=_(4+t*4,e,-.46);u(r.x,r.z,1.2)}let n=_(-2,e,-.14);p(n.x,n.z,1.28)}let C=Math.sin(v.yaw),w=-Math.cos(v.yaw);c.mat.onBeforeRender=(e,t,n)=>{let r=n.position,i=Math.abs((r.x-y)*C+(r.z-b)*w),a=s(1.9,3.16,r.y);c.mat.opacity=1-a*(1-s(5.5,11.8,i))};let T=(...e)=>{let t=c.uv.length;c.box(...e);for(let e=t;e<c.uv.length;e+=2)c.uv[e]=58/2048,c.uv[e+1]=1-19/256};T(y,5.915,b,2*x+.72,1.52,.74,uh,[0,-v.yaw,0]);for(let e of[-1,1]){let t=(t,n)=>S(t,n,-.398*e);c.quad(t(-6*e,5.18),t(6*e,5.18),t(6*e,6.642),t(-6*e,6.642),0xffffff);for(let e of[-1,1])for(let n=0;n<3;n++)T(...t(e*(6.56+n*.63),5.946),.31,.314,.04,8650671,[0,-v.yaw,0])}let E=Math.ceil(e.width/.58);for(let t=0;t<E;t++)for(let n=0;n<2;n++){let r=(t/E-.5)*e.width,a=((t+1)/E-.5)*e.width,o=(e,t)=>S(e,.014,t*.56);i.quad(o(r,n),o(a,n),o(a,n+1),o(r,n+1),(t+n)%2?0xd5dfe8:3359832)}return r.finish()}function ng(e){let t=eg(e,0),{plain:n,lit:r,cone:i,tires:a,flag:s,stake:c,lamp:l,hills:u}=t,d=o(17),f=[];for(let e=0;e<=246;e++){let t=T*e/246,n=22+6*Math.cos(4*t-.8)+5*Math.cos(t);f.push({s:e,rx:Math.cos(t),rz:Math.sin(t),x:n*Math.cos(t),z:n*Math.sin(t)})}tm(u,f,d,1.08,1.18);for(let[e,t]of[8,10,12,22,27,30,38,40,43,46,49,51,54,57,60,65,69,71,74,77,81,83,87,100,124,145,151,155,160,176,179,182,189,197,209,221,225,231,235].entries()){let n=f[t],r=n.x-n.rx*1.64,o=n.z-n.rz*1.64;[30,40,43].includes(t)||(e%7==0?a(r,o,1.35):e%4==1?s(r,o,2.68,1.05,e%3==0?0:1):i(r,o,1.28))}for(let e=0;e<2;e++)s(18+e*2.71,6.2+e*2.75,2.78,.94-e*.12,1-e%2),s(-1.3-e*2.5,12.7+e*1.06,2.38,1-e*.06,1-e%2);l(22,1,7.8),l(-11.4,12,7.1);for(let e of[-1,1])for(let t=0;t<8;t++)i(e*(11.8-.81*t),-6.6+t*.89,.91+d()*.19);return t.finish()}function rg(){return P(1024,1024,e=>{let t=o(116),n=[`#784e3b`,`#405063`,`#755039`,`#58362c`,`#977060`,`#3d4b55`,`#746358`,`#633f39`];for(let r=0;r<8;r++){e.save(),e.translate(r%2*512,Math.floor(r/2)*256),e.beginPath(),e.rect(0,0,512,256),e.clip(),e.fillStyle=n[r],e.fillRect(0,0,512,256);for(let t=0;t<20;t++)e.fillStyle=`rgba(20,19,31,.34)`,e.fillRect(0,t*13,512,3),e.fillStyle=`rgba(253,228,208,.10)`,e.fillRect(0,t*13+3,512,2);let i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,`rgba(11,24,35,.88)`),i.addColorStop(.38,`rgba(20,31,43,.13)`),i.addColorStop(.87,`rgba(23,34,43,.23)`),i.addColorStop(1,`rgba(19,29,47,.87)`),e.fillStyle=i,e.fillRect(0,0,512,256);for(let t of[15,483])e.fillStyle=`#abaaa9`,e.fillRect(t,0,13,256);for(let n=0;n<3;n++){let i=64+153*n;if(r%2==0&&n===1){e.fillStyle=`#24272d`,e.fillRect(i-6,62,92,165),e.fillStyle=`#7b503d`,e.fillRect(i+1,71,78,156),e.fillStyle=`#322c2a`,e.fillRect(i+6,137,9,6),e.fillStyle=`#47546a`,e.fillRect(i+12,83,56,43),e.fillStyle=`#c3d1da`,e.fillRect(i-22,220,124,11),e.fillRect(i-30,234,140,13);continue}e.fillStyle=`#271f25`,e.fillRect(i-8,66,96,119),e.fillStyle=`#c6b4a2`,e.fillRect(i-5,69,90,109);let a=t()>.28,o=e.createLinearGradient(i,74,i,170);if(o.addColorStop(0,a?`#ffedb3`:`#71889d`),o.addColorStop(1,a?`#e58b36`:`#2e4157`),e.fillStyle=o,e.fillRect(i,74,80,99),e.fillStyle=`#483832`,e.fillRect(i+40-2,74,4,99),e.fillRect(i,101,80,4),e.fillStyle=`#352d29`,e.fillRect(i-12,179,104,8),e.fillStyle=`#e4effa`,e.fillRect(i-10,168,100,12),a){let t=e.createRadialGradient(i+38,117,5,i+38,117,95);t.addColorStop(0,`rgba(255,177,76,.4)`),t.addColorStop(1,`rgba(255,125,25,0)`),e.fillStyle=t,e.fillRect(i-58,20,190,190)}}e.fillStyle=`#43393a`,e.fillRect(0,243,512,13),e.restore()}})}function ig(e,t,n,r,{x:i,z:a,w:s,l:c,h:l,i:u,snow:d,timber:f}){let p=o(u*1087+52);for(let r of[-1,1]){t.box(i+s*.26*r,l+s*.12,a,s*.654,.44,c+1.3,d,[0,0,-r*.48]),t.box(i+s*.26*r,l+s*.12-.31,a,s*.64,.21,c+1.12,4863538,[0,0,-r*.48]),t.tri([i-s*.5,l-.09,a+c*.5*r],[i+s*.5,l-.09,a+c*.5*r],[i,l+s*.24,a+c*.5*r],f);let o=(t,n,r,i,a)=>{let o=a%2*.5,s=1-Math.floor(a/2)*.25;e.quad(t,n,r,i,0xffffff,[[o+.003,s-.247],[o+.497,s-.247],[o+.497,s-.003],[o+.003,s-.003]])},m=a+c*.5*r,h=i+s*.5*r;if(o([i-s/2,-.1,m],[i+s/2,-.1,m],[i+s/2,l,m],[i-s/2,l,m],u%4*2),o([h,-.1,a-c/2],[h,-.1,a+c/2],[h,l,a+c/2],[h,l,a-c/2],u%4*2+1),u%3==1&&r>0){let e=l+s*.305;t.box(i+s*.18,e-.67,a-.81,.62,1.73,.84,6768962),t.box(i+s*.18,e+.26,a-.81,.8,.17,1.04,d)}let g=Math.hypot(i,a);for(let e=0;e<4;e++){let t=r*(9+e*3.7+p()*2),o=p()*9.6-2,s=i+(-t*a+o*i)/g,c=a+(t*i+o*a)/g,l=Math.floor(p()*5),u=(l+.006)/6,d=(l+.994)/6,f=6+p()*10,m=f*.208,h=m*a/g,_=-m*i/g;n.quad([s-h,-.67,c-_],[s+h,-.67,c+_],[s+h,f,c+_],[s-h,f,c-_],[0x9ca9b9,0x9ca9b9,0xffffff,0xffffff],[[u,0],[d,0],[d,1],[u,1]])}}let m=s*.97,h=c*.91;r.quad([i-m,-.041,a-h],[i+m,-.041,a-h],[i+m,-.041,a+h],[i-m,-.041,a+h],1715520)}function ag(){let e=o(7866),t=P(1536,768,t=>{t.lineCap=`round`;let n=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke()};for(let r=0;r<6;r++){if(t.save(),t.translate(r*256,0),t.beginPath(),t.rect(3,0,250,768),t.clip(),r<4){let t=[`#172f39`,`#1e4145`,`#1b3540`,`#243b44`],i=[`#819aac`,`#b5c6d7`,`#e0edf2`,`#eaf5f7`],a=[.93,.7,.3,.96][r],o=[.77,1,.81,.99][r];n(128,27,128,747,7,`#4f4845`),n(125,27,125,747,1.5,`#d4dcdf`);for(let s=0;s<81;s++){let c=(r===2?583:697)-s*(r===2?6.86:8.3),l=128+3*Math.sin(s/16),u=(c/692)**.77;for(let s of[-1,1]){let d=(.31+.68*e())*u*122*o,f=(.25+e()*.41)*d+8;n(l,c,l+d*s,c+f,2+u*4,t[r]);let p=e()<a;for(let r=0;r<27;r++){let a=r/27,o=l+d*a*s,m=c+f*a+Math.sin(a*3.14)*11,h=5+e()*19*(1.25-a*.75)*Math.min(1,u+.35),g=s*(1+e()*13);if(n(o,m-5,o+g,m+h,2+e()*5,t[Math.floor(e()*4)]),p||e()<.4){let t=3+e()*4;n(o-1,m-3,o+g,m-3+h*.56,t,i[0]),n(o-2,m-6,o+g,m-7+h*.55,t*.83,i[p?1+Math.floor(e()*3):1])}}}}n(128,8,128,72,4,`#839499`),n(126,8,126,72,2,`#effaff`)}else{let t=(r,i,a,o,s)=>{let c=r+Math.sin(a)*o,l=i-Math.cos(a)*o;n(r,i,c,l,Math.max(.93,s*1.28),s<3?`#475963`:`#494746`),s>1&&n(r-1,i-2,c-1,l-1,s*.84,`#d7e1e8`),s>0&&(t(c,l,a+(e()-.5)*.72,o*.82,s-1),t(c,l,a+(e()-.5)*1.33,o*.74,s-1))};for(let r=0;r<3;r++){let i=48+r*77,a=323+e()*213,o=(e()-.5)*44;n(i,740,i+o,740-a,7,`#374650`),n(i-2,740,i+o-2,740-a,4,`#c7d4de`);for(let n=0;n<21;n++){let r=.39+.59*n/20;t(i+o*r,740-a*r,(n%2?1:-1)*(.18+e()*.89),27+e()*25,4)}}}t.restore()}});return t.userData.shared=!0,t}function og(e,t=0){let n=new j,r=o(320+t);e.forest??(e.forest=ag());let i=new F(I({map:e.forest,alphaTest:.38,alphaToCoverage:!0})),a=new F(ri()),s=new F(I({map:rg()})),c=new F(I({map:e.contact,transparent:!0,depthWrite:!1,opacity:.52}));c.mat.forceSinglePass=!0,i.mat.onBeforeCompile=t=>{t.uniforms.solar=e.ice.sun,t.uniforms.dusk=e.ice.dusk,t.vertexShader=`uniform vec3 solar;uniform float dusk;
`+t.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
      vec3 sight=normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition);
      float silhouette=max(.0,dot(sight,solar));
      float tips=pow(silhouette,6.)*uv.y*uv.y;
      float lit=clamp(dot(normalize(normal.xz),solar.xz)*.36+.67,.0,1.);
      vColor.rgb*=mix(vec3(.33,.43,.58),vec3(.81,.87,.93),uv.y)*(.74+.44*lit);
      vColor.rgb+=vec3(.64,.294,.084)*tips*(1.-dusk*.84);
      `)},s.mat.onBeforeCompile=t=>{t.uniforms.dusk=e.ice.dusk,t.fragmentShader=`uniform float dusk;
`+t.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      float pane=smoothstep(.38,.91,sampledDiffuseColor.r)*smoothstep(.11,.36,sampledDiffuseColor.r-sampledDiffuseColor.b);
      diffuseColor.rgb+=vec3(1.,.422,.106)*pane*dusk*1.9;`)},n.userData.adjust=e=>{i.mat.color.set([0xecf6ff,0xe7edf7,0xffdfcb,4545400,6718112][e]),s.mat.color.set([0xf4eff0,0xe9f4ff,0xffe3d8,6649481,8624819][e])};let l=new F(ri()),u=new F(I()),d=0xd0ddeb,f=e=>247+18*Math.sin(e*6)+22*Math.sin(e*4-4);function p(e,t){return t===0?0:t===1?1.23:t===2?5+3.4*Math.sin(3*e)+2*Math.sin(7*e):17+12*Math.sin(3*e+.92)+6*Math.cos(e*12)+3*Math.sin(e*19.1)}for(let e=0;e<4;e++){let n=[631,635,746,986][e],o=[0,12,50,113][e];for(let a=0;a<n;a++){let s=T*(a+r()*.8)/n,c=f(s)+r()*16+o,l=p(s,e)-1.2,u=Math.floor(r()*6),d=(.45+.55*r())*(u>3?16:21)*(1+Math.sin(17*s)*.22),m=d*(.224+.158*r()),h=Math.cos(s)*c,g=Math.sin(s)*c,_=Math.sin(s)*m,v=-Math.cos(s)*m,y=(u+.003)/6,b=(u+.997)/6,x=new N().setScalar(.55+r()*.43).multiplyScalar(t===3?.34:1),S=x.clone().multiplyScalar(.48);i.quad([h-_,l,g-v],[h+_,l,g+v],[h+_,l+d,g+v],[h-_,l+d,g-v],[S,S,x,x],[[y,0],[b,0],[b,1],[y,1]])}let s=(t,n)=>{let r=T*t/188,i=f(r)+o+(n?14:-19);return[Math.cos(r)*i,n?p(r,e)+1.6:-.32,Math.sin(r)*i]};for(let t=0;t<188;t++)a.quad(s(t,0),s(t+1,0),s(t+1,1),s(t,1),e===0?d:8032415)}for(let e=0;e<47;e++){let t=T*e/47+(r()-.5)*.093,n=f(t)-6-r()*16;if([0,3,4,5,8].includes(e%9))continue;let a=n*Math.cos(t),o=n*Math.sin(t),u=5+r()*6,p=6+r()*7,m=2.6+r()*2.5,h=[7357753,9001025,5400691,5583921,3752267][e%5];ig(s,l,i,c,{x:a,z:o,w:u,l:p,h:m,i:e,snow:d,timber:h})}for(let e of[-1.37,1.24]){let t=228*Math.cos(e),n=228*Math.sin(e);for(let e=0;e<9;e++){let r=e%2?0xf4e5e1:0xd23c29;l.pipe([t,e*5,n],[t,e*5+5,n],.79-e*.065,r,6,.72-e*.065)}u.box(t,45,n,.61,.59,.65,0xff3830);for(let e of[-1,1])l.pipe([t,35,n],[t+34*e,.1,n+12*e],.04,5390408,3)}return s.finish(n),c.finish(n),a.finish(n),du(i.finish(n),63),du(l.finish(n),54),u.finish(n),n}var sg={depthWrite:!1,transparent:!0};function cg(e,t){let n=14e3,r=o(752),i=new rn,a=new Float32Array(n*3),s=new Float32Array(n*2);for(let e=0;e<n;e++){let t=e%3==0?14:36;for(let n=0;n<3;n++)a[e*3+n]=r()*t;s[e*2]=t,s[e*2+1]=r()}i.setAttribute(`position`,new ir(a,3)),i.setAttribute(`seeds`,new ir(s,2));let c=new ht({...sg,uniforms:{...t,clock:{value:0},height:{value:1},motion:{value:new M},street:{value:new M}},vertexShader:`
      ${mu}
      uniform float clock,height;
      uniform vec3 motion,street;
      attribute vec2 seeds;
      varying vec4 snow;
      varying vec4 tint;
      void main(){
        float width=seeds.x, v=seeds.y;
        float phase=clock*.84+position.y*3.;
        float fall=.67+v*.94;
        vec3 p=position+vec3(clock*.56+sin(phase)*.36,-clock*fall,clock*.15+cos(phase*.43)*.49);
        p=mod(p-cameraPosition+width*.5,width)-width*.5;
        vec3 pos=p+cameraPosition;
        vec4 mv=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*mv;
        float dist=-mv.z;
        if(dist<.66||pos.y<.027||dot(p,p)>width*width*.25){
           gl_Position=vec4(-2.,0.,0.,1.);gl_PointSize=1.;snow=tint=vec4(0.);return;
        }
        vec3 lamp=lightSpill(pos,vec3(0.,1.,0.),1.);
        vec3 beam=street-pos;
        float pole=dusk*pow(max(0.,1.-length(beam)*.072),2.);
        float bright=min(.93,lamp.r+lamp.b+.92*pole);
        float fade=1.-smoothstep(.36,.5,length(p)/width);
        float alpha=fade*smoothstep(.7,1.75,dist)*(.43+v*.56)*(.82-.23*dusk+bright);
        alpha*=smoothstep(.04,.47,pos.y);
        // Project a short shutter interval in the direction of relative travel.
        // The oncoming streaks fan out from the direction of motion on ice.
        float px=.5*height*projectionMatrix[1][1]/max(1.,dist);
        vec3 wind=vec3(.56+.3024*cos(phase),-fall,.15-.177*sin(phase*.43));
        vec3 velocity=mat3(viewMatrix)*(wind-motion);
        vec2 smear=(velocity.xy+velocity.z*mv.xy/dist)*px*.009;
        smear.y*=-1.;
        float blur=length(smear);
        smear*=min(1.,12./max(.001,blur));
        float rad=clamp(px*(.0037+.0069*v*v+bright*.0021),.83,3.58);
        if(width<16.) rad*=.81;
        gl_PointSize=min(20.,2.*rad+length(smear)+.84);
        snow=vec4(smear,gl_PointSize,rad);
        vec3 hue=mix(vec3(.955,.987,1.),vec3(.76,.855,.98),dusk)+lamp*.77+pole*vec3(.89,.55,.29);
        tint=vec4(hue,alpha/(1.+min(blur,12.)*.068));
      }`,fragmentShader:`
      varying vec4 snow;
      varying vec4 tint;
      void main(){
        vec2 d=(gl_PointCoord-.5)*snow.z;
        vec2 len=snow.xy;
        float ratio=clamp(dot(d,len)/max(.0001,dot(len,len)),-.5,.5);
        float metric=length(d-len*ratio)/snow.w;
        float falloff=1.-smoothstep(.03,1.07,metric);
        gl_FragColor=vec4(tint.rgb,tint.a*falloff);
      }`}),u=new mt(i,c);u.frustumCulled=!1,u.renderOrder=12,e.add(u);let d=780;return u.onBeforeRender=e=>{let t=e.getRenderTarget();c.uniforms.height.value=t?t.height:d},{snow:u,update(e,t,r,a,o){let s=c.uniforms;s.clock.value+=e,d=l(r,440,1620),s.motion.value.set(a?.vx||0,0,a?.vz||0),o?s.street.value.set(o.x,o.h,o.z):s.street.value.set(0,120,0),i.setDrawRange(0,Math.floor(n*l(t)))}}}function lg(){let e=o(35);return P(128,128,(t,n,r)=>{for(let n=0;n<170;n++){let n=e()*6.28,r=e()**1.17*47,i=64+Math.cos(n)*r,a=64+Math.sin(n)*r,o=t.createRadialGradient(i,a,0,i,a,6+e()*15);o.addColorStop(0,`rgba(255,255,255,.39)`),o.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=o,t.fillRect(i-24,a-24,48,48)}})}var ug=class{constructor(e,t,n=540){let r=new fn;r.setAttribute(`position`,new ur([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]);let i=lg();i.anisotropy=1;let a=new ht({...sg,uniforms:{...t,uMap:{value:i},reflected:{value:0},hue:{value:new N}},vertexShader:`
        ${mu}
        attribute vec3 dustCenter;
        attribute vec4 data;
        uniform float reflected;
        uniform vec3 hue;
        varying vec4 state;
        varying vec3 tint;
        varying vec2 tex;
        void main(){
          vec4 mv=viewMatrix*vec4(dustCenter,1.);
          float d=-mv.z;
          float alpha=data.y*smoothstep(.66,2.8,d);
          alpha*=mix(1.,.32*smoothstep(2.7,7.,d),reflected);
          bool chip=data.w>.5&&data.w<1.5;
          float s=sin(data.z),c=cos(data.z);
          vec2 corner=position.xy;
          tex=mat2(c,-s,s,c)*corner;
          // Eddies spread along the ice and curl upward. Screen-space
          // rotation is applied to the noise only, not the horizon.
          vec2 scale=chip?vec2(1.):(data.w>1.5?vec2(1.19,.94):vec2(1.49,.84+.15*s));
          vec2 offset=corner*scale*data.x;
          mv.xy+=offset;
          float h=dustCenter.y+dot(offset,viewMatrix[1].xy);
          state=vec4(h,alpha,data.w,corner.y);
          vec3 lamp=lightSpill(dustCenter,vec3(0.,1.,0.),1.);
          tint=hue*(.829+.216*corner.y+.168*smoothstep(.05,.77,h))+lamp*.84;
          if(chip)tint=hue*(1.03+.39*c)+lamp;
          if(data.w>1.5)tint=mix(tint,vec3(.58,.66,.76),.38);
          gl_Position=projectionMatrix*mv;
          if(alpha<.003 || d<.55)gl_Position=vec4(-2.,0.,0.,1.);
        }`,fragmentShader:`
        varying vec4 state;
        varying vec3 tint;
        varying vec2 tex;
        uniform sampler2D uMap;
        void main(){
          vec3 color=tint;
          float a;
          if(state.z>.5 && state.z<1.5) {
            // Opaque facets catch the floodlights independently as they tumble.
            float rim=max(abs(tex.x)*1.22+.48*abs(tex.y),abs(tex.y+.29*tex.x)*1.41);
            a=1.-smoothstep(.251,.492,rim);
            color*=.69+.55*smoothstep(-.15,.12,tex.y-.7*tex.x);
          }else {
            float cloud=texture2D(uMap,tex+.5).a;
            float end=1.-smoothstep(.095,.246,dot(tex,tex));
            a=cloud*end*smoothstep(.0,.099,state.x);
            color*=.87+.19*cloud;
          }
          gl_FragColor=vec4(color,a*state.y);
          #include <colorspace_fragment>
        }`});this.material=a,this.group=new ge(r,a),this.group.frustumCulled=!1,this.group.renderOrder=8,e.add(this.group),this.count=n,this.queue=Array.from({length:n},()=>({alive:!1})),this.position=new st(new Float32Array(n*3),3).setUsage(cr),this.data=new st(new Float32Array(n*4),4).setUsage(cr),r.setAttribute(`dustCenter`,this.position),r.setAttribute(`data`,this.data),this.reset()}reset(){for(let e of this.queue)e.alive=!1;this.index=0,this.rnd=o(23866),this.fumes=new WeakMap,this.emitters=new WeakMap,this.group.geometry.instanceCount=0}particle(){let e=this.queue[this.index];return this.index=(this.index+1)%this.count,e.alive=!0,e.age=0,e.step=null,e.rot=this.rnd()*6.28,e.kind=0,e.bounced=!1,e}exhaust(e,t,n,r,a,o,s,c){if(c.swing?.separation)return;let u=l(((e.rpm||900+e.speed*180)-900)/5200),d=(this.fumes.get(c)||0)+t*(19+12*u)*Math.sqrt(n);this.fumes.set(c,d%1);let f=this.rnd;for(let n=0;n<Math.floor(d);n++){let c=this.particle(),l=i(s),p=l.pipe,m=l.tail+o,h=t*(n+f())/Math.floor(d),g=1.44+u*1.4+f()*.56;c.kind=2,c.step=h,c.x=e.x+p*a-m*r-e.vx*h,c.z=e.z+p*r+m*a-e.vz*h,c.y=.202-l.tail*e.pitch+p*e.roll-.009*(e.spec?.trim??0),c.vx=.53*e.vx-r*g+.25*(f()-.5),c.vz=.53*e.vz+a*g+.24*(f()-.5),c.vy=.085+f()*.13,c.size=.104+f()*.09,c.grow=.72+.48*f(),c.ttl=1.23+f()*.67,c.alpha=.166+.07*f()+.095*u}}scatter(e,t,n){let r=this.rnd,i=Math.min(27,Math.ceil((5+e.strength*24)*n));for(let n=0;n<i;n++){let i=this.particle(),a=n%3!=0,o=e.x-t.x,s=e.z-t.z;i.kind=+!!a,i.x=e.x+(r()-.5)*.51,i.z=e.z+(r()-.5)*.51,i.y=.09+r()*.23,i.vx=.21*t.vx+o*r()*.75+(r()-.5)*3,i.vz=.21*t.vz+s*r()*.75+(r()-.5)*3,i.vy=a?1.2+3.95*r():.35+r()*.84,i.size=a?.047+r()*.143:.48+r()*.48,i.grow=a?0:1.35,i.ttl=a?1.1+r()*.32:1+r()*.58,i.alpha=a?.97:.47}}emit(e,t,n=1,r=null,i=0,o=0,s=e){if(t<=0||n<=0)return;let c=Math.sin(e.yaw),u=Math.cos(e.yaw),d=this.rnd;this.exhaust(e,t,n,c,u,i,o,s),r&&e.speed>.92&&this.scatter(r,e,n);let f=l(Math.abs(e.beta)*1.45+e.hand*.65),p=l(e.off),h=l(f*.74+e.spin*.58+p*.94),g=l(e.speed/9)*(.083+h);if(!g)return;let _=this.emitters.get(s);_||(_={tail:0,phase:0},this.emitters.set(s,_));let v=218*g*t*n,y=Math.floor(_.tail+v);_.tail+=v-y;for(let n=0;n<y;n++){let r=this.particle(),o=_.phase++,s=o%2?1:-1,c=d()>=.063*f+.32*p,l=s*(a[+c]+.052+.041*d()),u=m[+c]+.074+i,g=o%3!=0,b=.41+.59*h,x=s*(.58+d()*1.77)-(c?.117:.036)*e.v,S=(c?2.7+e.spin*3.05:.58)*(.63+.76*d())*b,C=(y-1-n+_.tail)/v*t,w=e.yaw-(e.r||0)*C,T=Math.cos(w),E=Math.sin(w);r.step=C,r.x=e.x+l*T-u*E-e.vx*C,r.y=.064,r.z=e.z+l*E+u*T-e.vz*C,r.vx=.5*e.vx+x*T-S*E,r.vz=.5*e.vz+x*E+S*T,r.vy=g?(1.28+d()*3.18)*b:(.78+d()*1.59)*b,r.size=g?.017+.044*d()**2:.221+.237*d(),r.grow=g?0:(2.16+1.44*d())*b,r.ttl=g?.57+d()*.45:.81+d()*.68,r.alpha=g?.73+.24*d():(.196+d()*.279)*b,r.kind=+!!g}}tick(e,t,n=!0){let r=0;for(let t of this.queue){if(!t.alive)continue;let i=t.step??e;if(t.step=null,t.age+=i,t.age>t.ttl||t.y<0){t.alive=!1;continue}let a=t.age/t.ttl;if(t.x+=(t.vx+t.age*.43)*i,t.y+=t.vy*i,t.z+=t.vz*i,t.kind===1)t.vy-=i*9.81,t.y<.01&&!t.bounced&&(t.y=.017,t.vy*=-.25,t.vx*=.55,t.vz*=.55,t.bounced=!0);else if(t.kind===2){let e=Math.exp(-i*2.24);t.vx=t.vx*e+Math.sin(t.rot+t.age*2.6)*i*.58,t.vz=t.vz*e+Math.cos(t.rot-t.age*2.4)*i*.54,t.vy+=i*.54}else{let e=Math.exp(-i*1.51);t.vx=(t.vx-.78)*e+.78,t.vz=(t.vz-.19)*e+.19,t.vy*=Math.exp(-i*2.24)}n&&(this.position.setXYZ(r,t.x,t.y,t.z),this.data.setXYZW(r,t.size+t.age*t.grow,t.alpha*(1-a)*(t.kind===1?1:1-.43*a),t.rot+(t.kind===1?8.9:.56)*t.age,t.kind),r++)}n&&(this.group.geometry.instanceCount=r,r&&(this.position.needsUpdate=!0,this.data.needsUpdate=!0),this.group.material.uniforms.hue.value.set([0xfff8ee,0xf4fbff,0xffe4cd,0x99b4dc,0xd8ebff][t]))}},dg=class{constructor(e,t){this.capacity=6144,this.count=0,this.top=0,this.previous=new Map;let n=new rn,r=this.position=new ir(new Float32Array(this.capacity*12),3).setUsage(cr),i=this.fade=new ir(new Float32Array(this.capacity*16),4).setUsage(cr),a=[];for(let e=0;e<this.capacity;e++){let t=e*4;a.push(t,t+1,t+3,t+3,t+1,t+2)}n.setAttribute(`position`,r),n.setAttribute(`fade`,i),n.setIndex(a);let o=new ht({...sg,side:2,uniforms:{now:{value:0},dusk:t.dusk},vertexShader:`
        uniform float now;
        attribute vec4 fade;
        varying vec4 imprint;
        void main(){
          float corner=mod(float(gl_VertexID),4.);
          imprint=vec4((corner==1.||corner==2.)?1.:-1.,
            fade.x*(1.-smoothstep(7.,17.,now-fade.y)),fade.z,fade.w);
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec4 imprint;
        uniform float dusk;
        void main(){
          float x=abs(imprint.x);
          float aa=clamp(fwidth(imprint.x),.028,.28);
          float core=1.-smoothstep(.55-aa,.66+aa,x);
          float ripple=sin(imprint.z*10.6+imprint.x*1.91)*sin(imprint.z*4.17);
          float ridge=1.-smoothstep(.0,.18+aa,abs(x-.736+.057*ripple));
          // Narrow centre grooves and staggered V-shaped winter tread.
          // Fade the tread at distance instead of letting it shimmer.
          float grooves=1.-smoothstep(.015,.068+aa,abs(x-.245));
          float stride=imprint.z*8.6+.63*x;
          float tread=1.-smoothstep(.0,.19,abs(fract(stride)-.5));
          float detail=(1.-smoothstep(.19,.74,fwidth(stride)))*(1.-imprint.w*.86);
          float ink=(.67+.135*imprint.w+.07*ripple)-(grooves*.41+tread*.32)*detail;
          vec3 ice=mix(vec3(.13,.24,.34),vec3(.030,.070,.14),dusk);
          vec3 lip=mix(vec3(.924,.981,1.),vec3(.465,.58,.72),dusk);
          float start=smoothstep(.0,.68,imprint.z);
          gl_FragColor=vec4(mix(ice,lip,ridge),imprint.y*start*(core*ink+(.31+.19*ripple)*ridge));
        }`});o.forceSinglePass=!0,this.mesh=new ge(n,o),this.mesh.renderOrder=2,this.mesh.frustumCulled=!1,e.add(this.mesh),this.clear()}clear(){this.top=0,this.count=0,this.previous.clear(),this.now=0,this.mesh.geometry.setDrawRange(0,0)}push(e,t,n=0){let r=this.previous.get(t),i=r?Math.hypot(e.x-r.x,e.z-r.z):0;if(r&&i<.16)return;let o=Math.cos(e.yaw),s=Math.sin(e.yaw),c={x:e.x,z:e.z,wheels:[]},u=l(Math.abs(e.beta)+e.spin*.68+e.hand*.67),d=i>.1&&i<2.85;for(let t=0;t<4;t++){let i=t%2==0?-1:1,l=t>1,f=m[+l]+n,p=e.x+i*a[+l]*o-s*f,h=e.z+i*a[+l]*s+o*f,g=e.yaw+(l?0:i<0?e.steerL:e.steerR),_=.17*Math.cos(g),v=.17*Math.sin(g),y={x:p,z:h,dx:_,dz:v,length:0};if(c.wheels.push(y),!d)continue;let b=r.wheels[t],x=this.top*4,S=this.position;y.length=b.length+Math.hypot(p-b.x,h-b.z);let C=l?.2+.32*u:.102+.106*u;S.setXYZ(x,b.x-b.dx,.011,b.z-b.dz),S.setXYZ(x+1,b.x+b.dx,.011,b.z+b.dz),S.setXYZ(x+2,p+_,.011,h+v),S.setXYZ(x+3,p-_,.011,h-v);for(let e=0;e<4;e++)this.fade.setXYZW(x+e,C,this.now,e<2?b.length:y.length,u);this.top=(this.top+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1)}if(d){let e=(this.top||this.capacity)-4;this.position.addUpdateRange(e*12,48),this.fade.addUpdateRange(e*16,64),this.dirty=!0}this.previous.set(t,c)}tick(e){this.now+=e,this.mesh.material.uniforms.now.value=this.now,this.dirty&&(this.position.needsUpdate=!0,this.fade.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,this.count*6),this.dirty=!1)}};function fg(e,t){let n=o(1673),r=[],i=[],a=[];for(let e=0;e<82;e++){let t=n(),o=n(),s=n(),c=e%3==0?68:220,l=r.length/3;for(let e=0;e<=6;e++){for(let n=0;n<2;n++)r.push(t,s,o),i.push(2*e/6-1,n,c);let n=l+2*e;e&&a.push(n-2,n,n+1,n-2,n+1,n-1)}}let s=new rn;s.setAttribute(`position`,new ur(r,3)),s.setAttribute(`corner`,new ur(i,3)),s.setIndex(a);let c={value:0},l=new ht({uniforms:{...t,density:c},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      ${mu}
      uniform float clock,density;
      uniform vec3 sun,snowColor,sunTint,fogColor;
      attribute vec3 corner;
      varying vec2 st;
      varying vec4 tint;
      varying vec2 wind;
      void main(){
        float size=corner.z;
        float seed=position.y;
        float phase=seed*57.+clock*.53;
        float power=size<100.?.52:1.;
        vec2 velocity=vec2(1.77+.7*seed,.47);
        vec2 origin=position.xz*size+velocity*clock;
        vec2 delta=mod(origin-cameraPosition.xz+size*.5,size)-size*.5;
        float dist=length(delta);
        vec2 dir=delta/max(.01,dist);
        vec2 right=vec2(-dir.y,dir.x);
        float width=power*(11.+18.*seed);
        float wave=sin(phase+corner.x*4.);
        float height=power*(.93+1.69*seed+.31*wave);
        vec2 q=cameraPosition.xz+delta+right*width*corner.x;
        vec3 world=vec3(q.x,corner.y*height+.019,q.y);
        float gain=smoothstep(4.2,12.,dist)*(1.-smoothstep(.32,.495,dist/size));
        float scatter=pow(max(0.,dot(dir,sun.xz)),6.);
        vec3 back=mix(fogColor,snowColor,.52)+sunTint*scatter*(.49-.36*dusk);
        vec3 head=lightSpill(world,vec3(0.,1.,0.),1.);
        float lit=min(1.,head.r+head.b);
        st=corner.xy;
        wind=vec2(seed+corner.x*1.44-clock*.049,corner.y*.22+phase*.016);
        tint=vec4(back+head*.95,gain*density*(.71+.56*seed+lit*1.62));
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D heightTex;
      varying vec4 tint;
      varying vec2 wind,st;
      void main(){
        float coarse=texture2D(heightTex,wind).r;
        float fine=texture2D(heightTex,wind*2.89+vec2(.31,.013)).r;
        float cloud=smoothstep(.255,.696,coarse*.63+fine*.37);
        float band=smoothstep(.0,.14,st.y)*(1.-smoothstep(.16,.91,st.y-.32*(coarse-.42)));
        band*=1.-smoothstep(.23,.97,abs(st.x));
        gl_FragColor=vec4(tint.rgb,tint.a*band*(.13+.96*cloud));
        #include <colorspace_fragment>
      }`}),u=new ge(s,l);return u.frustumCulled=!1,u.renderOrder=6,e.add(u),{mesh:u,update(e,t,n){c.value=[.16,.23,.16,.29,.19][t]*(n?.56:1),s.setDrawRange(0,[30,62,82][e]*6*6)}}}var pg=e({World:()=>hg}),mg=new M,hg=class{constructor(e,t=`auto`,n={}){this.opts=n,this.renderer=new ln({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`}),this.eyes=new ds(e),this.chase=new us,this.renderer.info.autoReset=!1,this.quality=t,this.mobile=matchMedia(`(pointer:coarse)`).matches,this.auto=this.mobile?1:2,this.resScale=1,this.sampleTime=0,this.frames=0,this.lowFrames=this.fastFrames=this.upgradeDelay=0,this.overruns=0,this.scene=new gt,this.cam=new et(52,1,.085,1100),this.lakeLights=new pp,this.closeLamps=this.lakeLights.local,this.mirror=new em(this.renderer,this.scene),this.angle=-.83,this.orbitTarget=this.angle,this.age=0,this.foes=new Map,this.visitors=[],this.film=new x,this.parking=new b,this.resize()}async init(){let e=gf(),t=this.maps=await sp(),n=this.scene;this.panelsReady=e.then(e=>{e&&(t.coachwork=e,this.pendingSteel=!!this.driver,this.onArtwork?.())}),this.rearCamera=new et(24,3.5,.21,800),this.rearCamera.layers.set(1),this.rearCamera.userData.opticalView=2,this.mirror.cam.userData.opticalView=1,this.rearBuffer=new ar(336,96),t.rear=this.rearBuffer.texture,t.rear.userData.shared=!0,this.lastRear=-1,this.cabinLight=t.cabinLight=new cs,this.sunShadow=t.sunShadow=new co,this.renderer.initRenderTarget(this.sunShadow.target),this.lighting=cp(n,t),this.ice=_p(t,this.lighting,this.mirror,n),this.shore=og(t),n.add(this.shore),this.pad=ng(t),n.add(this.pad),this.flakes=cg(n,t.ice),this.spray=new ug(n,t.ice),this.traces=new dg(n,t.ice),ou(n),this.driftSnow=fg(n,t.ice),this.show=null,this.mirrorHidden=[this.ice.road,this.ice.ground,this.traces.mesh,this.spray.group,this.flakes.snow,this.driftSnow.mesh]}get performance(){return this.quality===`auto`?this.auto:this.quality===`high`?2:+(this.quality===`medium`)}setQuality(e){this.quality=e,this.auto=this.mobile?1:2,this.resScale=1,this.frames=0,this.sampleTime=0,this.lowFrames=this.fastFrames=this.upgradeDelay=0,this.overruns=0,this.aligned=void 0,this.trialFps=0,this.sizeDirty=!0}resize(e=!0){let t=innerWidth,r=innerHeight;if(!t||!r)return;this.sizeDirty=!1,this.viewport={width:t,height:r};let i=this.performance,a=this.mobile&&this.quality===`auto`;this.plan=le(this.opts.video,i,this.quality===`auto`);let{ratio:o,cap:s}=n(t,r,devicePixelRatio,i,a,this.plan.resolution,this.resScale),c=o,l=this.renderer.domElement;e&&this.trialFps&&(this.aligned=void 0,this.trialFps=this.frames=this.sampleTime=0);let u=!this.plan.resolution&&a&&(i===1||i===0&&this.aligned);this.alignment=u?k(devicePixelRatio,c,t*r,s,i===0):0;let d=this.aligned&&this.alignment;d&&(c=this.alignment),l.classList.toggle(`integerScale`,!!d&&c<devicePixelRatio),(l.width!==Math.floor(t*c)||l.height!==Math.floor(r*c)||c!==this.renderer.getPixelRatio())&&this.renderer.setDrawingBufferSize(t,r,c),this.cam.aspect=t/r,this.cam.clearViewOffset(),this.mirror.resize(t,r,this.plan.reflection===2),this.mirror.dirty=!0,this.mirror.enabled=this.plan.reflection>0,this.px=r*c,this.mirrorSkip=0,e&&(this.first=!0)}setLocation(e,t=!0,n=e.theme){let r=this.show!==t||this.theme!==n||!t&&e!==this.track;if(this.track=e,this.show=t,this.mirror.cam.layers.set(+!t),!r)return;this.clearRivals(),this.age=0,this.overruns=0,this.first=!0,this.angle=this.orbitTarget=-.835,this.dragged=!1,this.traces.clear(),this.spray.reset(),this.theme=n,this.lighting.set(n),this.ice.set(e,n,t),this.shore.userData.adjust(n);let i=e.arena&&!t?1.36:1;this.shore.scale.set(i,1,i),this.shore.position.set(t?0:e.cx,0,t?0:e.cz),this.pad.visible=t,t||this.built===e&&this.builtTheme===n||(this.route&&ai(this.route),this.route=tg(e,this.maps,n),ou(this.route),this.builtTheme=n,this.built=e,this.scene.add(this.route)),this.route&&(this.route.visible=!t),this.driver&&(this.driver.group.visible=!1);let a=this.lighting.capture;this.ice.uniforms.mirrorPower.value=0,this.flakes.snow.visible=!1,this.driftSnow.mesh.visible=!1,this.sunShadow.disable(),a.position.set(0,1.12,0),a.update(this.renderer,this.scene),this.flakes.snow.visible=!0,this.driftSnow.mesh.visible=!0,this.driver&&(this.driver.group.visible=!0),this.mirrorSkip=0}async prepareWorkshop(){if(this.workshop)return!0;if(!this.workshopLoading){let e=this.panelsReady.then(()=>this.maps.coachwork||gf(!1,!0)),t=this.kitTools||ie(()=>import(`./service-CRN2DYsG.js`),__vite__mapDeps([0,1,2,3]),import.meta.url).catch(()=>{let e=document.querySelector(`meta[name="baltym-workshop"]`)?.content;if(!/^assets\/service-[\w-]+\.js$/.test(e))return null;let t=new URL(e,location.href);return t.searchParams.set(`retry`,String(Date.now())),import(t.href)});this.workshopLoading=Promise.all([e,this.kitParts||gf(!0,!!this.kitFailed),t]).then(([e,t,n])=>(e&&(this.maps.coachwork=e),t&&(this.kitParts=t),n&&(this.kitTools=n),!e||!t||!n?!1:(this.workshop={parts:t,furnish:n.furnish,movingPanels:n.movingPanels,light:n.workshopLight},!0))).catch(()=>!1).finally(()=>{this.kitFailed=!this.workshop,this.workshopLoading=null})}return this.workshopLoading}setCar(e){let t=this.inspection&&this.workshop,n=JSON.stringify(e)+(t?`/inspection`:``);(n!==this.config||this.maps.coachwork&&!this.driver?.coachbuilt)&&(this.config=n,this.driver?.dispose(),this.driver=np(this.scene,e,this.maps,!1,!1,t),this.inspection&&(this.mirror.dirty=!0),this.mirrorSkip=0)}promoteShell(e,t){let n=this.show||this.first||t>=4||e.speed<2.5;if(!this.driver.coachbuilt&&t!==3){if(!n)return;this.setCar(this.driver.cfg),this.mirror.dirty=!0;return}let r=!this.driver.coachbuilt;for(let[e,t]of this.foes)if(!t.coachbuilt){if(n||t.range>625){this.introduce(e,t.cfg);return}r=!0}this.pendingSteel=r}prepareCabin(e,t){if(this.driver.ready||this.show||(this.driver.ready=!0,t===3))return;let n=this.renderer;n.setScissor(0,0,1,1),n.setScissorTest(!0);try{this.render(0,e,[],3)}finally{n.setScissorTest(!1),n.setScissor(0,0,this.viewport.width,this.viewport.height),this.eyes.active=!1,this.first=!0}}clearRivals(){for(let e of this.foes.values())e.dispose();this.foes.clear()}introduce(e,t){this.foes.get(e)?.dispose(),this.foes.set(e,np(this.scene,t,this.maps,!0,!!this.track?.arena))}remove(e){this.foes.get(e)?.dispose(),this.foes.delete(e)}inspectAt(e,t){let{group:n,shadow:r,beams:i}=this.driver,a=[];n.traverseVisible(e=>{e.isMesh&&e!==r&&e!==i&&e.material.visible&&a.push(e)});let o=new rt,{width:s,height:c}=this.viewport;return o.setFromCamera({x:e*2/s-1,y:1-t*2/c},this.cam),o.intersectObjects(a,!1)[0]?.point}showcase(e,n=!1){if(this.inspection)return this.inspection.place(e);let r=this.cam,{width:i,height:a}=this.viewport,o=i/a,s=o<.94,c=this.orbitTarget+(this.dragged?0:.054*Math.sin(this.age*.27));this.angle=u(this.angle,c,10,e);let l=!n&&this.welcoming,d=l?s?0:Math.min(.314,Math.max(.164,240/i)):s?.024:n?a<530?-.213:-.183:.177,f=l?s?-.301:.008:s?n?-.235:-.018:n?-.041:.021,p=n?6.8:6.55,m=l?s?Math.max(5.16,o*6.5):Math.max(7.14,4.04*o,2.48/(.5-d)):s?n?5.42:5.03:n?Math.max(8.29,4.23*o):Math.max(7.18,3.91*o),h=n&&this.repairSpot;this.zoomDent=n?u(this.zoomDent||0,+!!h,9,e):0,this.aimDent=n?u(this.aimDent||0,h?h.z:0,8,e):0;let g=this.zoomDent,_=m*(1-g)+g*(s?Math.max(3,o*5):Math.max(4.9,3.04*o));r.fov=2*Math.atan(_/(2*p*o))/t;let v=n?.196-.055*g:.124;r.position.set(Math.sin(this.angle)*p,.66+p*v,-Math.cos(this.angle)*p+this.aimDent),r.up.set(0,1,0),r.lookAt(0,.69-.08*g,.254*(1-g)+this.aimDent),r.setViewOffset(i,a,-d*i,-f*a,i,a),r.updateMatrixWorld()}follow(e,t,n,r){let i=this.cam,a=this.first||this.lastMode!==t;i.clearViewOffset();let o=innerWidth/innerHeight<.94,c=this.chase.sample(e,t===1,n,a),d=this.chase.speed,f=Math.sin(c),p=-Math.cos(c),m=e.impact*Math.sin(this.age*37)*.029;if(i.up.set(0,1,0),t===3)this.eyes.update(this,e,n,a);else if(t===2){let t=e.yaw-ls(e)*.27,n=E(e,this.driver.cfg.springs),r=Math.sin(e.yaw),a=-Math.cos(e.yaw);i.position.set(e.x+r*.67+a*.244,1.228+n.y+n.pitch*.74+m,e.z+a*.67-r*.244),i.lookAt(i.position.x+Math.sin(t)*13,.37,i.position.z-Math.cos(t)*13),i.fov=(o?85:68)+d*8,i.rotateZ(-n.roll*.74)}else{let c=t===1,h=0,g=0,_=0,v=0,y=0,b=s(.8,.47,innerWidth/innerHeight);for(let t of r){let n=t.x-e.x,r=t.z-e.z,i=1-s(7,14,Math.hypot(n,r)),a=n*f+r*p,o=(r*f-n*p)*i*(1-s(5,12,Math.abs(a)));y=Math.max(y,o),v=Math.min(v,o),h=Math.max(h,i*l(-a-4,0,3.4)),g=Math.max(g,i*s(.8,3.4,-a)),_=Math.max(_,i*s(.8,3.4,a))}this.reach=a?h:u(this.reach,h,h>this.reach?6:2.6,n),this.behind=a?g:u(this.behind,g,g>this.behind?3.4:1.8,n),this.ahead=a?_:u(this.ahead,_,2.5,n);let x=l((v+y)*.36,-2,2)*b,S=s(1.75,6,y-v)*b;this.pairPan=a?x:u(this.pairPan,x,3.4,n),this.pairWidth=a?S:u(this.pairWidth,S,3.2,n);let C=this.behind,w=this.ahead*(1-C),T=(c?8.4:5.44)+d*1.12+(o?1.28:0)+(this.mobile?.55:0)+(c?2.5:5.15)*C+this.reach*(o?.6:.99)+.26*w+2.9*this.pairWidth,E=c?11.42+d*1.84+1.32*C:2.85+d*.48+(o?.86:0)+1.85*C+.75*w+1.15*this.pairWidth,D=(c?3.43:2.76)+(o?1.36:0)+d*1.03-(c?5.14:5.58)*C-this.reach*.35-.28*w,O=e.x-p*this.pairPan,k=e.z+f*this.pairPan;if(i.position.set(O-f*T,E+m,k-p*T),i.lookAt(O+f*D,.61+m*.38,k+p*D),i.fov=(c?56:o?60:57.8)+d*5+(o?15:0),i.rotateZ(c?0:-e.roll*.19),this.mobile||o){let e=c?.038:o?.062+.022*b:.041;i.setViewOffset(innerWidth,innerHeight,0,e*innerHeight,innerWidth,innerHeight)}}i.updateProjectionMatrix(),i.updateMatrixWorld(),this.lastMode=t}project(e){return mg.set(e.x,1.96,e.z).project(this.cam),mg.z<0||mg.z>=1||Math.abs(mg.x)>.95||Math.abs(mg.y)>.97?null:{x:(mg.x*.5+.5)*this.viewport.width,y:(.5-mg.y*.5)*this.viewport.height}}wake(e,t){let n=this.plan.snow===0;e.wake(t,(e,t,r)=>{let i=3;for(let a of t){let t=this.foes.get(a.id);if(!(!t||(a.x-e.x)**2+(a.z-e.z)**2>4225)&&(this.spray.emit(a,r,n?.41:.64,null,t.center,t.cfg.model,t),this.traces.push(a,a.id,t.center),!--i))break}this.traces.push(e,`self`,this.driver.center),this.spray.emit(e,r,n?.57:1,null,this.driver.center,this.driver.cfg.model,this.driver),this.spray.tick(r,this.theme,!1),this.traces.tick(r)})}render(e,t=rp,n=[],r=0,i=!1,a=e){innerWidth!==this.viewport.width||innerHeight!==this.viewport.height?this.resize():this.sizeDirty&&this.resize(!1),this.pendingSteel&&this.promoteShell(t,r),this.age+=e,this.ice.uniforms.clock.value=this.age,this.eyes.active=r===3&&!this.show;let o=this.performance,c=this.plan,l=this.cam;this.show?this.showcase(e,i):r===7&&this.track.arena?(this.parking.place(l,t,n,e),this.lastMode=r):r>=4?(this.film.update(this,t,n,r,e),this.lastMode=r):this.follow(t,r,r===3?a:e,n);let u=this.first||this.mirror.dirty||this.opticalMode!==r;this.opticalMode=r;let d=this.inspection?.still,f=c.reflection>0&&(u||(d?this.lastInspectionPose!==this.driver.swing?.revision||this.lastInspectionClose!==this.inspection.detailed||this.age-(this.lastInspectionIce??-1)>=.14:c.reflection===2||++this.mirrorSkip%2==0));this.inspection&&f&&(this.lastInspectionPose=this.driver.swing?.revision,this.lastInspectionClose=this.inspection.detailed,this.lastInspectionIce=this.age),this.ice.uniforms.mirrorPower.value=+this.mirror.enabled,this.ice.uniforms.held.value=+(this.mirror.enabled&&!f),this.lakeLights.update((this.show?this.pad:this.route).userData.lamps,t,l,this.ice.uniforms),this.driver.update(t,l,this.lighting.sun,r===3&&!this.show,e,this),this.ice.light(t,this.driver,l);let m=this.show?null:this.route.userData.snow;this.show||(this.route.userData.bend?.(e,t,n,this.first),this.route.userData.signal?.(t.signal||0));let h=this.track?.arena,g=this.visitors;this.detailBudget=1,g.length=0;for(let e of this.foes.values())e.group.visible=!1;for(let e of n){let n=this.foes.get(e.id);if(!n)continue;let r=(e.x-t.x)**2+(e.z-t.z)**2;r>(h?310:150)**2||(n.group.visible=!0,n.pose=e,n.range=r,n.priority=r*(n.lit?.86:1)*(n.nearAllowed?.81:1),g.push(n))}(h||g.length>1)&&g.sort((e,t)=>e.priority-t.priority);let _=p[c.cars];for(let t=0;t<g.length;t++){let n=g[t],r=n.pose;if(n.nearAllowed=t<_,n.update(r,l,this.lighting.sun,!1,e,this),n.lit=t<3&&(!h||n.range<4225),n.lit&&this.ice.light(r,n,l,t+1),h&&n.range>(o===0?66:95)**2)continue;let i=[.32,.64,.86][c.snow]*(h?(t<_?1:.28)*(1-.85*s(21,87,Math.sqrt(n.range))):1);this.spray.emit(r,e,i,m?.press(r),n.center,n.cfg.model,n),this.traces.push(r,r.id,n.center)}pu(this.ice.uniforms),this.show||this.traces.push(t,`self`,this.driver.center),this.traces.tick(e),this.driftSnow.update(c.snow,this.theme,this.show),this.flakes.update(e,ip[this.theme].flakes*[.24,.77,1][c.snow],this.px,this.show||r>3?null:t,this.show?null:this.closeLamps[0]),this.spray.emit(t,e,[.51,.89,1.12][c.snow],m?.press(t),this.driver.center,this.driver.cfg.model,this.driver),this.spray.tick(e,this.theme);let v=this.renderer;if(v.info.reset(),u||c.shadow!==1||(c.reflection===1?!f:!this.skipShadow)||e>.032||this.eyes.active||this.inspection?(this.sunShadow.draw(this,t,c.shadow),this.skipShadow=!0):this.skipShadow=!1,this.eyes.active&&this.cabinLight.draw(this,t,c.shadow),f){let e=this.eyes.active?this.driver.group:this.show?this.driver.shadow:null;this.mirror.draw(l,this.mirrorHidden,e)}if(r===3&&!this.show&&(this.first||this.age<this.lastRear||(o===1?!f:this.age-this.lastRear>=(o===2?.015:.078)))){this.lastRear=this.age;let e=this.rearCamera,n=Math.sin(t.yaw),r=Math.cos(t.yaw);e.position.set(t.x-.64*n,1.276,t.z+.64*r),e.lookAt(e.position.x-n*15,.52,e.position.z+r*15),this.driver.group.visible=!1,this.ice.uniforms.glints.value=0,this.ice.uniforms.mirrorPower.value=0;let i=this.spray.material.uniforms;i.reflected.value=1,v.setRenderTarget(this.rearBuffer),v.render(this.scene,e),v.setRenderTarget(null),this.ice.uniforms.glints.value=1,this.ice.uniforms.mirrorPower.value=+!!this.mirror.enabled,this.driver.group.visible=!0,i.reflected.value=0}v.render(this.scene,l),this.first=!1}adapt(e){if(e<=0||this.quality!==`auto`)return;if(this.overruns=e>=.1?(this.overruns||0)+1:0,this.overruns>=4&&(this.auto>0||this.resScale>.731)){this.auto=0,this.trialFps=0,this.resScale=.73,this.lowFrames=this.fastFrames=this.sampleTime=this.frames=0,this.upgradeDelay=6,this.sizeDirty=!0;return}if(this.age<1.2||(this.sampleTime+=Math.min(.12,e),this.frames++,this.sampleTime<1.6))return;let t=this.frames/this.sampleTime;if(this.sampleTime=this.frames=0,this.upgradeDelay=Math.max(0,this.upgradeDelay-1),this.trialFps)this.aligned=t>=28&&t>this.trialFps*1.18,this.trialFps=0,this.sizeDirty=!0;else if(t<40&&this.alignment&&this.aligned===void 0){this.trialFps=t,this.aligned=this.sizeDirty=!0,this.fastFrames=this.lowFrames=0;return}let n=this.aligned&&this.alignment,r=n?29:this.mobile&&this.auto?49:this.auto?43:36;if(this.lowFrames=t<r?this.lowFrames+1:0,this.fastFrames=t>56&&!this.upgradeDelay?this.fastFrames+1:0,(this.lowFrames>=2||t<24)&&(this.auto>0||this.resScale>.731)){if(n&&this.auto===0)return;!n&&this.mobile&&this.auto>0&&t>=36&&this.resScale>.83?this.resScale=Math.max(.82,this.resScale-.09):this.auto>0?(this.auto--,this.resScale=this.auto===0?1:Math.min(1,this.resScale+.06)):this.resScale=Math.max(.73,this.resScale-.09),this.upgradeDelay=10}else if(this.fastFrames>=6&&(this.auto<2||this.resScale<.999))this.resScale<.999?this.resScale=Math.min(1,this.resScale+.09):this.auto++;else return;this.fastFrames=this.lowFrames=0,this.sizeDirty=!0}};export{hg as World,z as _,ga as a,W as c,H as d,K as f,R as g,U as h,ea as i,B as l,V as m,_o as n,ca as o,G as p,oo as r,q as s,pg as t,mi as u,F as v};