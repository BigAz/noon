// the ones who look after you
import {T,V3,PI,R,cl,mix,hyp,ease,scene,ren,cam} from './vhs.js';
import {mk,caster,patch} from './mats.js';import {Q,me,cy,wuv} from './world.js';
import {restAttr} from './face.js';import {maw,chest} from './maw.js';
import {clone as skClone} from './lib/SkeletonUtils.js';
const UP=V3(0,1,0);
export function person(n,mats={}){const o=skClone(Q[n]);o.b={};o.rest={};o.pt={};o.traverse(q=>{if(q.isBone){o.b[q.name]=q;o.rest[q.name]=q.position.clone()}if(q.isMesh){q.frustumCulled=false;const k=q.material.name;q.userData.mat=k;o.pt[k]=q;q.material=mk(mats[k]||k);q.castShadow=q.receiveShadow=true;q.layers.enable(2);if(k==='veil'){q.castShadow=false;q.layers.disable(2);o.veil=q;q.renderOrder=3}if(k==='hat'||k==='void')q.visible=false}});o.ph=0;if(n==='keeper'){restAttr(o);o.fl={bare:0,nk:0,coat:0,paper:0};fit(o);for(const k of['skin','eyes','teeth'])if(o.pt[k])o.pt[k].visible=false}return o}
// what he has on. coat: 1 a coat on a hook, with a hat over it. 2 somebody is in it
export function fit(o){const p=o.pt,f=o.fl;if(!f)return;const b=!f.bare,c=f.coat,on={hood:b&&!c,void:b&&!!c,hoop:b&&!f.paper&&!c,veil:b&&!f.paper&&!c,hat:b&&!!c,suit:!c&&!f.nk,apron:!c&&!f.nk,strap:!c&&!f.nk,glove:c!==1&&!f.nk,boot:c!==1&&!f.nk};for(const k in on)if(p[k])p[k].visible=on[k]}
const B=(o,n)=>o.b[n];
export function rest(o){for(const k in o.b)o.b[k].rotation.set(0,0,0);o.b.root.position.copy(o.rest.root)}
// a = how far down the arms hang, f = forward, e = elbow
export function arms(o,a=.72,f=0,e=.12,sp=0){const b=o.b;b.upperarm01_L.rotation.set(-f,sp,-a);b.upperarm01_R.rotation.set(-f,-sp,a);b.lowerarm01_L.rotation.set(-e,0,0);b.lowerarm01_R.rotation.set(-e,0,0)}
export function walk(o,p,k=1,a=.74){const s=Math.sin(p)*k,b=o.b;b.upperleg01_L.rotation.x=-s*.50;b.upperleg01_R.rotation.x=s*.50;b.lowerleg01_L.rotation.x=Math.max(0,-Math.cos(p))*.80*k;b.lowerleg01_R.rotation.x=Math.max(0,Math.cos(p))*.80*k;b.foot_L.rotation.x=s*.18;b.foot_R.rotation.x=-s*.18;b.upperarm01_L.rotation.set(s*.22,0,-a);b.upperarm01_R.rotation.set(-s*.22,0,a);b.root.position.y=o.rest.root.y+Math.abs(Math.cos(p))*.022*k-.008*k;b.spine03.rotation.y=s*.07;b.spine01.rotation.z=s*.02}
export function bend(o,x,y=0,z=0){const b=o.b;for(const k of['spine05','spine04','spine03','spine02','spine01'])b[k].rotation.set(x/5,y/5,z/5)}
export function nod(o,x,y=0,z=0){const b=o.b;for(const k of['neck01','neck02','neck03','head'])b[k].rotation.set(x/4,y/4,z/4)}
export const jaw=(o,k)=>{o.b.jaw.rotation.x=k*.55;o.b.jaw.position.y=o.rest.jaw.y-k*.03};
export const headAt=(o,v=V3())=>{o.updateMatrixWorld(true);return o.b.head.getWorldPosition(v)};
export function curl(o,k,side='LR'){const b=o.b;for(const n in b){const m=/^finger(\d)-(\d)_(L|R)$/.exec(n);if(m&&side.includes(m[3])){const d=+m[1];b[n].rotation.x=d===1?k*.18:k*(.30+.18*m[2])}}}
// what is behind the veil has something wrong with the mouth
export function mandibles(o){const g=new T.Group(),mt=mk('shell');const mkm=s=>{const c=new T.CatmullRomCurve3([V3(s*.020,0,0),V3(s*.040,-.008,.022),V3(s*.040,-.018,.052),V3(s*.018,-.026,.074),V3(s*.002,-.028,.080)]);const ge=new T.TubeGeometry(c,18,.0085,9,false),p=ge.attributes.position;for(let i=0;i<=18;i++){const q=c.getPoint(i/18),k=1-.80*(i/18)**1.5+(i%5===0?.14:0);for(let j=0;j<=9;j++){const a=i*10+j;p.setXYZ(a,q.x+(p.getX(a)-q.x)*k,q.y+(p.getY(a)-q.y)*k*1.15,q.z+(p.getZ(a)-q.z)*k)}}ge.computeVertexNormals();const h=new T.Group(),m=me(ge,mt);m.position.x=-s*.020;h.position.set(s*.018,0,0);h.add(m);g.add(h);return h};
 g.l=mkm(1);g.r=mkm(-1);for(const[x,y,l]of[[.008,-.014,.030],[-.008,-.014,.030],[.014,-.020,.024],[-.014,-.020,.024]]){const e=me(new T.CapsuleGeometry(.0026,l,3,7).rotateX(PI/2-.5),mt,[x,y,.012]);g.add(e);(g.p||=[]).push(e)}
 g.position.set(0,-.040,.080);o.b.head.add(g);g.visible=false;o.md=g;o.mdk=0;o.setM=(k,t=0)=>{g.l.rotation.y=.15+k*.85;g.r.rotation.y=-.15-k*.85;g.p.forEach((e,i)=>{e.rotation.x=Math.sin(t*23+i*1.9)*.35*(.3+k)})};o.setM(0);caster(g);return o}
export const unveil=(o,k)=>{if(o.fl){o.fl.bare=k?1:0;fit(o)}if(o.maw)o.swap(k?1:0)};
// take its old head off
export function headOn(o){const m=o.maw=maw();o.old=[];o.traverse(q=>{if(q.isMesh&&['skin','eyes','teeth'].includes(q.userData.mat))o.old.push(q)});o.b.head.add(m.g);o.swap=k=>{m.g.visible=!!k;for(const q of o.old)q.visible=!k&&!o.fl};o.swap(1);return o}
// ---- six legs. three down, three up
const BT={hip:{F:[.085,.105,.215],M:[.095,.095,.06],B:[.09,.095,-.06]},len:{F:[.165,.17,.13],M:[.185,.19,.15],B:[.215,.25,.17]},yaw:{F:.85,M:.05,B:-.80}};
export function beetle(size=.03){const g=new T.Group(),q=Q.beetle,get=n=>{const s=q.getObjectByName(n).clone();s.traverse(e=>{if(e.isMesh){e.material=mk(e.material.name);e.castShadow=e.receiveShadow=true;e.layers.enable(2)}});s.position.set(0,0,0);return s};g.body=new T.Group();g.body.add(get('body'));g.add(g.body);g.legs=[];
 for(const s of[1,-1])for(const k of['F','M','B']){const h=BT.hip[k],l=BT.len[k],a=new T.Group(),f=new T.Group(),t=new T.Group(),e=new T.Group();a.position.set(s*h[0],h[1],h[2]);f.add(get(k+'f'));t.position.x=l[0];t.add(get(k+'t'));e.position.x=l[1];e.add(get(k+'s'));t.add(e);f.add(t);a.add(f);g.body.add(a);const y=-BT.yaw[k];g.legs.push({a,f,t,e,y0:s>0?y:PI-y,s,i:(k==='M'?1:0)^(s>0?0:1)})}
 g.scale.setScalar(size);g.ph=0;
 g.step=(d,am=1)=>{g.ph+=d;for(const L of g.legs){const p=g.ph+L.i*PI,sw=Math.sin(p)*.30*am,up=Math.max(0,Math.cos(p))*am;L.a.rotation.y=L.y0+sw*L.s;L.f.rotation.z=.62+up*.34;L.t.rotation.z=-1.55-up*.10;L.e.rotation.z=.80-up*.2}g.body.position.y=Math.abs(Math.sin(g.ph))*.008*am;g.body.rotation.z=Math.sin(g.ph)*.02*am};g.step(0,0);
 // on its back, going nowhere
 g.flail=(t,k=1)=>{g.legs.forEach((L,i)=>{L.a.rotation.y=L.y0+Math.sin(t*(5+i*.7)+i*2)*.35*k;L.f.rotation.z=.9+Math.sin(t*(7+i*.5)+i)*.45*k;L.t.rotation.z=-1.2+Math.sin(t*(8-i*.4)+i*1.3)*.6*k})};return g}

// drawn in the first sliver of the depth range, so a wall can never swallow it
const GL_=ren.getContext();export const front=(m,on=()=>true)=>{if(!m.isMesh)return;m.onBeforeRender=(r,s,c)=>{if(c===cam&&on())GL_.depthRange(0,.03)};m.onAfterRender=(r,s,c)=>{if(c===cam)GL_.depthRange(0,1)}};
// ---- only for when he is too close. the head goes where it is told
export function faceRig(){const o=headOn(person('keeper'));rest(o);arms(o,.74);o.updateMatrixWorld(true);const h=o.b.head.getWorldPosition(V3());const g=new T.Group(),i=new T.Group();i.add(o);o.position.set(-h.x,-h.y-.005,-h.z-.07);g.add(i);g.o=o;g.i=i;g.top=1;g.visible=false;o.traverse(m=>front(m,()=>g.top));
 g.bare=(k,nk)=>{o.fl.nk=nk?1:0;unveil(o,k);chest(nk)};g.bare(1);
 g.at=(cam,x,y,d,r=0,px=0,ya=0)=>{g.quaternion.copy(cam.quaternion);g.position.set(x,y,-d).applyQuaternion(cam.quaternion).add(cam.position);i.rotation.set(px,ya,r)};
 g.mouth=(k,m=0,t=0,q)=>o.maw.set(k,m,t,q);return g}
