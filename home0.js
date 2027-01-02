// before. your own room, your own phone
import {T,V3,C,cam,scene,PI,R,cl,mix,hyp,ease,resetExposure} from './vhs.js';
import {mk,LM} from './mats.js';
import {O,X,pt,lamp,me} from './world.js';import {HX,HZ} from './places.js';
import {A,play,loop,stopLoops,silence,scare,voice,hush,place as putSpk,wet,calmFor} from './audio.js';
import {S,P,clk,wait,until,go,each,over,item,items,act,say,sub,cue,hint,hud,osdText,redraw,date,talking,look,touch,goal} from './game.js';
import {FP} from './fp.js';import {K,put,pose,faceTo} from './keeper.js';import {headAt} from './people.js';
import {homeReset,H2,toyOf,_th,ask,inView} from './tape2.js';
import {homeAs,blink,readIt,TEL,wear,glints} from './story.js';import {key,aimAt,open,calm} from './jump.js';
const at=(x,y,z)=>[HX+x,y,HZ+z],M=at(.19,.80,2.17),WD=at(1.25,1.2,.45);
const wrapA=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
// three, on something a long way down the line
export const line3=async(g=.5,lp=950)=>{for(let i=0;i<3;i++){play('kn'+i,{g,lp,bus:A.tel?.in,j:0});await wait(.46)}};
// her message, all the way through
export async function message(via){const s=k=>say(k,{at:M,room:'*',g:2.0,ref:1.25,hold:.5});loop('L_line',.30,{id:'msg',at:M,room:'*',t:.1});await wait(.5);
 await s('p01');await wait(.55);await s('p02');await wait(.5);await s('p03');await wait(.45);await s('p04');await wait(.9);await s('p05a');await wait(.35);await s('p05b');await wait(.7);await s('p06');await wait(1.0);await s('p07a');await wait(.35);await s('p07b');await wait(.9);
 // and then somebody knocks
 for(let i=0;i<3;i++){play('kn'+i,{g:1.05,at:M,room:'*',ref:1.2,lp:1500,j:0});await wait(.48)}cue('THREE KNOCKS');await wait(1.0);await s('p09');await wait(.5);play('creak',{g:.30,at:M,room:'*',lp:1800,r:.9});await wait(1.0);await s('p10');await wait(.5);loop('L_breathK',.55,{id:'msb',at:M,room:'*',t:.5,rate:.9});await wait(1.7);loop('L_breathK',0,{id:'msb',t:.02});loop('L_line',0,{id:'msg',t:.02});play('hang',{g:1.1,at:M,room:'*'})}
export async function home0(card){Object.assign(S,{tape:0,name:'',hits:[0,0,0],doors:0,secs:0,caught:0,stamp:null,human:100,mid:0,toy:'bear',color:'blue',fool:0,kick:0,ward:0,hold:0,knock:0});await card('TAPE 0','HOME');
 homeReset();homeAs(1);H2.real=1;H2.visit=1;/* nothing else is allowed to happen in here */toyOf().g.visible=true;toyOf().g.position.set(...at(2.95,.425,.50));toyOf().g.rotation.set(0,0,0);hud.human=false;Object.assign(date,{y:1994,m:2,d:10,s:22*3600+52*60+20,f:null});P.hasTorch=false;P.torch=0;FP.tool='none';FP.mode='walk';X.tun.visible=X.tun2.visible=false;O.wall2.d.fill(0);O.wall2.cem.fill(0);O.wall2.update();act.key=null;S.human=100;
 Object.assign(P,{mode:'walk',x:HX+2.55,z:HZ+2.35,yaw:PI/2+.22,pitch:-.05,h:1.6,H:1.6,canShut:true});
 // it is an ordinary room. there is a light on
 each('cell',dt=>{_th(dt);const m=LM('home');m.L0.value.multiplyScalar(1.45);loop('L_d1',.012+.10*(H2.dr||0),{t:2});loop('L_d2',.30*cl((H2.dr||0)-.3),{t:2});loop('L_tv',0);blink(!msg,1);if(FP.mode!=='custom'||!O.card.visible){pt.color.set('#ffcf9a');pt.position.set(HX+1.5,1.75,HZ+1.25);if(!lit)pt.intensity=.16*H2.ward*(H2.dr<.5?1:.45)}});each('bp');P.prompt='';
 let msg=0,st=0,lit=0;const G=[''],g_=(t,p)=>{G[0]=t;G[1]=p};each('goal',()=>goal(...(P.busy?['']:G)));
 // the coat is where he left it. so is the hat
 const o=K.o;K.zone='home';K.near=1;K.quiet=1;put(HX+1.25,HZ+.335,PI/2);K.y=-.10;K.in=false;K.breath=0;pose({lean:0,nod:.10,ar:[.74,.02,.10]},1);o.add(O.coat);O.coat.position.set(0,0,0);K.post=()=>{o.scale.setScalar(.955)};wear(o,1);
 C.fade=1;C.fadeC=[0,0,0];resetExposure();await wait(.2);osdText('PLAY',4);C.fade=0;play('vplay',{g:.5});await wait(1.3);
 hint(touch.on?'LEFT SIDE: WALK.  RIGHT SIDE: LOOK.  USE: DO THINGS.':'W A S D  WALK.  MOUSE  LOOK.  E  USE THINGS.',9);
 // ---- mom works nights now
 const D=at(-.5,1.5,2.8),mo=k=>say(k,{at:D,room:'*',g:1.7,ref:1.5,lp:2100,wet:.3});
 let mt=1;const mother=go(async()=>{for(let i=0;i<4;i++){play('bf'+i%3,{g:.5,at:at(-3.2+i*.8,.1,2.8),room:'*',lp:900});await wait(.52)}for(let i=0;i<2;i++){play('kw'+i,{g:.55,at:D,room:'*',lp:2600});await wait(.30)}await wait(.5);await mo('h01');await wait(.45);await mo('h02');await wait(.8);await mo('h03');mt=0;await wait(.5);for(let i=0;i<7;i++){play('bf'+i%3,{g:.5-.05*i,at:at(-.7-i*.8,.1-.12*i,2.8),room:'*',lp:900});await wait(.50)}await wait(.8);play('dshut',{g:.34,at:at(-7,-2,2.8),room:'*',lp:700,r:1.1})});
 // ---- things you already know
 let pn=0;item('miss',{p:at(.02,1.43,1.31),r:.34,d:2.6,l:'LOOK AT THE POSTERS',when:()=>!mt&&!talking()&&!P.busy&&pn<2,on:async()=>{const k=pn++;P.fov=46;if(!k){sub('Dad. He went out one night without his coat. That was in October.',4.4);await wait(4.2)}else{sub('Amy. Your sister. She went to look for him. That was twelve days ago.',4.6);await wait(4.4)}P.fov=64}});
 let cd=0;item('code',{p:at(.02,1.20,2.06),r:.20,d:2.3,pri:.12,l:'READ THE SECRET KNOCKS',when:()=>!mt&&!talking()&&!P.busy,on:readCode});
 async function readCode(){cd++;P.busy=1;const x0=P.x,z0=P.z,y0=P.yaw,p0=P.pitch,d=wrapA(PI/2-y0);P.fov=40;FP.vis=false;await over(.7,k=>{const e=ease(k);P.x=mix(x0,HX+.92,e);P.z=mix(z0,HZ+2.06,e);P.yaw=y0+d*e;P.pitch=mix(p0,Math.atan2(1.19-P.h,.91),e)});sub("One knock: are you awake?  Two: I'm here.  Three: HIDE.",5);await wait(3.6);if(cd===1){sub('Her room is the other side of this wall. You did this every night.',3.6);await wait(3.2)}P.fov=64;FP.vis=true;P.busy=0}
 item('pho',{p:at(4.57,1.63,1.55),r:.26,d:2.6,l:'LOOK AT THE PHOTO',when:()=>!mt&&!talking()&&!P.busy&&!H2.ph,on:()=>{H2.ph=1;sub('All four of you. Two summers ago.',3)}});
 item('toy0',{p:at(2.95,.62,.50),r:.2,d:2.0,l:'PRESS THE BEAR',when:()=>!mt&&!talking()&&!P.busy&&!H2.ty,on:async()=>{H2.ty=1;FP.reach=.5;await wait(.25);play('toyc',{g:.5,at:at(2.95,.55,.5),room:'home'});putSpk('toy',at(2.95,.60,.5),'home');await say('y03',{via:'toy'})}});
 item('door0',{p:at(.02,1.0,2.8),r:.4,d:1.5,l:'TRY THE DOOR',when:()=>!mt&&!talking()&&!P.busy&&!H2.dd&&!st,on:()=>{H2.dd=1;sub("Mom works nights now. There's nobody else in the house.",3.4)}});
 item('hc0',{p:at(2.35,1.0,.02),r:.26,d:1.9,l:'LOOK AT THE CHART',when:()=>!mt&&!talking()&&!P.busy&&!H2.hc,on:()=>{H2.hc=1;sub('You were going to be taller than her by the summer.',3.2)}});
 // ---- it has been flashing since saturday
 const beep=go(async()=>{await mother;while(!msg){play('abeep',{g:.10,at:M,room:'home',r:1.3});await wait(3.4)}});
 g_('');go(wait(6).then(()=>{if(!msg)g_('PLAY THE MESSAGE',M)}));
 item('ans',{p:M,r:.16,d:1.7,pri:.2,l:'PLAY THE MESSAGE',when:()=>!msg&&!P.busy,on:()=>{msg=1}});await until(()=>msg);item('ans');g_('');FP.reach=.5;await wait(.25);hush();sub('');play('amach',{g:.9,at:M,room:'home'});await wait(.7);await say('g01',{at:M,room:'*',g:.95,ref:1.2,lp:3200});play('abeep',{g:.5,at:M,room:'home'});await wait(1.0);await message();await wait(.7);play('abeep',{g:.5,at:M,room:'home'});await wait(1.0);await say('g02',{at:M,room:'*',g:.95,ref:1.2,lp:3200});await wait(.5);play('amach',{g:.6,at:M,room:'home'});
 await wait(.7);sub('You have played it every night. You never told Mom.',4);await wait(3.4);
 // ---- it still smells of him
 st=1;g_("FIND DAD'S COAT",WD);let wo=0;item('wd',{p:WD,r:.6,d:2.1,l:'OPEN THE WARDROBE',when:()=>!wo&&!P.busy,on:()=>{wo=1}});await until(()=>wo);item('wd');FP.reach=.5;play('creak',{g:.7,at:WD,room:'home',r:.85});play('wood',{g:.4,at:WD,room:'home'});H2.wardW=1;H2.dr=.2;await wait(1.0);play('hngr',{g:.20,at:WD,room:'home'});g_("SEARCH DAD'S COAT",at(1.25,1.0,.5));
 let sr=0;item('coat',{p:at(1.25,1.05,.50),r:.5,d:1.9,l:'SEARCH THE POCKETS',when:()=>!sr&&!P.busy,on:()=>{sr=1}});await until(()=>sr);item('coat');P.busy=1;g_('');{const x0=P.x,z0=P.z,y0=P.yaw,p0=P.pitch,h0=P.h,d=wrapA(0-y0);P.fov=54;await over(.9,k=>{const e=ease(k);P.x=mix(x0,HX+1.27,e);P.z=mix(z0,HZ+1.04,e);P.h=mix(h0,1.34,e);P.yaw=y0+d*e;P.pitch=mix(p0,-.50,e)})}
 // put your hand in
 play('coat',{g:.8,at:at(1.27,1,.5),room:'home'});let inn=0;const t0=clk.t;FP.mode='custom';FP.custom=(r,l,dt)=>{r.g.visible=false;FP.bolt.visible=FP.ham.visible=FP.bolt2.visible=FP.tor.visible=false;l.set(inn>.5?'hook':'open',.15);l.g.visible=true;const u=ease((clk.t-t0)/.8),q=cam.worldToLocal(V3(HX+1.245,mix(1.10,.985-.05*inn,u),HZ+mix(.74,.565-.045*inn,u)));l.pose([q.x+.004*Math.sin(clk.t*5)*inn,q.y+.004*Math.sin(clk.t*7)*inn,q.z],[-.55,.75,.20],[-.18,.62,.76],1-Math.exp(-dt*14));l.arm([-.34,-.40,.70])};
 await wait(.75);const t1=clk.t;each('in',()=>{inn=ease((clk.t-t1)/.5)});await wait(1.1);sub('The pocket is warm.',2.6);H2.dr=.34;await wait(2.2);each('in');play('page',{g:.5});await wait(.25);
 await readIt(O.card,at(1.245,.96,.60),{flip:1,s:1.32,stay:1,read:async k=>{if(!k){sub('"Have you lost somebody? Call, and listen."',4.5);await wait(1.2)}else{sub("\"Tom answered.\" That's Dad's writing. Tom was his brother.",4.4);await wait(4.3);sub("\"Dad answered.\" That's Amy's.",3.6);await wait(1.2)}}});
 P.fov=64;{const h0=P.h,p0=P.pitch,z0=P.z;await over(.6,k=>{const e=ease(k);P.h=mix(h0,1.6,e);P.pitch=mix(p0,-.05,e);P.z=mix(z0,HZ+1.30,e)})}P.H=1.6;P.busy=0;
 // ---- you said you would not
 g_('CALL THE NUMBER',at(...TEL));let ph=0;item('tel',{p:at(.19,.80,1.95),r:.20,d:1.6,pri:.2,l:'CALL THE NUMBER',when:()=>!ph&&!P.busy,on:()=>{ph=1}});await until(()=>ph);items.clear();g_('');P.busy=1;FP.reach=.6;{const x0=P.x,z0=P.z,y0=P.yaw,p0=P.pitch,d=wrapA(PI/2-.10-y0);await over(.7,k=>{const e=ease(k);P.x=mix(x0,HX+.80,e);P.z=mix(z0,HZ+2.02,e);P.yaw=y0+d*e;P.pitch=mix(p0,-.42,e)})}
 play('pick',{g:.8,at:at(.19,.78,1.95),room:'home'});O.hset.visible=false;loop('L_rain',.5);const T_={via:'tel'};await wait(.45);play('dialt',{g:.5,bus:A.tel?.in});await wait(1.0);play('dtmf',{g:.6,bus:A.tel?.in,j:0});await wait(1.95);P.busy=0;P.nomove=1;
 for(let i=0;i<2;i++){play('ringb',{g:.55,bus:A.tel?.in,j:0});await wait(3.1)}play('hang',{g:.7,bus:A.tel?.in});loop('L_line',.42,{t:.05});H2.dr=.55;await wait(2.6);
 await say('p01',T_);await wait(1.1);const c=await ask(['WHERE ARE YOU?','IS DAD WITH YOU?']);await wait(1.5);await say(c?'p06':'w02',T_);await wait(1.9);await say(c?'w02':'p06',T_);await wait(1.3);
 // that is not on the line. that is somebody who knows you
 go(line3());await wait(.9);cue('THREE KNOCKS, FAR AWAY');sub('Three knocks. Hide.',3);H2.dr=.8;await wait(1.4);
 // he got out while it was ringing
 K.on=false;wear(o,0);play('hngr',{g:.75,at:WD,room:'home'});each('sw',()=>{});const w=V3(...WD);let sn=0;const t2=clk.t;await until(()=>{const d=look(),e=cam.position,x=w.x-e.x,y=w.y-e.y,z=w.z-e.z;if((x*d.x+y*d.y+z*d.z)/Math.hypot(x,y,z)>.80)sn++;return sn>6||clk.t-t2>5.2});if(sn>6){await wait(.55);sub('The coat is gone.',2.2);await wait(1.5)}else await wait(.3);
 silence(3.2,['L_line']);await wait(.9);
 // behind you, whichever way that is
 const f=look(),fl=hyp(f.x,f.z)||1;let bx_=P.x-f.x/fl*.66,bz=P.z-f.z/fl*.66;bx_=cl(bx_,HX+.42,HX+4.1);bz=cl(bz,HZ+.5,HZ+3.5);{let dx=bx_-P.x,dz=bz-P.z,d=hyp(dx,dz);if(d<.58){/* there is a wall there. so, beside you */const s=P.z>HZ+2?-1:1;bx_=P.x+.50;bz=P.z+s*.42}}put(bx_,bz,Math.atan2(P.x-bx_,P.z-bz));K.y=-.02;K.on=true;K.in=true;wear(o,2);const gl=glints(o,0);pose({lean:.14,nod:.24,ar:[.74,.02,.10]},1);o.updateMatrixWorld(true);const hh=headAt(o);
 voice('e13',{at:[mix(P.x,hh.x,.5),P.h+.03,mix(P.z,hh.z,.5)],room:'*',ref:.32,g:1.9});sub("He's really close.",2);await wait(1.72);
 lit=1;act.click=()=>true;P.lookK=0;P.busy=1;FP.vis=false;FP.mode='none';const y1=P.yaw,p1=P.pitch,dd=wrapA(Math.atan2(-(K.x-P.x),-(K.z-P.z))-y1),fast=Math.abs(dd)>1.6?.20:.14;scare('h_coat',{len:2.4,d:fast*.55,back:3});loop('L_line',0,{t:.02});await over(fast,k=>{P.yaw=y1+dd*ease(k);P.pitch=mix(p1,.13,ease(k));key(.20,-.20,-.10,.085,'#ffcf94')});P.shake=.55;C.key=.135;resetExposure();const t3=clk.t,cx=P.x,cz=P.z,nx=(P.x-K.x),nz=(P.z-K.z),kx=K.x,kz=K.z;
 each('cm',()=>{const t=clk.t-t3,e=ease((t-.9)/.9);/* he looks at you the way you would look at something in a jar */key(.20,-.20,-.10,.075+.015*Math.sin(t*3),'#ffcf94');/* and then they open */gl.visible=t>1.12;gl.scale.y=t<1.18||Math.abs(t-1.62)<.06?.10:1;K.x=kx+nx*.20*e;K.z=kz+nz*.20*e;aimAt(V3(K.x,mix(1.74,1.70,e),K.z),.25);P.shake=Math.max(P.shake,.05)});await wait(.95);K.lk=3;K.tilt=.42;await wait(1.25);
 // there is nothing under it. and then there is nothing else
 each('cm');{const t4=clk.t,h0=headAt(o);K.lk=0;scare('h_void',{len:1.2,back:2.8});each('vd',()=>{const k=ease((clk.t-t4)/.15),e=cam.position,v=h0.clone().sub(e),d=mix(v.length(),.015,k);v.normalize().multiplyScalar(d).add(e);faceTo(v.x,v.y-.055*k,v.z);P.shake=Math.max(P.shake,.55*k);key(.20,-.20,-.10,.08*(1-.8*k),'#ffcf94')});await wait(.17);C.fade=1;C.fadeC=[0,0,0];await wait(.1);each('vd');glints(o,0);P.shake=0;hud.mute=1;redraw()}pt.intensity=0;K.on=false;K.near=0;K.post=null;o.scale.setScalar(1);wear(o,0);K.tilt=0;K.lk=0;K.y=0;K.quiet=0;K.zone=null;
 // somebody ought to hang that up
 stopLoops(.4);silence(0);await wait(1.1);loop('L_line',.20,{t:.05});await wait(.6);await say('w04',{via:'tel',g:.55});await wait(.5);play('hang',{g:.6,bus:A.tel?.in});loop('L_line',0,{t:.02});for(let i=0;i<5;i++){loop('L_off',.16-.03*i,{t:.02});await wait(.5)}loop('L_off',0,{t:.3});await wait(.9);
 calm();O.hset.visible=true;H2.real=0;H2.visit=0;H2.dr=0;H2.ward=H2.wardW=0;X.home.visible=false;X.obs.visible=false;items.clear();for(const k of['cell','goal','bp','torch','lid','sw'])each(k);goal('');act.click=null;act.key=null;P.nomove=0;P.lookK=undefined;P.busy=0;hud.mute=0;FP.vis=true;P.noblink=0;P.lim=null;P.canShut=true;C.key=.20;P.fov=64;hint('');redraw()}
