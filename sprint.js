// it is a long way off. and then it is not
import {T,V3,C,cam,scene,PI,R,cl,mix,ease,hyp,resetExposure} from './vhs.js';
import {G} from './mats.js';import {O,X,pt,hemi,lamp,sA,sB,torch} from './world.js';
import * as RU from './run.js';import {headAt} from './people.js';
import {A,play,silence,scare,duck,stopLoops,loop} from './audio.js';
import {P,S,clk,wait,until,go,each,opt,hud,redraw,sub,hint,act} from './game.js';
import {FP} from './fp.js';import {loc,key,open} from './jump.js';
const {st,SP}=RU,at=(x,y,z)=>[x+RU.ho.value.x,y,z+RU.ho.value.z];
const crack_=n=>crack(n);export const crack=(n,g=1)=>play('ctr'+n,{g:1.35*g,at:at(st.c.x,1.0,st.c.z),room:'*',ref:5.5,j:.04,wet:.35});
export const lampsUp=async(...L)=>{for(const i of L){play('lmp'+(i%2),{g:1.25,at:at(0,2.4,RU.LZ(i)),room:'*',ref:3.2});RU.lampOn(i,1.1);await wait(.045);RU.lampOn(i,.15);await wait(.07);RU.lampOn(i,1.55);await wait(.06)}};
const gone=()=>{const g=O.gurn;g.position.set(...g.p0);g.rotation.set(...g.r0)};
// ---- over backwards. t: how long she takes about it
export async function bendOver(t=1,crack=crack_){const w=st.w,slap=(k,d,x)=>play('hs'+k,{g:1.3,d,at:at(x,.1,st.c.z+.6),room:'*',ref:5});Object.assign(w,{ny:0,nz:0,lk:1,ro:0});Object.assign(st.c,{lk:1,ro:0});w.tr=.35;crack(5);Object.assign(w,{sb:-.50,rx:-.08,dz:.05,aL:.30,al:1.12});await wait(.34*t);crack(6);Object.assign(w,{aR:.34,al:1.28,sr:.16});await wait(.27*t);crack(0);Object.assign(w,{sb:-1.25,rx:-.30,dz:.13,dy:-.05,aL:.58,aR:.50,ro:.35,sr:0});await wait(.40*t);crack(3);Object.assign(w,{sb:-1.90,rx:-.60,dz:.13,dy:-.19,aL:.92,ro:1.30});await wait(.17*t);crack(1);Object.assign(w,{aR:.88,ro:1.9});await wait(.30*t);crack(6);Object.assign(w,{sb:-1.65,rx:-1.0,dz:.0,dy:-.32,aL:1,aR:1,ro:2.7});await wait(.10);slap(0,0,0);slap(2,.06,.2);await wait(.36*t);crack(2);Object.assign(w,{sb:-.55,rx:-1.50,dy:-.50,dz:-.25,ro:PI,cu:.10})}
// ---- the whole length of it, at you. when this comes back you cannot see anything
export async function rush(o={}){const g=RU.RN.cur,c=st.c,man=g===RU.RN.man,f0=cam.fov,k0=C.key,x0=C.exMax,gn=O.gurn;if(!gn.p0){gn.p0=gn.position.toArray();gn.r0=[gn.rotation.x,gn.rotation.y,gn.rotation.z]}sub('');hint('');each('hov');if(!o.keep){act.click=act.key=null;open()}P.lookK=0;P.lim=null;await wait(o.gap??.30);silence(0);if(!o.keep)stopLoops(.03);const far=()=>cam.position.z-RU.ho.value.z-c.z,d0=far();
 const cry=o.near?null:scare('h_rush',{len:.03,back:.05,r:man?.80:1,g:.64});st.run=1;if(o.on)SP.on=o.on;const rp={on:0,v:V3(),p:V3()};let gh=0,hit=0,mo=0,sh=0;
 SP.sl=f=>play('hs'+(R()*4|0),{g:.80,at:[f.jx,.1,f.jz],room:'*',ref:2.6,j:.12,r:man?.82:1});
 each('rush',dt=>{const z=c.z,D=far(),k=cl(1-(D-2.51)/Math.max(.5,d0-2.51)),q=headAt(g.o),cp=cam.position,d=q.clone().sub(cp),e=1-Math.exp(-dt*(10+20*k));SP.cz=cam.position.z-RU.ho.value.z;P.fov=cam.fov=mix(f0,66,k**1.7);P.yaw=mix(P.yaw,Math.atan2(-d.x,-d.z)*(.5+.5*k),e);P.pitch=mix(P.pitch,Math.atan2(d.y-.03,hyp(d.x,d.z))*.92,e);P.shake=Math.max(P.shake,.10+.50*k*k);
  // the lights go out behind
  for(let i=0;i<RU.NL;i++)if(RU.hl.value[i]>.01&&z>RU.LZ(i)+.55){RU.lampOn(i,0);play('lpop',{g:1.0,at:at(0,2.4,RU.LZ(i)),room:'*',ref:2.4,j:.1})}
  if(z>-8.9&&!gh&&!o.near){gh=clk.t;play('gcrash',{g:1.5,at:at(.9,.6,-8),room:'*',ref:3})}if(gh){const u=cl((clk.t-gh)/.45),v=1-(1-u)**3;gn.position.set(gn.p0[0]+.10*v,.10*Math.sin(u*PI),gn.p0[2]+.9*v);gn.rotation.set(0,gn.r0[1]-.9*v,.42*v)}
  SP.up=cl((9.41-D)/5.2);C.key=mix(k0,.25,k);C.exMax=mix(x0,6,k);if(D<5.11){const u=cl((5.11-D)/3.2);pt.color.set('#e9f2d8');pt.position.copy(loc(.25,.30,.10));pt.intensity=(.9*u*u+.12*u)*(o.near?.30:1)}
  if(!man){if(D<5.31&&!rp.on){/* it was only paper */rp.on=1;g.pf.getWorldPosition(rp.p);O.hall.attach(g.pf);rp.v.set(.9,2.4,2.2);play('papr',{g:1.0,at:[rp.p.x,rp.p.y,rp.p.z],room:'*',ref:2})}
   if(rp.on){const p=g.pf;rp.v.multiplyScalar(Math.exp(-dt*3.2));p.position.addScaledVector(rp.v,dt);p.rotation.x+=dt*13;p.rotation.z+=dt*7;mo=Math.min(1,mo+dt*3.6)}g.mw.set(ease(mo),ease(mo*1.4-.3),clk.t,{jx:.008*Math.sin(clk.t*60)*mo})}
  if(o.stop?.()&&!SP.tg){/* there is a door in the way now */sh+=dt;if(sh>.13)RU.RN.hid=1;if(D<(o.wall||2)){hit=2}return}
  if(D<3.26){if(!SP.tg){/* it does not make a sound in the air */cry?.stop(.016);SP.sl=null;/* nothing does */duck(.36,.03)}SP.leap=Math.min(1,SP.leap+dt*5.2);SP.tg=loc(0,.0,man?-.50:-.44);SP.tk=ease(SP.leap)**1.4;if(SP.leap>=1)hit=1}});
 await until(()=>hit,4);each('rush');SP.sl=null;cry?.stop(.004);if(hit===2){/* not today */RU.nobody();gone();pt.intensity=0;C.key=k0;C.exMax=x0;return'shut'}
 // ---- here
 const t1=clk.t,r0=P.yaw,p0=P.pitch,l0=lamp.intensity;silence(0);scare('h_run',{len:1.5,back:3.4,r:man?.94:1,g:1.55});cam.near=.01;P.shake=1.25;let op=0;
 each('hit',()=>{const t=clk.t-t1,a=ease(t/.06),b=ease((t-.285)/.10),f=opt.flash!==false;C.jam=t<.045&&f?.55:0;SP.hold=1;SP.grab=ease(t/.09);SP.tk=1;
  if(man&&t>.085&&!op){/* there is something in there after all */op=1;RU.manFace(1)}
  // it stops, for as long as it takes you to see it
  SP.ro=(man?.10:.16)*Math.sin(t*27)*(1-b);SP.px=mix(.02,man?-.10:-.34,b);SP.tg=loc(.004*Math.sin(t*83)*(1-b),(man?mix(-.004,.066,b):mix(-.012,-.058,b))+.003*Math.sin(t*97)*(1-b),-(man?mix(mix(.50,.37,a),.060,b):mix(mix(.44,.33,a),.045,b)));
  const m=man?ease((t-.07)/.06):1;g.mw.set(mix(mix(.55,.80,a),1.18,b)*m,m,t*2.3,{jx:.011*Math.sin(t*84)});/* from under the chin. hers is at the top */key(man?.05:.035,man?mix(-.13,-.05,b):mix(.128,.04,b),mix(man?-.20:-.205,-.01,b),mix(man?.155:.112,.09,b),'#f6eeda');lamp.intensity=l0*.7*(1-b);
  P.pitch=p0+(.10-p0)*.5*a+.55*ease((t-.30)/.2);P.roll=.26*ease((t-.27)/.2);P.yaw=mix(r0,0,a);P.fov=cam.fov=mix(mix(66,58,a),82,b);/* and then, for a moment, it is perfectly still */P.shake=t<.05?1.1:mix(.10,.95,b)});
 await until(()=>clk.t-t1>.40);C.fade=1;C.fadeC=[0,0,0];play(o.fall||'chairf',{g:.85,d:.06,loud:1});await wait(.15);each('hit');RU.nobody();stopLoops(.05);O.hall.visible=false;RU.hallDoors(0);RU.lampsOff();gone();pt.intensity=0;lamp.intensity=0;C.key=k0;C.exMax=x0;C.jam=0;P.roll=0;P.shake=0;cam.near=.03}
// ================= wherever you are, there is the corridor outside =================
// somewhere else, for as long as it takes. it is dark, and you do not see it change
async function stage(fn){const keep={};for(const k in X){keep[k]=X[k].visible;X[k].visible=false}const kid=X.intake.children.map(q=>[q,q.visible]),z=A.zone,p={mode:P.mode,x:P.x,y:P.y,z:P.z,h:P.h,H:P.H,yaw:P.yaw,pitch:P.pitch,lim:P.lim,fov:P.fov,scale:P.scale,free:P.free,kneel:P.kneel,bob:P.bob},L=[hemi,lamp,sA,sB,torch,pt].map(l=>[l,l.intensity,l.position.clone(),l.color.clone()]),hg=hemi.groundColor.clone(),e=scene.environmentIntensity,lon=G.lon.value,fog=C.fog,ck=C.key,cx=C.exMax;
 C.fade=1;C.fadeC=[0,0,0];X.intake.visible=true;RU.place();for(const q of X.intake.children)q.visible=O.keepH.includes(q);O.hall.visible=true;A.zone='intake';for(const[l]of L)l.intensity=0;hemi.color.set('#9ab');hemi.groundColor.set('#223');C.fog=.01;C.key=.14;C.exMax=3.4;
 // you cannot do anything about it
 const dk=()=>{for(const q of[sA,sB,torch,lamp])q.intensity=0;hemi.intensity=.012;scene.environmentIntensity=.03;G.lon.value=0};dk();each('dark',dk);
 Object.assign(P,{mode:'seat',x:0,y:0,z:.10,h:1.52,H:1.52,yaw:0,pitch:-.03,lim:null,scale:1,free:null,kneel:0,bob:0,fov:60,lookK:0,noblink:1,blink:0});cam.fov=60;cam.near=.02;RU.hallDoors(0);RU.lampsOff();
 await fn();each('dark');
 // and you are wherever you were
 for(const k in X)X[k].visible=keep[k];for(const[q,v]of kid)q.visible=v;A.zone=z;Object.assign(P,p);for(const[l,i,q,c]of L){l.intensity=i;l.position.copy(q);l.color.copy(c)}hemi.groundColor.copy(hg);scene.environmentIntensity=e;G.lon.value=lon;C.fog=fog;C.key=ck;C.exMax=cx;cam.fov=P.fov;silence(0)}
const ARM=[[.27,-.24,-.42],[.19,-.01,-.27]];
// he is right there
export const lunge=(her=0)=>stage(async()=>{if(her)RU.girlStand(-2.0);else RU.manStand(-2.0);Object.assign(SP,{up:1});Object.assign(st.w,{al:1.6,ar:1.6});Object.assign(st.c,st.w);await wait(.03);C.fade=0;resetExposure();await rush({near:1,gap:.01,on:ARM,fall:'fallb'})});
// he is at the other end of it. n: how many times he has had to do this
export const farOff=(n=1)=>stage(async()=>{const her=n%3===2;await wait(.1);C.fade=0;resetExposure();
 // the bolts. the door. nothing
 play('bolts',{g:1.25,at:[0,1.2,-2.4],room:'*',ref:1.8});await wait(n>1?.35:.65);play('hdoor',{g:1.3,at:[0,1.2,-2.4],room:'*',ref:2,r:1.35});go(async()=>{const t=clk.t;await until(()=>{RU.hallDoors(ease((clk.t-t)/.55));return clk.t-t>.55})});loop('L_hall',.45,{t:.5});await wait(n>1?.75:1.25);
 if(her)RU.girlStand(-13.4);else RU.manStand(-13.3);const w=st.w;let zm=50;each('zm',dt=>{P.fov=cam.fov=mix(cam.fov,zm,1-Math.exp(-dt*(n>1?5:2.2)))});
 if(n>1){/* he does not wait to be asked */if(her)Object.assign(st.c,Object.assign(w,{lk:1,ro:PI,sb:-.55,rx:-1.5,dy:-.50,dz:-.25,aL:1,aR:1,al:1.28,cu:.10}));else Object.assign(st.c,Object.assign(w,{lk:1,ro:.5,nz:0,sb:.30,rx:1.20,dy:-.42,dz:-.20,hz:.82,al:1.60,ar:1.60,cu:.10}));RU.runnerTick(.001);RU.RN.girl.hair.reset();P.pitch=-.05;zm=24;await lampsUp(3);await wait(.55);crack(her?4:3);if(her)w.ro=PI+.5;else w.ro=-.25;await wait(.35);await lampsUp(4,2,1,0);await wait(.22)}
 else{P.pitch=-.012;await lampsUp(3);zm=27;await wait(1.7);
  crack(0);w.nz=.62;await wait(.30);crack(1);w.nz=1.18;await wait(.55);
  // they were not long enough
  w.tr=.25;crack(6);Object.assign(w,{al:1.34,sr:.14,nz:1.0});await wait(.26);crack(2);Object.assign(w,{ar:1.52,sr:-.12});await wait(.24);crack(3);Object.assign(w,{al:1.95,ar:1.95,sr:0,sb:.28,cu:.06});await wait(.07);play('hs0',{g:1.3,at:at(0,.1,st.c.z),room:'*',ref:5,r:.8});play('hs2',{g:1.2,d:.05,at:at(.2,.1,st.c.z),room:'*',ref:5,r:.8});await wait(.48);
  go(lampsUp(2,1,0,4));zm=21;crack(5);Object.assign(st.c,{lk:1,ro:st.c.nz});Object.assign(w,{lk:1,ro:.55,rx:.62,sb:.55,dy:-.16,hz:.42});each('pt2',()=>{P.pitch=mix(P.pitch,-.046,.12)});await wait(.34);crack(6);Object.assign(w,{rx:1.24,sb:.28,dy:-.42,dz:-.20,hz:.84,al:1.60,ar:1.60,ro:.12});await wait(.30);silence(60);w.tr=.08;zm=17;await wait(.95);each('pt2')}
 each('zm');await rush({gap:n>1?.06:.20,on:ARM,fall:'fallb'})});
// ================= it is not the tunnel that is getting bigger =================
// t: the tunnel. she is going the other way, and you are only on the floor of it
export async function overhead(t,lit){const {RN}=RU,Sz=4.3,s0=P.s,a=t.at(Math.min(t.len-1.5,s0+30)),b=t.at(s0),dx=b.x-a.x,dz=b.z-a.z,D=hyp(dx,dz),yaw=Math.atan2(dx,dz),thud=(g,d)=>{play('slabx',{g,r:.48,j:.05,at:[mix(b.x,a.x,d),b.y,mix(b.z,a.z,d)],room:'*',ref:9,lp:1700});P.shake=Math.max(P.shake,.16*g)},ck=n=>play('ctr'+n,{g:1.8,r:.52,j:.04,at:[a.x,a.y+5,a.z],room:'*',ref:12,wet:.4});
 P.nomove=1;P.noblink=1;act.held=false;silence(2.2);await wait(.9);for(let i=0;i<3;i++){thud(.9+.2*i,.85);await wait(.78)}
 // there was always somebody in front of the light
 RU.girlStand(-D/Sz);const st_=RU.st,w=st_.w;RN.fr={x:b.x,y:a.y,z:b.z,yaw,s:Sz};RU.runnerTick(.001);RN.girl.hair.z=Sz;RN.girl.hair.reset();const fl=()=>{const z=st_.c.z*Sz,x=b.x+Math.sin(yaw)*z,q=b.z+Math.cos(yaw)*z;RN.fr.y=mix(RN.fr.y,t.near(x,q).y,.25)};let lk=.06;
 each('ov',()=>{fl();const h=headAt(RN.girl.o),d=h.sub(cam.position);const ty=Math.atan2(-d.x,-d.z);P.yaw+=(((ty-P.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI)*lk;P.pitch=mix(P.pitch,Math.atan2(d.y*.8,hyp(d.x,d.z)),lk)});P.lookK=.15;lit(1,1.3);await wait(2.3);
 ck(0);w.nz=.9;w.nx=.1;await wait(.42);ck(2);w.nz=.4;w.ny=1.6;await wait(.36);ck(4);w.ny=3.10;w.nz=.10;await wait(.70);
 await bendOver(.85,ck);ck(3);thud(1.3,.8);silence(3);await wait(1.0);
 // she does not stop for you
 silence(0);const cry=scare('h_rush',{len:.03,back:.05,r:.74,g:.92});st_.run=1;Object.assign(SP,{V:4.6,f:2.25,cz:3});let ov=0;SP.sl=f=>{const d=cl(-st_.c.z*Sz/D);thud(1.5-.6*d,d);play('hs'+(R()*4|0),{g:1.6,r:.45,at:[f.jx,b.y+.1,f.jz],room:'*',ref:7});P.shake=Math.max(P.shake,.30+.75*(1-d))};
 each('ov2',()=>{const z=st_.c.z;lk=z>-1.6?0:.14;SP.up=cl((z+4)/3);if(z>-.9&&!ov){ov=1;cry?.stop(.16);play('whov',{g:1.2,loud:1});P.shake=1.1}});await until(()=>st_.c.z>3.4,6);each('ov');each('ov2');SP.sl=null;RU.nobody();
 for(let i=0;i<4;i++){await wait(.34);thud(.9-.2*i,-.3-.25*i)}silence(1.4);await wait(.9);P.lookK=undefined;P.nomove=0;P.noblink=0}
