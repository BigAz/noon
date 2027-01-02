// your sister. they let her keep her hands
import {T,V3,PI,R,cl,mix,ease,hyp,scene,cam} from './vhs.js';
import {patch,load,mk} from './mats.js';import {board,me} from './world.js';
import {person,rest,arms,bend,nod,front,curl} from './people.js';import {Hair} from './run.js';
import D,{R as Q} from './m/amy.js';
const un=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
const mo={value:0},br={value:0};
function geo(n){const[v,k,s]=D[n],b=un(s);let o=0;const rd=(A,c,m=v)=>{const a=new A(b,o,m*c);o+=Math.ceil(a.byteLength/4)*4;return a},f=(a,s)=>{const r=new Float32Array(a.length);for(let i=0;i<a.length;i++)r[i]=a[i]*s;return r},at=(a,c)=>new T.BufferAttribute(a,c);const g=new T.BufferGeometry(),P=Q/32767,two=n!=='hair';
 g.setAttribute('position',at(f(rd(Int16Array,3),P),3));if(two)g.setAttribute('aO',at(f(rd(Int16Array,3),P),3));g.setAttribute('normal',at(f(rd(Int8Array,3),1/127),3));if(two)g.setAttribute('aN',at(f(rd(Int8Array,3),1/127),3));if(n==='in')g.setAttribute('color',at(f(rd(Uint8Array,3),1/255),3));else g.setAttribute('uv',at(f(rd(Uint16Array,2),1/65535),2));g.setIndex(at(new Uint16Array(rd(Uint16Array,1,k)),1));return g}
// it goes in and out, where there ought to be a hole
const two=(o,key)=>{const m=new T.MeshStandardMaterial(o);patch(m,{key,un:{mo,br},fp:key==='sis'?'varying float vY;':'',fc:key==='sis'?'diffuseColor.rgb*=mix(.05,1.,smoothstep(-.158,-.108,vY));':'',vp:'attribute vec3 aO,aN;uniform float mo,br;'+(key==='sis'?'varying float vY;':''),vb:(key==='sis'?'vY=position.y;':'')+'transformed=mix(position,aO,mo);transformed.z+=br*.010*mo*smoothstep(.030,.0,abs(position.x))*smoothstep(.075,.030,abs(position.y+.060))*smoothstep(.06,.10,position.z);'});const b=m.onBeforeCompile;m.onBeforeCompile=s=>{b(s);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(mix(normal,aN,clamp(mo,0.,1.)));')};return m};
export const A_={o:null,g:null,i:null,eyes:[],top:0,mo:0,moW:0,mk:9,lx:0,ly:0,lxW:0,lyW:0,lk:14,trem:0,on:false,mode:'stand'};
export function buildSis(){const a=A_,o=a.o=person('amyb',{skin:'sskin',suit:'gown'}),t=n=>load(n,false,false),h=a.h=new T.Group(),add=(g,m)=>{const q=new T.Mesh(g,m);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;h.add(q);return q};
 add(geo('skin'),two({map:t('amy_c'),normalMap:t('amy_n'),roughnessMap:t('amy_r'),roughness:1},'sis'));a.str=add(geo('in'),two({vertexColors:true,roughness:.30},'siss'));a.str.castShadow=false;{const cp=add(new T.SphereGeometry(1,24,16,0,2*PI,0,1.72),mk('hair',null,{color:'#4a2415',roughness:.75}));cp.scale.set(.084,.101,.103);cp.position.set(0,.066,-.008);cp.rotation.x=-.46;cp.castShadow=false}
 // green. hers were always green
 const e=board(256,256,(x,w,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d9d2c6');g.addColorStop(.30,'#cfc3b6');g.addColorStop(.55,'#a8554a');g.addColorStop(1,'#6a2420');x.fillStyle=g;x.fillRect(0,0,w,H);x.lineWidth=1.1;for(let i=0;i<46;i++){let X=R()*w,Y=150-R()*20;x.strokeStyle=`rgba(${150+R()*50|0},30,26,${.25+.45*R()})`;x.beginPath();x.moveTo(X,Y);while(Y>46+R()*50){X+=(R()-.5)*13;Y-=5+R()*9;x.lineTo(X,Y)}x.stroke()}
  x.fillStyle='#26311f';x.fillRect(0,0,w,36);for(let i=0;i<300;i++){const X=R()*w;x.strokeStyle=`rgba(${80+R()*70|0},${112+R()*60|0},${78+R()*44|0},${.20+.5*R()})`;x.lineWidth=1+R();x.beginPath();x.moveTo(X,10+R()*6);x.lineTo(X+(R()-.5)*3,31);x.stroke()}x.fillStyle='rgba(12,16,10,.75)';x.fillRect(0,32,w,4);x.fillStyle='#020202';x.fillRect(0,0,w,10.5)});
 const eg=new T.SphereGeometry(.0139,28,20);eg.rotateX(PI/2);const em=patch(new T.MeshStandardMaterial({map:e.t,roughness:.05}),{key:'eyeb'});a.eyes=D.eye.map(p=>{const q=add(eg,em);q.castShadow=false;q.position.set(p[0],p[1],p[2]+.0006);return q});
 o.b.head.add(h);a.b=o.b;a.limb=[];o.traverse(q=>{if(q.isSkinnedMesh)a.limb.push(q)});
 // the one you made for her
 a.band=band();o.b.wrist_R.add(a.band);a.band.position.set(0,.0,0);a.band.rotation.set(0,0,PI/2);
 a.g=new T.Group();a.i=new T.Group();a.i.add(o);a.g.add(a.i);a.g.visible=false;scene.add(a.g);a.hair=new Hair(o.b.head,104,14,.46,{c:'#f4cfae',k:[1.36,1.62,1.66],nf:[.045,.07],part:1.02});scene.add(a.hair.m);a.hair.m.visible=false;front(a.hair.m,()=>a.top);a.hp=V3();a.g.traverse(m=>front(m,()=>a.top));rest(o);arms(o,.74);o.updateMatrixWorld(true);a.hr=o.b.head.getWorldPosition(V3()).add(V3(0,.0327,.060));curl(o,.25);return a}
// beads. three of them have letters on
export function band(r=.033){const g=new T.Group(),c=['#a82a22','#2c5a94','#c9a22c','#3c7a44','#d8d2c2'];for(let i=0;i<19;i++){const a=i/19*2*PI,l=i<3,q=me(l?new T.BoxGeometry(.0095,.0095,.0080):new T.SphereGeometry(.0046,8,6),mk('plast',null,{color:l?'#ddd8ca':c[(i*3)%5],roughness:.32}),[Math.cos(a)*r,Math.sin(a)*r*.82,0],{cs:false});q.rotation.z=a;g.add(q)}return g}
// stood somewhere. y0: how far the floor is
export const stand=(x,z,yaw,y=0)=>{const a=A_;a.mode='stand';a.top=0;a.g.visible=true;a.i.position.set(0,0,0);a.i.rotation.set(0,0,0);a.i.scale.setScalar(.95);a.o.position.set(0,0,0);a.g.position.set(x,y,z);a.g.rotation.set(0,yaw,0)};
// just her face, where you want it. v: between her eyes
export const face=(v,yaw,p=0,r=0,top=0)=>{const a=A_;a.mode='head';a.top=top;a.g.visible=true;a.i.scale.setScalar(1);a.o.position.copy(a.hr).multiplyScalar(-1);a.i.rotation.set(p,0,r);a.g.position.copy(v);a.g.rotation.set(0,yaw,0)};
// in front of your own
export const faceCam=(x,y,d,r=0,p=0,ya=0,top=1)=>{const a=A_;a.mode='head';a.top=top;a.g.visible=true;a.i.scale.setScalar(1);a.o.position.copy(a.hr).multiplyScalar(-1);a.g.quaternion.copy(cam.quaternion);a.g.position.set(x,y,-d).applyQuaternion(cam.quaternion).add(cam.position);a.i.rotation.set(p,ya,r)};
// one eye, exactly where you are looking
export const eyeAt2=(d,r=0,ya=0,p=0)=>{faceCam(0,0,d,r,p,ya,1);const a=A_;a.g.updateMatrixWorld(true);const e=a.eyes[0].getWorldPosition(V3()),w=V3(0,0,-d).applyQuaternion(cam.quaternion).add(cam.position);a.g.position.add(w.sub(e));a.g.updateMatrixWorld(true)};
export const gone=()=>{const a=A_;a.g.visible=false;a.hair.m.visible=false;a.top=0;a.mo=a.moW=0;a.trem=0;a.lx=a.ly=a.lxW=a.lyW=0;a.post=null;rest(a.o);arms(a.o,.74);curl(a.o,.25);for(const q of a.limb)q.visible=true;a.band.visible=true};
// m: how hard she is trying to open it
export const open2=(m,snap)=>{A_.moW=m;if(snap)A_.mo=m};export const see2=(x,y,snap)=>{A_.lxW=x;A_.lyW=y;if(snap){A_.lx=x;A_.ly=y}};
// look at something, with just her eyes
export const eyesOn=v=>{const a=A_,q=V3();a.h.updateWorldMatrix(true,false);q.copy(v);a.h.worldToLocal(q);q.y-=.0327;q.z-=.088;see2(cl(Math.atan2(q.x,q.z),-.75,.75),cl(Math.atan2(q.y,hyp(q.x,q.z)),-.5,.5))};
export function tickSis(dt,t){const a=A_;if(!a.g)return;const on=a.g.visible;if(!on){a.hair.m.visible=false;return}a.mo=mix(a.mo,a.moW,1-Math.exp(-dt*a.mk));a.lx=mix(a.lx,a.lxW,1-Math.exp(-dt*a.lk));a.ly=mix(a.ly,a.lyW,1-Math.exp(-dt*a.lk));const j=a.trem;mo.value=a.mo*(1+.10*j*Math.sin(t*31)+.05*j*Math.sin(t*53));br.value=Math.sin(t*(3.2+4*j));const n=Math.floor(t*6.5),h=k=>{const s=Math.sin((n+k)*127.1)*43758.5;return(s-Math.floor(s)-.5)};a.eyes.forEach(e=>e.rotation.set(-a.ly+h(1)*.05,a.lx+h(2)*.07,0));a.post?.(a.o,t,dt);/* it is only hair. it takes a moment to catch up with her */{const h=a.hair,q=V3();a.g.updateMatrixWorld(true);q.setFromMatrixPosition(a.o.b.head.matrixWorld);h.z=a.i.scale.x;h.fl=-9;h.body(a.o);if(!h.m.visible||q.distanceTo(a.hp)>.22)h.reset();a.hp.copy(q);h.m.visible=true;h.tick(dt)}}
export {rest,arms,bend,nod,curl};
