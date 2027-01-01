// when it gets to you
import {T,V3,C,cam,scene,PI,R,cl,mix,hyp,ease,resetExposure} from './vhs.js';
import {G} from './mats.js';
import {O,X,lamp,pt,hemi,sA,sB,torch} from './world.js';
import {headAt,nod,front,rest,arms} from './people.js';
import {A,play,loop,silence,scare,hush,ac} from './audio.js';
import {S,P,clk,wait,until,go,each,over,act,hud,redraw,opt,look,sub} from './game.js';
import {FP,Hand} from './fp.js';
import {K,put,pose,beam,tickKeeper,bareK} from './keeper.js';
// the room you are in tells us how to put its lights out, how to put them back, and where the door is
export const env={dark:null,light:null,way:[3.2,.3]};
export const PIN=2.4;
const h1=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},fl_=()=>opt.flash!==false;
export const loc=(x,y,z)=>V3(x,y,z).applyQuaternion(cam.quaternion).add(cam.position);
export const key=(x,y,z,i,c='#eaf0ff')=>{pt.position.copy(loc(x,y,z));pt.intensity=i;pt.color.set(c)};
export const rim=(x,y,z,i,c='#aebcff')=>{G.lon.value=0;lamp.position.copy(loc(x,y,z));lamp.intensity=i;lamp.color.set(c)};
const wrapA=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
export const aimAt=(v,k=1)=>{const c=cam.position,dx=v.x-c.x,dz=v.z-c.z;P.yaw+=wrapA(Math.atan2(-dx,-dz)-P.yaw)*k;P.pitch=mix(P.pitch,Math.atan2(v.y-c.y,hyp(dx,dz)),k)};
// holding your eyes shut does not help any more
export const open=()=>{P.force=0;P.noblink=1;P.canShut=false;P.blink=0;P.lid=0;P.eyes=0;C.lid=0};
const mute=()=>{hud.mute=1;hud.hint='';sub('');P.prompt='';redraw()};
// it is the only thing in the room, and nothing is allowed to be in front of it
const others=k=>{hemi.intensity=.015*k;scene.environmentIntensity=.05*k;sA.intensity=sB.intensity=torch.intensity=0};
// your ears, afterwards
export function ring(g=.05,t=3.2){const c=ac();if(!c||c.state!=='running')return;const o=c.createOscillator(),n=c.createGain(),q=c.currentTime;o.frequency.value=5900;n.gain.setValueAtTime(0,q);n.gain.linearRampToValueAtTime(g,q+.04);n.gain.exponentialRampToValueAtTime(.0004,q+t);o.connect(n);n.connect(A.loud);o.start(q);o.stop(q+t+.1)}
// ---- his hands, on both sides of your head
let HN=null;export const hands=()=>{if(HN)return HN;HN=[new Hand(1,1),new Hand(-1,1)];for(const h of HN){h.set('hook');h.g.visible=false;scene.add(h.g);h.g.traverse(m=>front(m))}return HN};
const grab=(k,t,f=0)=>{for(const h of hands()){const s=h.s;h.g.visible=true;const a=loc(s*mix(.50,.150,k)+Math.sin(t*49+s)*.005,mix(-.10,f?.045:-.035,k)+Math.sin(t*31+s)*.006,mix(-.02,-.205,k));const X=V3(s*.30,.90,-.30).applyQuaternion(cam.quaternion),Z=V3(s*.96,f?.25:-.22,.30).applyQuaternion(cam.quaternion);h.pose([a.x,a.y,a.z],[X.x,X.y,X.z],[Z.x,Z.y,Z.z])}};
const drop=()=>{for(const h of HN||[])h.g.visible=false};
// the same hands, coming along the ground
export const paws=(t,k=1)=>{for(const h of hands()){const s=h.s,st=Math.floor(t*7),b=(st+(s>0?1:0))%2;h.g.visible=k>0;const a=loc(-s*(.205+.012*h1(st+s)),-.150+(b?0:.040),-.34+(b?.085:0)-.25*(1-k));const X=V3(s,.16,.05).applyQuaternion(cam.quaternion),Z=V3(-s*.26,-.06,-1).applyQuaternion(cam.quaternion);h.pose([a.x,a.y,a.z],[X.x,X.y,X.z],[Z.x,Z.y,Z.z])}};
// ---- as close as it gets
export async function face(snd,o={}){const F=O.face,up=o.flip?PI:0,T=o.hold||1.05,am=o.am??1,b_=o.bite??1;open();mute();P.busy=1;P.lookK=0;P.lim=null;act.held=false;FP.vis=false;K.on=false;F.bare(1,o.naked);F.top=1;rest(F.o);arms(F.o,.74);F.visible=true;cam.fov=P.fov=47;Object.assign(C,{jam:0,warp:0,track:0,wob:0,dim:0,blur:0,pin:PIN,fade:0});resetExposure();
 const t0=clk.t;if(snd)scare(snd,{len:T+.9,back:2,r:o.r||1});if(o.md!==0)go(wait(T*.33).then(()=>play('m_out',{loud:1,g:.62,j:.06,o:.034})));
 each('face',()=>{const t=clk.t-t0,k=.35+.65*ease(t/.085),b=cl((t-(T-.14))/.14)*b_,st=Math.floor(t*16);const w=(t>.14&&t<T*.60?1:.14)*am;
  const yw=(h1(st)-.5)*1.15*w,rl=(h1(st+50)-.5)*.95*w,px=(h1(st+90)-.5)*.35*w;
  const d=mix(mix(.52,.275,k),.115,b*b)+.007*Math.sin(t*83);const y=(.030*k+.050*b)*(up?-1:1)+.006*Math.sin(t*71);
  F.at(cam,.008*Math.sin(t*57)+(h1(st+9)-.5)*.02*w,y,d,up+rl*.35,(-.10*k)*(up?-1:1),yw*.25);nod(F.o,px,yw,rl*.6);F.mouth(o.shut?o.shut(t):cl((t-.02)/.085)*(1+.10*b)+.05*Math.sin(t*67)*cl(t*5),cl((t-T*.34)/.11)*(o.md??1),t,{jx:.010*Math.sin(t*43)*w,snap:b>0?0:t>T*.34?.55+.45*Math.sin(t*31):1});
  const s=fl_()?(t<.10||Math.sin(t*78)>-.62?1:.10):.85;others(1);key(.05*Math.cos(t*9),up?.20:-.20,-.085,.36*s*(d/.275)**1.35,o.col);rim(.34,up?-.20:.24,-.60,.62*s,o.rim);if(o.hands)grab(ease((t-.03)/.09),t,up);
  P.shake=.55*k;P.fov=cam.fov=t<.06?60:mix(47,43,Math.random());C.warp=.10*w;C.inv=fl_()&&t<.034?1:0});
 await wait(T);C.fade=1;C.fadeC=[0,0,0];C.inv=0;each('face');calm();if(b_)play('m_bite',{loud:1,g:.85,j:.05,o:.034});ring();await wait(o.after??1.2)}
// put everything back the way it was
export function calm(){const F=O.face;F.visible=false;F.top=1;F.bare(1);rest(F.o);arms(F.o,.74);drop();C.warp=0;C.jam=0;C.pin=0;C.inv=0;pt.intensity=0;cam.fov=P.fov=64;P.shake=0;if(A.zone==='tun'||A.zone==='intake')lamp.intensity=0;resetExposure()}
// ---- somewhere he can really stand, that you can really see
export function stage(want=2.7){const c=cam.position,f=P.free||(()=>true),w=env.way,dw=hyp(w[0]-c.x,w[1]-c.z)||1;let b=null;for(let i=0;i<48;i++){const a=i/48*2*PI,x=Math.sin(a),z=Math.cos(a);let n=0,e=0;for(let d=.75;d<want+.05;d+=.1){if(f(c.x+x*d,c.z+z*d)){if(!n)n=d;e=d}else if(n||d>1.5)break}if(!n)continue;const s=Math.min(e,want)-1.2*Math.max(0,n-.85)+.5*((w[0]-c.x)*x+(w[1]-c.z)*z)/dw;if(!b||s>b.s)b={s,x,z,n,e}}return b||{x:look().x,z:look().z,n:.8,e:1.5}}
const spot=(s,d,p={},o={})=>{const c=cam.position;put(c.x+s.x*d,c.z+s.z*d,Math.atan2(-s.x,-s.z)+(o.turn||0));K.in=true;K.y=0;K.still=true;pose(p,1);bareK(o.bare?1:0);tickKeeper(0);const h=headAt(K.o);h.y-=o.low??.10;aimAt(h)};
// a flash going off beside your head
const bulb=(d,T=.30,g=1)=>{const t0=clk.t,I=1.9*g*d**1.55;C.pin=PIN;resetExposure();play('relay',{g:1,o:.034});each('bulb',()=>{const t=clk.t-t0,c=cam.position;others(.6);pt.position.set(c.x,c.y+.20,c.z);pt.color.set('#e4ebff');pt.intensity=t<.075?I:I*Math.exp(-(t-.075)*9);if(t>T){pt.intensity=0;each('bulb');C.pin=0;K.on=false}})};
const black=async()=>{await until(()=>!P.busy,.8);P.busy=1;open();mute();act.held=false;FP.vis=false;FP.sw=0;P.lim=null;P.torch=0;P.kneel=0;P.lookK=0;K.on=false;K.breath=0;K.path=[];beam.want=0;beam.on=0;C.track=0;env.dark?.();pt.intensity=0;play('cutoff',{g:.85})};
// ---- you opened them too soon
export async function jumpFace(snd='j_face'){await until(()=>!P.busy,.8);P.busy=1;open();mute();FP.vis=false;P.lookK=0;act.held=false;/* he has stopped. he is looking at you look */K.breath=0;K.path=[];if(!K.on||hyp(K.x-cam.position.x,K.z-cam.position.z)>1.7){const s=stage(1.6);put(cam.position.x+s.x*Math.max(.8,s.n),cam.position.z+s.z*Math.max(.8,s.n),Math.atan2(-s.x,-s.z));pose({lean:.45,nod:.25},1)}K.in=true;K.on=true;tickKeeper(0);const y0=P.yaw,p0=P.pitch,h=headAt(K.o),dx=h.x-cam.position.x,dz=h.z-cam.position.z,d=wrapA(Math.atan2(-dx,-dz)-y0),tp=Math.atan2(h.y-cam.position.y,hyp(dx,dz));P.lim=null;silence(1.6);K.tilt=0;
 await over(.34,k=>{const e=ease(k);P.yaw=y0+d*e;P.pitch=mix(p0,tp,e);K.tilt=.6*e;K.lk=8;K.nyW=.3*e});await wait(.55);/* it lifts the veil for you */bareK(1);K.md=.2;play('veil',{g:.9,o:.03});each('lf',()=>{key(0,-.12,-.05,.22)});await wait(.30);if(snd==='j_lie'){/* this one breathes in first */scare(snd,{len:2.4,back:2});await wait(.37);snd=null}each('lf');K.lk=0;K.tilt=0;K.md=0;env.dark?.();await face(snd,{hands:1});bareK(0);P.lookK=undefined}
// ---- it is dark, and you are not where you should be
const V=[
 // every time the flash goes off he is closer
 async()=>{silence(5.4);await wait(.25);const s=stage(),f=Math.min(s.e,2.7),n=Math.max(s.n,.80);play('fabric',{g:.25});await wait(.95);spot(s,f,{lean:.05},{turn:PI,low:.35});bulb(f);await wait(1.15);spot(s,mix(f,n,.5),{lean:.12,nod:.12,tilt:.55},{low:.2});bulb(mix(f,n,.5));await wait(1.05);spot(s,n,{lean:.20,nod:.10,tilt:-.2},{bare:1,low:.04});K.md=.1;bulb(n,.36,.9);await wait(1.30);K.md=0;await face('j_c0',{am:1})},
 // he runs
 async()=>{silence(2.9);await wait(.25);const s=stage(3.2),f=Math.min(s.e,3.2);spot(s,f,{lean:.55,nod:-.45,ar:[.74,1.15,.35]},{low:.25});K.on=false;await wait(1.55);K.on=true;K.run=1;K.quiet=1;const t0=clk.t,c=cam.position.clone();C.pin=PIN;resetExposure();play('bt1',{g:1});let sn=0;each('face',()=>{const t=clk.t-t0,k=cl(t/.58)**1.25,d=mix(f,.62,k);K.on=true;K.ph=t*19;K.sp=1.7;K.x=c.x+s.x*d;K.z=c.z+s.z*d;others(.6);pt.position.set(c.x,c.y+.15,c.z);pt.color.set('#e4ebff');pt.intensity=1.7*d**1.5*(fl_()?(Math.sin(t*58)>-.15?1:.03):.8);P.shake=.2+.4*k;const h=headAt(K.o);h.y-=.15;aimAt(h,.5);if(t>sn){sn=t+.085;play('bt'+(R()*5|0),{g:1.1,o:.034,at:[K.x,.1,K.z],room:A.zone})}});await wait(.56);each('face');K.run=0;K.quiet=0;K.sp=0;pt.intensity=0;await face('j_c1',{hands:1,hold:.95})},
 // look up
 async()=>{silence(4.6);await wait(.25);const s=stage(),p=V3(cam.position.x+s.x*1.5,cam.position.y-.25,cam.position.z+s.z*1.5);aimAt(p);await wait(1.0);const t0=clk.t,c=cam.position;C.pin=PIN;resetExposure();each('face',()=>{const t=clk.t-t0;others(.6);pt.position.set(c.x,c.y+.1,c.z);pt.color.set('#ffe9cf');pt.intensity=1.15*ease(t/.7)*(t>1.05?.55:1)});await wait(1.15);play('skit0',{g:1,at:[c.x-s.x*.3,2.35,c.z-s.z*.3],room:A.zone});play('crk0',{g:.7,d:.25,at:[c.x,2.35,c.z],room:A.zone});await wait(.55);const p0=P.pitch;await over(.85,k=>{P.pitch=mix(p0,.95,ease(k))});await wait(.16);each('face');await face('j_c2',{flip:1,hands:1,col:'#fff0dc'})},
 // the light comes back. there is nobody there
 async()=>{silence(1.9);await wait(1.95);play('relay',{g:.8});env.light?.();P.lookK=undefined;P.nopick=1;const y0=P.yaw,t0=clk.t,l=look().clone();loop('L_d2',.5,{t:1.2});await wait(1.0);each('bk',()=>{const f=look(),c=cam.position;loop('L_breathK',1.15*cl((clk.t-t0-.9)/1.2),{id:'kbr2',at:[c.x-f.x*.45,c.y,c.z-f.z*.45],room:A.zone,t:.1})});await until(()=>Math.abs(wrapA(P.yaw-y0))>1.1,2.9);loop('L_breathK',0,{id:'kbr2',t:.01});each('bk');silence(.4);P.lookK=0;await wait(.22);const y1=P.yaw,dr=wrapA(y1-y0)>=0?1:-1;env.dark?.();go(over(.10,k=>{P.yaw=y1+dr*1.5*ease(k)}));await face('j_face',{hands:1});P.nopick=0}];
let bag=[];export async function jumpDark(v){await black();if(v===undefined){if(!bag.length)bag=[1,0,2,3].sort(()=>R()-.5);v=bag.pop()}S.lastV=v;await V[v]();P.nopick=0;P.lookK=undefined;bareK(0)}
// the ones that let you go again
export function back(k){C.fade=0;hud.mute=0;FP.vis=true;P.canShut=true;P.noblink=0;P.lookK=undefined;silence(0);redraw();if(k){play('gasp',{g:.7});P.shake=.35}}
// ---- put it somewhere, and leave it there. d: which way it looks. r: how it holds its head
export const lay=(x,y,z,d,r=0,nk=1,o={})=>{const F=O.face;F.bare(1,nk);F.top=o.top||0;F.visible=true;F.position.set(x,y,z);F.rotation.set(0,d,0);F.i.rotation.set(o.p||0,0,r);F.mouth(o.m||0,o.md||0,clk.t)};
// ---- this tape has been used before
import {date} from './game.js';
const cutTo=async(k=1)=>{C.jam=1;play('static',{g:.40*k,o:.034});await wait(.11)};
export async function splice(o){const h=S.human,ds=date.s,df=date.f,sa=C.sat;C.track=.8;play('static',{g:.10});await wait(.55);await cutTo();Object.assign(C,{jam:0,sat:.16,track:0,pin:PIN});resetExposure();open();mute();FP.vis=false;P.lookK=0;date.f=()=>o.date;date.s=2*3600+51*60+7;S.human=3;redraw();silence(20,['sp']);loop('L_hiss',.16,{id:'sp',t:.02});const t0=clk.t;each('face',()=>{others(.5);o.set(clk.t-t0)});await wait(o.hold||1.1);each('face');await face(o.snd,{naked:1,hold:.92,after:0,bite:0,...o.f});C.fade=0;loop('L_hiss',0,{id:'sp',t:.02});await cutTo(1.2);S.human=h;date.s=ds+2;date.f=df;C.sat=sa;C.jam=.5;silence(0);redraw();await wait(.07);C.jam=0;back(1)}
// two frames of something. you cannot have seen it
export async function bleed(){if(P.busy||P.lid>.5||O.face.visible)return;const F=O.face;F.bare(1,1);F.top=1;C.jam=.5;play('static',{g:.13,o:.034});await wait(.035);C.jam=.15;each('blf',()=>{F.visible=true;F.at(cam,.02,.01,.42,.16,-.06,.1);F.mouth(0);key(.10,-.05,-.08,.30,'#dfe8d8')});await wait(.085);each('blf');F.visible=false;pt.intensity=0;C.jam=.6;await wait(.05);C.jam=0}
