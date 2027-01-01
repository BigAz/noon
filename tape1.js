// tape 1. stimulus a
import {T,V3,C,cam,scene,PI,R,cl,mix,hyp,ease,resetExposure} from './vhs.js';
import {mk,lampShadow} from './mats.js';
import {O,X,Lv,pt,hemi,sA,sB,torch,shadows,setCell,me,bx} from './world.js';
import {unveil,headAt,front} from './people.js';import {A,play,loop,stopLoops,silence,scare,hush,place as putSpk,duck,wow,calmFor,sayName} from './audio.js';
import {S,P,K as KEY,clk,wait,until,go,each,over,item,items,act,say,sub,cue,hint,hud,osdText,save,human,place,redraw,date,talking,look,phase,touch,opt} from './game.js';
import {FP} from './fp.js';import {K,walkTo,put,pose,beam,onFace,faceTo} from './keeper.js';
import {W,dressCell,freeCell,tickCell,tickTorch,digger,caught,see,pileUp,rewind} from './cell.js';
import {env,face,key,rim,PIN,calm,aimAt,back,lay,splice,bleed,open,loc} from './jump.js';
export const LIE={x:.47,z:3.00,y:0,h:.74,yaw:0};
const pick1=a=>a[R()*a.length|0],rr=(a,b)=>a+R()*(b-a);
const SP={via:'spk'};
// ---- how the room is when nobody has touched it
export function roomReset(full){dressCell();for(const k in X)X[k].visible=false;setCell(true);X.corr.visible=false;A.zone='cell';putSpk('spk',[3.2,2.33,.02],'cell');K.roomF=null;K.zone=null;Object.assign(W,{fan:1,fanW:1,lamp:1,lampW:1,corr:0,corrW:0,door:0,doorW:0,slot:0,slotW:0,gap:.5,quiet:false,chartW:0,chart:0,bed:true,caught:0,dread:0,fanL:1,flick:0,amb:0,heard:0,doorK:2.6,fanOff:0,hold:0});Object.assign(K,{on:false,in:false,breath:0,path:[],y:0,quiet:0,run:0,vol:1});beam.want=0;beam.on=0;beam.slot=true;
 Object.assign(env,{way:[3.2,.3],dark:()=>{W.lampK=40;W.lampW=W.lamp=0;W.fanL=0;W.gap=0;W.corrW=W.corr=0;W.doorW=W.door=0;W.slotW=0},light:()=>{W.lampK=9;W.lampW=W.lamp=.85;W.fanL=1;W.gap=.5}});
 O.bl0.visible=true;O.shutter.visible=true;for(const k of[1,2,3])O['bl'+k].visible=false;O.wall.m.visible=true;
 Object.assign(P,{free:freeCell,y:0,H:1.60,kH:.86,scale:1,spd:1,mode:'bed',lim:null,stride:4.4,nopick:0,nomove:0,busy:0,noblink:0,step:()=>play('bf'+(R()*3|0),{g:.16,at:[P.x,.05,P.z],room:A.zone,j:.1}),fov:64,canShut:true,roll:0,tI:13,tV:2.4});
 act.key=bedKey;act.click=null;hud.stampOn=true;hud.mute=0;redraw();each('cell',tickCell);each('torch',tickTorch);each('lid',dt=>{const f=P.mode==='bed'?onFace(LIE.x,.72,LIE.z):onFace(cam.position.x,cam.position.y,cam.position.z);let g=.10*W.lamp+.22*W.corr*W.door+.10*(1-Math.abs(Math.sin(Lv.rot*2.5)))*W.fan+f*1.1;if(K.in){const d=hyp(K.x-cam.position.x,K.z-cam.position.z);g*=mix(.28,1,cl((d-.5)/1.2))}C.lidG=mix(C.lidG,g,1-Math.exp(-dt*9))});
 C.fog=.018;hemi.intensity=1;torch.intensity=0;pt.intensity=0;scene.background=null;cam.near=.03}
export function lie(snap){P.mode='bed';P.lim=[-1.25,1.30,-.35,1.0];FP.mode='bed';P.kneel=0;if(P.torch){P.torch=0;play('torch',{g:.5})}if(snap){P.x=LIE.x;P.z=LIE.z;P.h=LIE.h;P.H=1.6;P.yaw=-.62;P.pitch=.12}else{const x0=P.x,z0=P.z,h0=P.h,y0=P.yaw;P.busy=1;play('bed'+(R()*3|0),{g:.5,at:[.5,.5,2.6],room:'cell'});play('sheet',{g:.35,d:.25});go(async()=>{let d=((-.62-y0+PI)%(2*PI)+2*PI)%(2*PI)-PI;const ty=y0+d;P.lim=null;await over(.62,k=>{const e=ease(k);P.x=mix(x0,LIE.x,e);P.z=mix(z0,LIE.z,e);P.h=mix(h0,LIE.h,e)+Math.sin(k*PI)*.08;P.yaw=mix(y0,ty,e);P.pitch=mix(P.pitch,.12,e*.3)});P.yaw=-.62;P.lim=[-1.25,1.30,-.35,1.0];P.busy=0})}}
export function rise(){if(P.mode!=='bed'||P.busy)return;P.busy=1;P.lim=null;play('bed'+(R()*3|0),{g:.45,at:[.5,.5,2.6],room:'cell'});const y0=P.yaw;go(async()=>{await over(.55,k=>{const e=ease(k);P.x=mix(LIE.x,1.36,e);P.z=mix(LIE.z,2.75,e);P.h=mix(LIE.h,1.6,e);P.yaw=mix(y0,-.9,e)});P.H=1.6;P.mode='walk';FP.mode='walk';P.vx=P.vz=0;P.busy=0})}
// things you can always do in here
function fixtures(o={}){item('bed',{p:()=>[.52,.55,2.35],r:.62,d:2.0,l:()=>'LIE DOWN',when:()=>P.mode==='walk'&&!P.busy,noclick:0,on:()=>{if(O.bl1.visible||O.bl2.visible||O.bl3.visible){flatten();return wait(.5).then(()=>lie())}lie()}});
 item('chart',{p:()=>[2.35,W.chartW?1.02:.66,3.46],r:W.chartW?.34:.5,d:1.75,pri:.1,noclick:1,l:()=>W.chartW?'COVER THE HOLE':S.hits[1]?'LIFT THE EYE CHART':'LIFT THE EYE CHART',when:()=>P.mode==='walk'&&!P.busy&&!o.nochart,on:()=>{if(!W.chartW&&W.peer?.())return;W.chartW=W.chartW?0:1;FP.reach=.5;play(W.chartW?'paperu':'paperd',{g:.55,at:[2.35,.8,3.4],room:'cell'});o.chart?.()}})}
export const bedKey=c=>{if(P.mode==='bed'&&!P.busy&&(c==='KeyE'||c==='Enter')&&!P.eyes){rise();return true}return false};
const flatten=()=>{let a=0;for(const k of[1,2,3]){if(O['bl'+k].visible)a=1;O['bl'+k].visible=false}O.bl0.visible=true;if(a)play('sheet',{g:.5,at:[.5,.6,2.2],room:'cell'})};
const bedPrompt=()=>each('bp',()=>{P.prompt=P.mode==='bed'&&!P.busy?(P.eyes?'':(touch.on?'EYES  CLOSE THEM     USE  GET UP':'HOLD SPACE  CLOSE YOUR EYES     E  GET UP')):''});
// ================= a visit =================
const near=()=>1-cl((K.x-3.2)/9);
async function watchFor(sec,f){const a=clk.t;let bad=0,why=null;while(clk.t-a<sec){const s=see();const g=f?f(s):s;bad=g?bad+.05:0;if(g&&bad>(g==='eyes'?.42:.28)){why=g;break}await wait(.05)}return why}
export async function visit(o={}){ // o: from, enter, stay, fake, look, soft
 W.visit=1;const sd=o.side||(R()<.5?1:-1);put(3.2+sd*(o.from??8.4),-1.35,-sd*PI/2);K.zone=null;K.speed=o.speed||rr(.95,1.15);K.breath=0;const dr=each;let on=1;each('dread',()=>{if(!on)return;W.dread=mix(W.dread,K.in?.98:.25+.55*cl(1-hyp(K.x-3.2,K.z)/8),.02)});
 // he stops sometimes, half way. there is nothing there
 if(R()<.35&&!o.quick){await walkTo([3.2+sd*rr(3,5),-1.35]);cue('FOOTSTEPS STOP');await wait(rr(1.2,2.6))}
 await walkTo([3.2+sd*.15,-1.15,.85]);K.yawW=0;K.breath=.22;await wait(rr(.5,1.1));
 // the slot
 let why=null;if(o.look!==false){play('slot',{g:1.5,at:[3.2,1.5,-.1],room:'cell'});cue('THE SLOT OPENS');W.slotW=1;beam.slot=true;beam.p=[3.2,1.60,-.62];beam.qq=[3.4,.3,1.4];beam.q=[3.4,.4,1.8];beam.want=1;const T0=rr(2.8,4.6),a=clk.t;const sweep=[[3.6,.5,1.0],[2.4,.3,2.6],[2.2,.7,3.3],[.8,.6,2.9],[.47,.72,3.02],[.5,.5,2.0]];each('sweep',()=>{const k=(clk.t-a)/T0*(sweep.length-1),i=Math.min(sweep.length-2,Math.floor(k)),f=ease(k-i);const p=sweep[i],q=sweep[i+1];beam.q=[0,1,2].map(j=>mix(p[j],q[j],cl(f)))});
  why=await watchFor(T0);each('sweep');if(!why){await wait(.3);why=see()}beam.want=0;W.slotW=0;play('slotc',{g:1.4,at:[3.2,1.5,-.1],room:'cell'})}
 if(!why&&o.enter===false){await wait(.6);K.yawW=undefined;K.breath=0;go(walkTo([3.2-sd*(o.from??8.4),-1.35]));await wait(4.2);on=0;W.dread=0;each('dread');K.on=false;K.path=[];W.visit=0;return true}
 await wait(why?.15:rr(.5,1.3));
 if(why){on=0;each('dread');W.visit=0;await caught(why==='eyes'&&P.mode==='bed'?'dark':'dark');return false}
 // keys
 play('keysj',{g:1.6,at:[3.0,1.0,-.2],room:'corr'});cue('KEYS');await wait(1.0);play('bolts',{g:1.3,at:[2.9,1.1,0],room:'cell'});await wait(1.25);play('dopen',{g:1.3,at:[3.2,1.1,0],room:'cell'});cue('THE DOOR OPENS');W.doorK=2.0;W.doorW=.92;W.corrW=.85;W.gap=.5;W.lampW=Math.min(W.lampW,.10);K.in=true;pose({duck:1});
 why=await watchFor(1.0);if(!why){K.speed=.78;go(walkTo([3.15,.45],[2.3,1.9],[1.36,2.48]));each('unduck',()=>{if(K.z>.5)pose({duck:0})});why=await watchFor(4.2)}each('unduck');pose({});
 if(!why){await until(()=>!K.path.length,3);K.yawW=-1.95;K.breath=.55;pose({lean:.30,nod:.35});why=await watchFor(rr(.9,1.6))}
 if(!why){pose({lean:rr(.72,.90),nod:.20,ny:-.1,ar:[.66,.35,.5]});if(o.touch!==false)play('fabric',{g:.5,at:[.7,.8,2.8],room:'cell'});K.breath=.85;why=await watchFor(rr(2.2,(o.stay||4.5)*.6));if(!why&&R()<.6){play('stroke',{g:.55,at:[.6,.72,2.75],room:'cell'});why=await watchFor(2.0)}if(!why)why=await watchFor(rr(.6,(o.stay||4.5)*.4));
  if(!why&&o.say){await say(o.say,{...o.sayo});}}
 if(why)return fail(why);
 // he goes. or that is what it sounds like
 if(o.fake){pose({lean:.35,nod:.3});K.breath=.30;const q=K.x;play('bt1',{g:1,at:[1.6,.1,2.2],room:'cell'});await wait(.62);for(const[x,z]of[[2.0,1.8],[2.5,1.2],[2.9,.6],[3.1,.0]]){play('bt'+(R()*5|0),{g:1,at:[x,.1,z],room:'cell'});await wait(.66)}play('dshut',{g:1.4,at:[3.2,1.1,0],room:'cell'});W.doorW=0;W.corrW=0;W.doorK=6;cue('THE DOOR SHUTS');await wait(.9);play('bolts',{g:1.1,at:[2.9,1.1,0],room:'cell'});K.breath=.34;pose({lean:.92,nod:.1});C.fakes=(C.fakes||0)+1;why=await watchFor(rr(6,9.5));if(why)return fail(why);play('veil',{g:.5,at:[.7,1.1,2.8],room:'cell'});K.breath=.5;why=await watchFor(1.6);if(why)return fail(why);pose({});K.speed=.9;K.breath=.2;W.doorK=2;play('bolts',{g:1.1,at:[2.9,1.1,0],room:'cell',d:.1});go((async()=>{await walkTo([2.3,1.9],[3.1,.5]);play('dopen',{g:1.3,at:[3.2,1.1,0],room:'cell'});W.doorW=.92;W.corrW=.85;pose({duck:1});await wait(.5);await walkTo([3.2,-1.2])})());why=await watchFor(5.2)}
 else{pose({});K.yawW=undefined;K.breath=.25;K.speed=.9;await wait(.5);go((async()=>{await walkTo([2.3,1.9],[3.12,.5]);pose({duck:1});await walkTo([3.2,-1.2])})());why=await watchFor(4.4,s=>s==='eyes'?null:s)}
 if(why)return fail(why);await until(()=>K.z<-.9,4);pose({});K.in=false;K.breath=0;play('dshut',{g:1.4,at:[3.2,1.1,0],room:'cell'});W.doorK=6;W.doorW=0;W.corrW=0;cue('THE DOOR SHUTS');await wait(.8);play('bolts',{g:1.1,at:[2.9,1.1,0],room:'cell'});K.speed=1.1;go(walkTo([3.2-sd*9,-1.35]));await wait(2.6);on=0;each('dread');W.dread=0;W.visit=0;go(wait(3.5).then(()=>{K.on=false}));return true;
 async function fail(w){on=0;each('dread');each('unduck');W.visit=0;await caught(w==='eyes'?'face':'dark');return false}}
// ================= the day =================
const LINES=[['a13'],['a14'],['a15'],['a16'],['a21'],['a22']];let bag=[];
function remark(){const o=[];if(S.doors>2&&!W.sd){W.sd=1;return['a08',S.doors,'a09']}const h=S.hits[1];if(h>24&&(!W.sh1||h>W.sh1*2.1)){W.sh1=h;return['a10',h,'a09']}const m=Math.floor(S.secs/60);if(m>=6&&!W.sm){W.sm=1;return['a11',m,'a12']}if(!bag.length)bag=[...LINES].sort(()=>R()-.5);return bag.pop()}
const wakeUp=async(k=1.6)=>{P.force=1;P.lid=1;C.lid=1;resetExposure();await wait(.6);P.force=0;await wait(.16);P.blink=.3;await wait(.5);P.blink=.22};
// put it back the way they want it
async function again(wake=true){roomReset();const w=O.wall;w.refill(.55);W.prog=w.prog();lie(1);P.torch=0;FP.sw=0;fixtures();bedPrompt();hud.human=true;redraw();await wakeUp();await wait(.6);play('click',{g:.3});await say(['a03','name'],SP);if(S.human<=0)return 'dead';await wait(.3);await say('a04',SP)}
export async function tape1(){S.tape=1;if(S.human<100&&!S.mid)S.human=100;S.hits[1]=0;S.h0=S.human;save();Object.assign(date,{y:1994,m:2,d:11,s:3*3600+12*60+7,f:null});
 roomReset();W.fanOff=0;FP.tool='none';P.hasTorch=false;P.torch=0;P.bat=1;O.wall.d.fill(0);O.wall.cem.fill(0);O.wall.update();O.wall.newCrack();O.pile.count=0;O.bolt0.visible=true;O.deadHand.visible=false;lie(1);hud.human=true;redraw();S.stamp=null;S.doors=0;
 const bug=beetleLife();go(async()=>{await until(()=>S.seen0);await wait(rr(20,27));await until(()=>!P.busy&&P.mode==='walk'&&calmFor(25),60);await bleed()});
 P.force=1;P.lid=1;C.lid=1;C.fade=1;C.fadeC=[0,0,0];resetExposure();P.busy=1;P.canShut=true;await wait(.3);osdText('PLAY',4);C.fade=0;play('vplay',{g:.5});loop('L_breathP',.20,{t:.1});await wait(3.2);P.force=0;await wait(.12);P.blink=.4;await wait(.85);P.blink=.3;await wait(1.5);
 play('click',{g:.3,at:[3.2,2.3,0],room:'cell'});await say(['a01','name'],SP);await wait(.35);await say('a02',SP);await wait(.3);loop('L_breathP',.045,{t:3});P.busy=0;bedPrompt();
 S.seen0=true;
 // ---- a room with six things in it
 let found=false;const L={under:0,door:0,slot:0};
 item('bed',{p:()=>[.52,.55,2.35],r:.62,d:2.0,l:'LIE DOWN',when:()=>P.mode==='walk'&&!P.busy,on:()=>lie()});
 const unders=()=>({p:[.95,.20,2.15],r:.34,d:1.9,pri:.35,l:'LOOK UNDER THE BED',when:()=>P.mode==='walk'&&!P.busy&&P.x>1.0,on:underBed});
 item('under',unders());
 item('door',{p:[3.2,1.05,-.1],r:.42,d:1.5,l:'PULL THE DOOR',when:()=>P.mode==='walk'&&!W.visit&&W.fan>.5,on:async()=>{S.doors++;P.busy=1;FP.reach=.7;play('slap',{g:.5,at:[3.2,1,0],room:'cell'});await wait(.5);if(S.doors===1){sub('There is no handle on this side.',2.6)}play('reb0',{g:.14,at:[3.2,1,0],room:'cell'});await wait(.5);P.busy=0}});
 item('slot',{p:[3.2,1.5,-.12],r:.13,d:1.25,pri:.25,l:'LOOK THROUGH THE SLOT',when:()=>P.mode==='walk'&&!W.visit&&W.fan>.5,on:()=>peek(L)});
 item('chart',{p:[2.35,.66,3.46],r:.45,d:1.8,l:()=>L.ch?'LIFT THE EYE CHART':'READ THE EYE CHART',when:()=>P.mode==='walk'&&!W.visit&&!W.chartW,noclick:0,on:()=>readChart(L)});
 item('basin',{p:[3.95,.85,.78],r:.24,d:1.5,l:'TURN THE TAP',when:()=>P.mode==='walk'&&!L.tap,on:async()=>{L.tap=1;FP.reach=.5;play('knk',{g:.5,at:[3.95,.6,.8],room:'cell',r:.7});await wait(.9);sub('Something in the pipe moves away from your hand.',3.2);play('skit2',{g:.55,at:[3.95,.5,.8],room:'cell'});play('skit0',{g:.35,d:.9,at:[4.4,1.6,.8],room:'corr'})}});
 item('mirror',{p:[4.18,1.48,.80],r:.26,d:1.6,l:'LOOK IN THE MIRROR',when:()=>P.mode==='walk'&&!L.mir,on:()=>{L.mir=1;sub('They have taken the mirror down.',3)}});
 // nobody is telling you to do anything
 const tell=go(async()=>{await wait(34);if(FP.tool==='none'&&!L.under){play('click',{g:.25});await say('a23',SP)}await wait(30);if(!L.ch){play('click',{g:.25});await say('a24',SP)}await wait(28);if(FP.tool==='none')hint('There is something under the bed.',7)});
 each('un',()=>{if(FP.tool!=='none'&&L.ch&&!found)found=true});
 async function underBed(){if(P.busy)return;P.busy=1;FP.vis=false;L.under=1;item('under');const x0=P.x,z0=P.z,h0=P.h,y0=P.yaw,p0=P.pitch;play('fabric',{g:.3});const yw=Math.PI/2;let d=((yw-y0+PI)%(2*PI)+2*PI)%(2*PI)-PI;await over(.9,k=>{const e=ease(k);P.x=mix(x0,1.22,e);P.z=mix(z0,2.16,e);P.h=mix(h0,.17,e);P.yaw=y0+d*e;P.pitch=mix(p0,.0,e)});P.torch=0;C.key=.30;await wait(1.3);hud.sub='';await wait(.9);
  // while you are down there
  put(3.2+3.2,-1.35,-PI/2);K.vol=.8;go(walkTo([3.3,-1.1,.9]).then(()=>{K.yawW=0}));await wait(1.2);play('clk1',{g:.5,at:[.42,.1,2.1],room:'cell'});FP.vis=true;FP.reach=.6;FP.mode='walk';await wait(.35);O.bolt0.visible=false;FP.tool='bolt';await wait(.8);sub('A bolt. Somebody has been sharpening it.',3);
  const y1=P.yaw;await over(1.1,k=>{P.yaw=mix(y1,-.72,ease(k));P.h=mix(.17,.21,k)});await wait(2.0);K.yawW=undefined;go(walkTo([3.3-7,-1.35]).then(()=>{K.on=false}));await wait(2.6);
  // you look back to where the bolt was
  const y2=P.yaw;await over(.8,k=>{P.yaw=mix(y2,Math.PI/2,ease(k));P.h=mix(.21,.19,k)});await wait(.35);FP.vis=false;
  await splice({date:'NOV 02 1993',snd:'j_under',hold:1.35,set:t=>{lay(mix(.44,.50,ease(t/1.2)),.135,2.20,Math.PI/2+.10,1.42-.25*ease((t-.75)/.25)+.01*Math.sin(t*40),0);key(-.05,.10,-.05,.15+.015*Math.sin(t*50),'#dfe6ee')}});P.busy=1;P.lookK=undefined;C.key=.20;loop('L_breathP',.30,{t:.1});go(wait(4).then(()=>loop('L_breathP',.045,{t:3})));const x1=P.x,z1=P.z;await over(.8,k=>{P.h=mix(.21,1.6,ease(k))});P.H=1.6;P.busy=0;K.vol=1;redo()}
 const redo=()=>{if(FP.tool!=='none'&&L.ch&&!L.dig)startDig()};
 async function readChart(){if(!L.ch){L.ch=1;P.busy=1;const y0=P.yaw,p0=P.pitch,h0=P.h,x0=P.x,z0=P.z;let d=((PI-y0+PI)%(2*PI)+2*PI)%(2*PI)-PI;await over(.8,k=>{const e=ease(k);P.x=mix(x0,2.35,e);P.z=mix(z0,2.78,e);P.h=mix(h0,.80,e);P.yaw=y0+d*e;P.pitch=mix(p0,-.12,e)});await wait(2.0);P.busy=0;P.H=1.6;return}
  W.chartW=1;FP.reach=.5;play('paperu',{g:.55,at:[2.35,.8,3.4],room:'cell'});await wait(.7);if(FP.tool==='none')sub('The wall is a different color behind it. You would need something hard.',3.6);else sub('The wall is a different color behind it.',2.6);L.lift=1;redo()}
 async function startDig(){L.dig=1}
 await until(()=>L.dig);items.delete('chart');items.delete('basin');items.delete('mirror');
 // ================= dig =================
 fixtures();W.chartW=1;FP.tool='bolt';hint(touch.on?'TAP TO HIT THE WALL. AIM FOR THE CRACK.':'CLICK TO HIT THE WALL. AIM FOR THE CRACK.',9);
 const done=await shift1(L);return done}
// peering out
async function peek(L){if(P.busy)return;W.hold=1;try{await peek_(L)}finally{W.hold=0}}
async function peek_(L){P.busy=1;S.doors++;FP.vis=false;L.slot++;const x0=P.x,z0=P.z,h0=P.h,y0=P.yaw,p0=P.pitch;play('slot',{g:.35,at:[3.2,1.5,-.1],room:'cell'});let d=((0-y0+PI)%(2*PI)+2*PI)%(2*PI)-PI;W.slotW=1;W.corrW=.5;const scareIt=L.slot>=2&&!L.sc&&calmFor(40);
 if(scareIt){K.on=false}
 await over(.75,k=>{const e=ease(k);P.x=mix(x0,3.2,e);P.z=mix(z0,-.055,e);P.h=mix(h0,1.503,e);P.yaw=y0+d*e;P.pitch=mix(p0,0,e);if(k>.72)O.shutter.visible=false});P.fov=72;
 if(scareIt){L.sc=1;/* it is very dark out there. then it is not */W.corrW=W.corr=.03;W.lastJ=clk.t;await wait(2.0);silence(4.2);await wait(1.0);
  // it was there the whole time. it comes up into the gap
  const F=O.face;F.bare(1);F.top=0;const t0=clk.t;each('face',()=>{const t=clk.t-t0,k=ease(t/.95);F.visible=true;F.quaternion.identity();F.i.rotation.set(0,0,.10*Math.sin(t*1.3));F.position.set(3.2,mix(1.24,1.484,k),-.52);F.mouth(0,.1,t);pt.position.set(3.26,1.66,-.16);pt.color.set('#dfe6ff');pt.intensity=.055*ease(t/.7)});await wait(1.75);each('face');
  await face('j_slot',{after:.5});W.slotW=0;W.slot=0;play('slotc',{g:1.2,at:[3.2,1.5,0],room:'cell'});back(1);P.fov=64;loop('L_breathP',.34,{t:.1});go(wait(3.5).then(()=>loop('L_breathP',0,{t:3})))}
 else{await wait(L.slot===1?3.4:2.4);if(L.slot===1){play('far'+(R()*12|0),{g:.4,at:[9,1,-1.3],room:'corr',lp:1200})}await wait(.6);W.slotW=0;play('slotc',{g:.35,at:[3.2,1.5,-.1],room:'cell'})}
 O.shutter.visible=true;W.corrW=0;P.fov=64;await over(.5,k=>{P.z=mix(-.055,.62,ease(k));P.h=mix(1.503,1.6,k)});P.H=1.6;FP.vis=true;P.busy=0}

// ---- it lives here too
function beetleLife(){const b=O.bug;let x=2.5,z=1.9,a=1,st='walk',t=0,tg=[2.9,2.2];b.visible=true;b.position.set(x,0,z);O.bugU=dt=>{if(!b.visible)return;t-=dt;if(t<0){t=rr(1.2,5);st=R()<.55?'walk':'sit';const q=W.chartW&&R()<.5?[2.35+rr(-.3,.3),3.28]:[rr(1.3,3.4),rr(.5,3.1)];tg=freeCell(q[0],q[1])||q[1]>3.2?q:[2.4,2]}if(hyp(P.x-x,P.z-z)<.35&&P.mode==='walk'){st='run';tg=[x+(x-P.x)*3,z+(z-P.z)*3];tg[0]=cl(tg[0],1.1,3.7);tg[1]=cl(tg[1],.3,3.3)}if(st!=='sit'){const d=hyp(tg[0]-x,tg[1]-z);if(d<.03)st='sit';else{const w=Math.atan2(tg[0]-x,tg[1]-z);let q=((w-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;a+=q*Math.min(1,dt*6);const v=(st==='run'?.34:.07);x+=Math.sin(a)*v*dt;z+=Math.cos(a)*v*dt;b.step(v*dt*210);if(R()<dt*1.4)play('skit'+(R()*4|0),{g:.13,at:[x,0,z],room:'cell'})}}b.position.set(x,0,z);b.rotation.y=a};
 item('bug',{p:()=>[x,.02,z],r:.09,d:1.9,pri:.2,l:'STAMP ON IT',noclick:0,when:()=>P.mode==='walk'&&!P.busy&&b.visible&&S.stamp===null&&W.fan>.5&&!W.chartW,on:async()=>{S.stamp=true;P.busy=1;const p0=P.pitch;play('fabric',{g:.3});await over(.16,k=>{P.pitch=mix(p0,p0-.06,k);P.h=1.6+.03*k});play('crunch',{g:1,at:[x,0,z],room:'cell'});P.shake=.3;b.scale.y*=.16;b.visible=true;O.bugU=null;item('bug');await wait(.5);P.busy=0;await wait(.9);loop('L_hum',.02);sub('',0);await wait(.4);play('click',{g:.3});go(say('d01'.replace('d01','a22'),SP))}});
 return b}
// ================= the work, and the listening =================
async function shift1(L){const w=O.wall;let st={gift:0,hand:0,dose:0,n:0,lastS:clk.t,ajar:0,first:1};const can=()=>W.chart>.6&&!W.caught&&P.mode==='walk';let idle=0;
 const dig=()=>digger(w,{tape:1,can,power:()=>1+.35*cl((100-S.human)/100)+(st.boost||0),pile:n=>pileUp(n,2.35,3.40,'z',-1),hit:(good,ham)=>{idle=0;W.prog=w.prog();W.noise=Math.max(W.noise,ham?1.2:1);if(W.fan<.45)W.heard+=ham?1.5:1}});dig();
 each('idle',dt=>{idle+=dt;W.noise=Math.max(0,W.noise-dt*2)});
 each('hand',()=>{if(!st.hand&&W.prog>.30&&W.fan>.6&&!W.visit&&W.chart>.8&&P.mode==='walk'&&!P.busy&&calmFor(50)){st.hand=1;go(deadHand())}});
 async function deadHand(){const h=O.deadHand;let b=null;for(let t=0;t<60;t++){const a=R()*7,r=R()*.6,x=w.cx+Math.cos(a)*r*w.hw,y=w.cy+Math.sin(a)*r*w.hh-.02,d=w.at(x,y);if(!b||d>b[2])b=[x,y,d]}const q=w.m.localToWorld(V3(b[0],b[1],-b[2]));h.position.set(q.x,q.y-.01,Math.min(q.z-.07,3.5+.035));O.dhH.set('hook');O.deadTorch.visible=true;h.visible=true;play('sting',{g:.6});play('gasp',{g:.5,d:.1});caught_(.35);w.cr.x=b[0];item('hand',{p:()=>[h.position.x,h.position.y,h.position.z-.08],r:.16,d:1.5,pri:.6,l:'TAKE THE FLASHLIGHT',when:()=>P.mode==='walk'&&W.chart>.5,on:async()=>{item('hand');P.busy=1;W.hold=1;act.held=false;FP.reach=.6;P.lookK=0;play('crk1',{g:.7,at:[q.x,q.y,q.z],room:'cell'});const hp=h.position.clone(),hq=h.quaternion.clone(),z0=P.z,h0=P.h;each('hg',()=>aimAt(hp,.10));await wait(.7);play('crk0',{g:.5,at:[q.x,q.y,q.z],room:'cell'});sub('It will not let go.',1.8);h.position.z-=.012;await wait(1.0);h.position.z+=.012;silence(2.2);await wait(.95);
   // the light comes on by itself. it is pointing at you
   hud.mute=1;redraw();h.visible=false;const x0=P.x;go(over(.08,k=>{P.x=mix(x0,hp.x,k);P.z=mix(z0,3.10,k);P.h=mix(h0,hp.y+.22,k);P.pitch=mix(P.pitch,-.1,k)}));each('wh',()=>{C.white=.9*Math.exp(-(clk.t-t0)*11)});const t0=clk.t;
   // this one never got its mouth open
   await face('j_grab',{naked:1,hold:.98,md:0,after:.3,bite:0,col:'#fff0d4',shut:t=>.05+.17*Math.abs(Math.sin(t*21))+.05*Math.sin(t*57)});
   // and lets go
   each('hg');each('wh');C.white=0;back();P.busy=1;h.visible=true;O.deadTorch.visible=false;h.position.copy(hp);h.quaternion.copy(hq);O.dhH.pose([0,0,0],[.30,.94,-.05],[.10,-.12,1]);hud.mute=0;P.hasTorch=true;P.bat=.55;play('torch',{g:.5});FP.vis=true;P.torch=1;P.x=2.35;P.z=2.25;P.h=.62;P.pitch=.05;P.shake=.5;play('bf0',{g:.9,r:.6});play('gasp',{g:.8,d:.1});redraw();loop('L_breathP',.45,{t:.1});await wait(1.5);await over(.9,k=>{P.h=mix(.62,1.6,ease(k))});P.H=1.6;P.lookK=undefined;P.busy=0;W.hold=0;go(wait(3).then(()=>loop('L_breathP',0,{t:3})));hint(touch.on?'LIGHT: FLASHLIGHT. THE BATTERY DOES NOT LAST.':'F  FLASHLIGHT. THE BATTERY DOES NOT LAST.',6);await wait(5);await until(()=>!inView(h.position));h.visible=false;play('skit1',{g:.5,at:[q.x,q.y,q.z+.3],room:'tun'})}})}
 const caught_=k=>{P.shake=Math.max(P.shake,k)};
 // something else has been using the hole
 W.peer=()=>{if(st.peer||st.n<1||W.prog<.03||W.prog>.60||W.fanW<1||W.visit||!calmFor(50))return false;st.peer=1;go(inHole());return true};
 async function inHole(){W.hold=1;P.busy=1;act.held=false;FP.sw=0;FP.reach=.5;P.lookK=0;const x0=P.x,z0=P.z,h0=P.h,c=V3(2.35,.80,3.45);W.chartW=1;play('paperu',{g:.6,at:[2.35,.8,3.4],room:'cell'});const t0=clk.t;
  each('face',()=>{const t=clk.t-t0;aimAt(c,.10);lay(2.35+.004*Math.sin(t*3),.795+.012*ease((t-1)/.3),3.405,PI,.30*ease((t-1.15)/.22),1,{top:1});O.face.visible=W.chart>.30;pt.position.set(2.15,1.25,2.95);pt.color.set('#ffe9c8');pt.intensity=.16*cl(t*3)});go(over(.75,k=>{const e=ease(k);P.x=mix(x0,2.35,e);P.z=mix(z0,2.84,e);P.h=mix(h0,1.02,e)}));
  await wait(.9);FP.vis=false;silence(3);await wait(.85);each('face');await face('j_hole',{naked:1,hold:1.0,after:.25});
  // you let go of the paper
  W.chartW=0;W.chart=.5;play('paperd',{g:.9,at:[2.35,.8,3.4],room:'cell'});P.z=2.15;P.h=.70;P.yaw=PI;P.pitch=.10;back(1);P.busy=1;loop('L_breathP',.45,{t:.1});for(let i=0;i<9;i++)w.hit(w.cr.x+(R()-.5)*.14,w.cr.y+(R()-.5)*.14,1.2,true);w.newCrack();W.prog=w.prog();await wait(1.6);await over(1.0,k=>{P.h=mix(.70,1.6,ease(k))});P.H=1.6;P.busy=0;W.hold=0;go(wait(3).then(()=>loop('L_breathP',0,{t:3})));await until(()=>W.chartW,60);await wait(.5);sub('It is deeper than you left it.',3.2)}
 // things that are only different when you were not looking
 each('odd',dt=>{st.odd=(st.odd??22)-dt;if(st.odd<0&&W.fan>.6&&!W.visit&&P.mode==='walk'&&W.chartW){st.odd=rr(26,48);const pb=V3(.5,.6,2.3);if(!inView(pb)){const k=Math.min(3,1+(st.sh||0));st.sh=k;O.bl0.visible=false;for(const i of[1,2,3])O['bl'+i].visible=i===k;play('sheet',{g:.10,at:[.5,.6,2.3],room:'cell',lp:900})}}});
 // ---- the clock of it
 while(true){ // noise: work
  W.quiet=false;let T0=clk.t;const len=st.first?rr(26,32):rr(40,64)*(1-.18*cl(W.prog));let rm=clk.t+rr(11,20);W.heard=0;
  while(clk.t-T0<len||W.hold){await wait(.1);if(W.hold)continue;if(W.prog>=.965)return finish();if(st.forced)break;
   if(!st.gift&&W.prog>.60&&FP.near&&P.mode==='walk'&&calmFor(55)&&clk.t-T0>7){st.gift=1;await gift();T0=clk.t-8;rm=clk.t+14;if(W.prog>=.965)return finish()}
   if(!st.dose&&W.prog>.43&&st.n>=2&&clk.t-T0>12){st.dose=1;const ok=await dose();if(!ok)return dead1();T0=clk.t-4;rm=clk.t+16;loop('L_rest',.28,{t:3});go(wait(16).then(()=>loop('L_rest',0,{t:5})))}
   if(clk.t>rm&&!talking()){rm=clk.t+rr(24,40);if(idle>13&&st.n&&W.prog>.05){play('click',{g:.25});await say('a25',SP);const t=clk.t;await until(()=>idle<1.2,14);if(idle<2)await say('a26',SP)}else if(st.n>0||clk.t-T0>16){play('click',{g:.25});go(say(remark(),SP))}}}
  if(W.prog>=.965)return finish();
  // the fan
  st.n++;const abrupt=!st.first&&R()<.16;W.fanK=abrupt?6:.62;W.fanW=0;W.lampW=.30;W.lampK=1.4;play('relay',{g:.5,at:[4.1,2,1.9],room:'cell'});if(W.hits_)0;cue('THE FAN SLOWS DOWN');W.heard=0;
  if(st.first)hint(touch.on?'USE: COVER THE HOLE, THEN LIE DOWN. HOLD EYES TO CLOSE THEM.':'E: COVER THE HOLE. E: LIE DOWN. HOLD SPACE: CLOSE YOUR EYES.',11);
  const from=st.first?15:abrupt?rr(5.5,7):rr(7,10);W.quiet=true;const fal=!st.first&&R()<.22&&!st.forced;st.forced=0;
  const t1=clk.t;let r=true;
  if(fal){W.dread=.3;const lim=rr(9,15);while(clk.t-t1<lim){await wait(.1);if(W.heard>=1)break}if(W.heard>=1)r=await visit({from:4.5,enter:true,speed:1.5,quick:1,stay:5})}
  else{await wait(st.first?2.4:abrupt?.4:1.5);if(W.heard>=1&&!st.first){r=await visit({from:5,speed:1.5,quick:1,enter:true})}else{const en=st.first?false:R()<.25+.55*cl(W.prog*1.4)||W.heard>0;r=await visit({from,enter:en,fake:en&&st.n>2&&R()<.42,stay:rr(4,6.5),speed:st.first?.95:undefined})}}
  st.first=0;if(!r){const q=await again();if(q==='dead')return dead1();dig();if(!P.hasTorch){st.hand=0;O.deadHand.visible=false}continue1();W.fan=1;W.fanW=1;W.lampW=1;W.prog=w.prog();W.lastJ=clk.t;st.sh=0;continue}
  // nothing can happen now. they have to let you rest or it does not work
  await wait(rr(.8,2.2));W.fanK=.9;W.fanW=1;W.lampW=1;W.lampK=1.2;play('relay',{g:.5,at:[4.1,2,1.9],room:'cell'});cue('THE FAN STARTS');loop('L_rest',.34,{t:3});go(wait(rr(17,24)).then(()=>loop('L_rest',0,{t:5})));st.odd=rr(9,18);
  if(!st.ajar&&W.prog>.50&&!W.caught){st.ajar=1;go(ajar())}else if(!L.sc&&!st.call&&st.n>=3&&L.slot<9){st.call=1;go(call())}}
 // somebody is being very quiet, just outside
 async function call(){await wait(rr(7,11));await until(()=>calmFor(45)&&!P.busy||W.quiet,30);if(W.visit||W.caught||W.quiet||L.sc)return;L.slot=Math.max(L.slot,1);play('knk',{g:.55,at:[3.2,1.45,-.12],room:'cell'});await wait(1.0);sayName({at:[3.2,1.5,-.16],room:'cell',g:1.7,r:.82,lp:2400,ref:.9});cue('YOUR NAME, THROUGH THE SLOT');await wait(9);if(!L.sc&&!W.quiet&&!W.visit)play('knk',{g:.7,at:[3.2,1.45,-.12],room:'cell'})}
 function continue1(){each('idle',dt=>{idle+=dt;W.noise=Math.max(0,W.noise-dt*2)})}
 async function dead1(){return 'dead'}
 // ---- he knows. he has always known
 async function gift(){const b=V3(0,0,1);W.lastJ=clk.t;const f=look().clone();f.y=0;f.normalize();W.fanW=1;await wait(.3);P.nopick=1;const bx_=P.x-f.x*.75,bz=P.z-f.z*.75;put(cl(bx_,.5,3.7),cl(bz,.5,3.0),Math.atan2(f.x,f.z));K.in=true;K.on=true;K.y=0;pose({lean:.34,nod:.30,ar:[.74,.06,.16]},1);K.breath=0;/* you hear it stop being empty behind you */silence(1.3,['L_fan']);W.fan=.0;W.fanW=0;W.fanK=30;K.breath=.5;await wait(1.3);const t0=clk.t;let y0=P.yaw;await until(()=>{const d=Math.abs(((Math.atan2(-(K.x-P.x),-(K.z-P.z))-P.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI);return d<.8},4.5);
  P.busy=1;act.held=false;FP.sw=0;const y1=P.yaw,ty=Math.atan2(-(K.x-P.x),-(K.z-P.z));let d=((ty-y1+PI)%(2*PI)+2*PI)%(2*PI)-PI;const fast=Math.abs(d)>.8?.28:.10;scare('j_gift',{len:.9,d:fast*.5,back:3});const p0=P.pitch,h0=P.h;pt.position.set(P.x,P.h+.25,P.z);pt.color.set('#ffe8c8');each('gl',()=>{pt.intensity=mix(pt.intensity,.18,.1)});await over(fast,k=>{P.yaw=y1+d*ease(k);P.pitch=mix(p0,.45,ease(k));P.h=mix(h0,1.25,k)});P.shake=.5;P.H=1.25;P.kneel=0;await wait(1.5);K.breath=.8;
  // a hammer. handle first
  const hm=FP.ham.clone();hm.visible=true;const wr=K.o.b.wrist_R;pose({lean:.45,nod:.25,ar:[.55,1.05,.55]});await wait(1.5);const g=new T.Group();g.add(hm);scene.add(g);each('hm',()=>{const q=V3();wr.updateWorldMatrix(true,false);wr.getWorldPosition(q);g.position.set(mix(q.x,P.x,.18),q.y-.05,mix(q.z,P.z,.18));g.rotation.set(.3,K.yaw+PI/2,.2)});play('keysj',{g:.25,at:[K.x,1,K.z],room:'cell'});
  P.busy=0;P.nomove=1;P.nopick=0;P.lim=[P.yaw-.6,P.yaw+.6,-.4,.8];let took=0;item('ham',{p:()=>[g.position.x,g.position.y,g.position.z],r:.5,d:3,l:'TAKE IT',on:()=>{took=1}});await until(()=>took,14);item('ham');each('hm');scene.remove(g);P.nopick=1;FP.reach=.5;play('clk0',{g:.7});await wait(.35);FP.tool='ham';pose({lean:.30,nod:.45});await wait(1.6);
  play('stroke',{g:.5,at:[P.x,P.h,P.z],room:'cell'});await wait(1.4);P.lim=null;K.breath=.25;pose({});K.speed=.8;P.nomove=0;P.nopick=0;P.H=1.6;each('gl',()=>{pt.intensity*=.95;if(pt.intensity<.002){pt.intensity=0;each('gl')}});W.doorK=2;play('bolts',{g:.7,at:[2.9,1.1,0],room:'cell'});play('dopen',{g:1.3,at:[3.2,1.1,0],room:'cell',d:.5});await wait(.6);W.doorW=.92;W.corrW=.85;await walkTo([2.9,1.2],[3.12,.4]);pose({duck:1});await walkTo([3.2,-1.2]);pose({});K.in=false;K.breath=0;W.doorK=6;W.doorW=0;W.corrW=0;play('dshut',{g:1.4,at:[3.2,1.1,0],room:'cell'});await wait(.9);play('bolts',{g:1.1,at:[2.9,1.1,0],room:'cell'});go(walkTo([12,-1.35]).then(()=>{K.on=false}));W.fanK=.9;W.fanW=1;await wait(2.2);play('click',{g:.3});go(say('a17',SP));dig()}
 async function dose(){W.dosing=1;try{return await dose_()}finally{W.dosing=0}}
 async function dose_(){play('click',{g:.3});go(say('a06',SP));loop('L_troll',.0,{id:'tro',at:[9,.3,-1.35],room:'corr'});const t0=clk.t;let x=10;each('tro',dt=>{x=Math.max(3.2,x-dt*.46);loop('L_troll',x>3.25?.9:0,{id:'tro',at:[x,.3,-1.35],room:'corr',t:.1})});W.dread=.4;const ok=await until(()=>x<=3.25,24);each('tro');loop('L_troll',0,{id:'tro',t:.05});let why=await watchFor2(1.2);
  put(3.3,-1.2,0);K.breath=.2;play('bolts',{g:1.3,at:[2.9,1.1,0],room:'cell'});await wait(1.2);play('dopen',{g:1.3,at:[3.2,1.1,0],room:'cell'});W.lampW=.12;W.doorK=2;W.doorW=.92;W.corrW=.85;K.in=true;pose({duck:1});await wait(.9);if(see()){W.fanW=0;await caught('dark');const q=await again();dig();W.fan=1;W.fanW=1;W.lampW=1;return q!=='dead'}
  K.speed=.8;go(walkTo([3.15,.45],[2.3,1.9],[1.36,2.48]).then(()=>pose({lean:.85,nod:.2,ar:[.5,.6,.6]})));let w_=await watchFor2(5.4);K.yawW=-1.95;if(!w_){play('fabric',{g:.5,at:[.7,.8,2.8],room:'cell'});await say('a05',SP);w_=await watchFor2(.5)}if(w_){await caught(w_==='eyes'?'face':'dark');const q=await again();dig();W.fan=1;W.fanW=1;W.lampW=1;return q!=='dead'}
  play('dose',{g:1});P.shake=.25;human(-12);C.warp=.35;C.pink=.0;wow(7,.3);play('gasp',{g:.6,d:.9});await wait(2.6);pose({});K.yawW=undefined;play('click',{g:.2});go(say('a07',SP));go((async()=>{await walkTo([2.3,1.9],[3.12,.5]);pose({duck:1});await walkTo([3.2,-1.2]);pose({});K.in=false;K.breath=0;play('dshut',{g:1.4,at:[3.2,1.1,0],room:'cell'});W.doorK=6;W.doorW=0;W.corrW=0;await wait(.9);play('bolts',{g:1.1,at:[2.9,1.1,0],room:'cell'});await walkTo([12,-1.35]);K.on=false})());each('dz',dt=>{C.warp=Math.max(0,C.warp-dt*.016);cam.fov+=Math.sin(clk.t*1.1)*.05*C.warp;if(C.warp<=0)each('dz')});go(wait(14).then(()=>wow(1,4)));await wait(7);W.lampW=1;W.dread=0;st.boost=.22;st.n++;W.lastJ=clk.t;return true}
 async function watchFor2(t){const a=clk.t;let b=0;while(clk.t-a<t){const s=see();b=s?b+.05:0;if(b>.42)return s;await wait(.05)}return null}
 // ---- somebody forgot to close it
 async function ajar(){await wait(rr(9,15));if(W.visit||W.caught||W.quiet)return;play('creak',{g:.4,at:[3.2,1,0],room:'cell'});W.doorK=.8;W.doorW=.10;W.corrW=.45;W.doorSolid=0;S.ajar=1;let gone=0;item('ajar',{p:[2.85,1.1,.05],r:.4,d:1.35,pri:.5,l:'OPEN THE DOOR',when:()=>P.mode==='walk'&&!W.visit&&W.door>.05&&W.fan>.4,on:async()=>{item('ajar');gone=1;W.hold=1;P.busy=1;FP.reach=.6;S.doors++;K.on=false;W.doorK=1.3;W.doorW=.26;play('creak',{g:.5,at:[3.2,1,0],room:'cell'});W.corrW=.9;const q=V3(2.98,1.52,-.7),y0=P.yaw,p0=P.pitch,x0=P.x,z0=P.z;P.lookK=0;each('aj',()=>aimAt(q,.07));
   // there is nobody there
   await wait(2.5);silence(4);await wait(1.1);FP.vis=false;put(2.30,-.58,.35);K.near=1;K.y=0;pose({lean:.30,nod:.10,tilt:.35},1);K.on=true;await over(.42,k=>{K.x=mix(2.30,2.99,ease(k));K.yaw=mix(.35,.02,k)});await wait(.55);each('aj');K.near=0;K.on=false;
   await face('j_door',{hands:1,hold:.95,after:.25});W.doorK=14;W.doorW=0;W.corrW=0;play('dshut',{g:1.5,at:[3.2,1.1,0],room:'cell'});P.x=mix(x0,2.6,.5);P.z=1.45;P.h=.62;P.yaw=.15;P.pitch=.12;back(1);P.busy=1;K.breath=0;loop('L_breathP',.45,{t:.1});await wait(1.0);play('bolts',{g:1.1,at:[2.9,1.1,0],room:'cell'});await wait(.9);put(3.3,-1.3,PI/2);K.on=true;await over(.9,k=>{P.h=mix(.62,1.6,ease(k))});P.H=1.6;go(wait(2.5).then(()=>loop('L_breathP',0,{t:3})));P.busy=0;W.hold=0;go(walkTo([11,-1.35]).then(()=>{K.on=false}));await wait(1.2);play('click',{g:.3});go(say('a18',SP))}});
  await until(()=>gone||W.quiet,26);if(!gone){item('ajar');W.doorK=5;W.doorW=0;W.corrW=0;play('dshut',{g:.8,at:[3.2,1.1,0],room:'cell'})}}
 // ---- through
 async function finish(){items.clear();each('odd');each('hand');P.busy=1;act.held=false;FP.sw=0;act.hit=null;S.mid=0;play('crk2',{g:1,at:[2.35,.6,3.5],room:'cell'});play('deb1',{g:1,at:[2.35,.5,3.5],room:'cell'});for(let j=0;j<w.d.length;j++){const i=j%77,r=(j/77)|0,x=(i/76-.5)*w.w,y=(.5-r/76)*w.h;if(w.inHole(x,y)<.94)w.d[j]=Math.max(w.d[j],w.T*1.01)}w.update();P.shake=.6;X.tun.visible=true;A.hole=1;loop('L_air',.5,{at:[2.35,.6,4.3],room:'tun',t:.3});await wait(1.4);P.busy=0;sub('Cold air. It goes all the way through.',3.4);if(S.stamp===null)S.stamp=false;
  // the fan stops. not slowly
  await wait(2.2);W.fanK=9;W.fanW=0;W.lampW=.2;play('cutoff',{g:.6});cue('EVERYTHING STOPS');let inn=0;item('thru',{p:[2.35,.58,3.5],r:.4,d:1.9,l:'CRAWL THROUGH',pri:1,when:()=>P.mode==='walk',on:()=>{inn=1}});put(12,-1.35,-PI/2);K.speed=1.9;K.run=0;go((async()=>{await wait(1.5);play('click',{g:.3});go(say('a18',SP));await walkTo([3.3,-1.1]);if(inn)return;play('bolts',{g:1,at:[2.9,1.1,0],room:'cell'})})());
  const ok=await until(()=>inn,15);if(!inn){W.doorW=.92;W.corrW=.9;play('dopen',{g:1,at:[3.2,1.1,0],room:'cell'});await wait(.6);await caught('dark');const q=await again(0);if(q==='dead')return 'dead';for(let j=0;j<w.d.length;j++)w.d[j]=0;w.hits=0;for(let i=0;i<46;i++){w.hit(w.cr.x,w.cr.y,1.2,true);w.newCrack()}W.prog=w.prog();act.hit=null;return shift1(L)}
  return 'tunnel'}}
const fr=new T.Frustum(),fm=new T.Matrix4();export const inView=p=>{fr.setFromProjectionMatrix(fm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));return fr.containsPoint(p)&&P.lid<.9};
