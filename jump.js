// when it gets to you
import {T,V3,C,cam,scene,PI,R,cl,mix,hyp,ease,resetExposure} from './vhs.js';
import {G} from './mats.js';
import {O,X,lamp,pt,hemi,sA,sB,torch} from './world.js';
import {headAt,nod,front,rest,arms} from './people.js';
import {A,play,loop,silence,scare,hush,ac} from './audio.js';
import {S,P,clk,wait,until,go,each,over,act,hud,redraw,opt,look,sub,say,human} from './game.js';
import {FP,Hand} from './fp.js';
import {K,put,pose,beam,tickKeeper,bareK} from './keeper.js';import {farOff,lunge} from './sprint.js';
// the room you are in tells us how to put its lights out, how to put them back, and where the door is
export const env={dark:null,light:null,burst:null,way:[3.2,.3],from:[3.2,-1.1],sp:{via:'spk'},line:'a05',look:null};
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
const drop=()=>{for(const h of[...(HN||[]),...(BH||[])])h.g.visible=false};
// his are bare. he has the same sleeves as you
let BH=null;export const bareHands=()=>{if(BH)return BH;BH=[new Hand(1,0,{tint:'#969c8c',cl:.30,worn:1}),new Hand(-1,0,{tint:'#969c8c',cl:.30,worn:1})];for(const h of BH){h.set('hook');h.g.visible=false;scene.add(h.g);h.g.traverse(m=>front(m))}return BH};
export const paws=(t,k=1)=>{for(const h of bareHands()){const s=h.s,st=Math.floor(t*7),b=(st+(s>0?1:0))%2;h.g.visible=k>0;const a=loc(-s*(.142+.012*h1(st+s)),-.150+(b?-.012:.030),-.375+(b?.070:0)-.25*(1-k));const X=V3(s,.16,.05).applyQuaternion(cam.quaternion),Z=V3(-s*.26,-.06,-1).applyQuaternion(cam.quaternion);h.pose([a.x,a.y,a.z],[X.x,X.y,X.z],[Z.x,Z.y,Z.z])}};
const wear=()=>{for(const h of hands())h.set('hook')};
const still=()=>{open();mute();P.busy=1;P.lookK=0;P.lim=null;act.held=false;FP.vis=false;FP.sw=0};
// what it is all for
export async function needle(sp=env.sp,line=env.line){drop();wear();P.shake=0;pt.intensity=0;hud.mute=0;redraw();await wait(.55);if(line)await say(line,sp);await wait(.25);play('dose',{g:1});play('gasp',{g:.55,r:.8,d:.75});human(-20);await wait(1.9)}
// ---- when he knows. what he does about it depends on what you did
export const nowDark=()=>{K.on=false;K.breath=0;K.path=[];beam.want=0;beam.on=0;P.torch=0;C.track=0;env.dark?.()};
const headTo=(k)=>{const h=headAt(K.o);h.y-=.02;aimAt(h,k)};
export async function take(why){sub('');
 if(why==='rush'){still();return needle()}if(why==='in'){still();nowDark();await lunge(1);return needle()}
 const d=hyp(K.x-cam.position.x,K.z-cam.position.z);
 if(why==='eyes'&&K.in&&d<1.75)await looked();else if(why==='chart'&&P.mode==='bed')await wrong();else await run();
 await needle()}
// you opened them, and he was there
async function looked(){await until(()=>!P.busy,.8);still();K.breath=0;K.path=[];silence(2.2);K.lk=7;K.leanY=0;const t0=clk.t;each('hd',()=>headTo(cl((clk.t-t0)/.4)*.35));await wait(.75);/* he is as surprised as you are. no he is not */K.tilt=.55;K.lk=3;if(env.look){hud.mute=0;redraw();await env.look();sub('')}else await wait(.95);each('hd');K.lk=0;K.tilt=0;/* he only wanted to see if you would */nowDark();await lunge()}
// he went to see what you had done to the wall first
async function wrong(){still();K.path=[];if(!K.in){beam.want=0;play('bolts',{g:1.3,at:[env.way[0],1.1,env.way[1]],room:A.zone});await wait(1.0);env.open?.();K.in=true;await wait(.6)}const g=env.hole;K.speed=.9;const p0=P.yaw;each('hd',()=>headTo(.10));await until(()=>0,.05);K.path=g.map(q=>[...q]);await until(()=>!K.path.length,7);K.yawW=env.holeYaw;silence(3.4);await wait(1.5);/* he does not say anything. he looks round at you, and shakes his head */K.yawW=Math.atan2(cam.position.x-K.x,cam.position.z-K.z);await wait(.9);const t0=clk.t;K.lk=9;each('no',()=>{K.nyW=.42*Math.sin((clk.t-t0)*4.4)});await wait(1.55);each('no');K.nyW=0;K.lk=0;await run(1)}
// the light goes. if he was in here, you hear him leave. it is a long corridor
async function run(seen){await until(()=>!P.busy,.5);still();beam.want=0;K.breath=0;K.path=[];if(K.in&&!seen){each('hd',()=>headTo(.2));silence(.9);await wait(.55);each('hd')}const was=K.in,at=[K.x,K.z];nowDark();silence(1.4);await wait(was?.35:.15);if(was){for(let i=0;i<4;i++){play('bt'+(R()*5|0),{g:1.1-.2*i,at:[mix(at[0],env.way[0],(i+1)/4),.1,mix(at[1],env.way[1],(i+1)/4)],room:'*',ref:1.4});await wait(.17)}await wait(.25)}await farOff(S.caught)}
// ---- put everything back the way it was
export function calm(){const F=O.face;F.visible=false;F.top=1;F.bare(1);rest(F.o);arms(F.o,.74);drop();C.warp=0;C.jam=0;C.pin=0;C.inv=0;pt.intensity=0;cam.fov=P.fov=64;P.shake=0;if(A.zone==='tun'||A.zone==='intake')lamp.intensity=0;resetExposure()}
// the ones that let you go again
export function back(k){C.fade=0;hud.mute=0;FP.vis=true;P.canShut=true;P.noblink=0;P.lookK=undefined;silence(0);redraw();if(k){play('gasp',{g:.7});P.shake=.35}}
// ---- put five somewhere, and leave him there. d: which way he looks. r: how he holds his head
export const lay=(x,y,z,d,r=0,nk=1,o={})=>{const F=O.face;F.bare(1,nk);F.top=o.top||0;F.visible=true;F.position.set(x,y,z);F.rotation.set(0,d,0);F.i.rotation.set(o.p||0,0,r);F.mouth(o.m||0,o.md||0,clk.t)};
// one eye, exactly where you are looking. d: how far
export const eyeAt=(d,r=0,ya=0,m=0)=>{const F=O.face;F.bare(1,1);F.top=1;F.visible=true;F.at(cam,0,0,d,r,0,ya);F.mouth(m,0,clk.t);F.updateMatrixWorld(true);const e=F.o.maw.eyes[0].getWorldPosition(V3()),w=loc(0,0,-d);F.position.add(w.sub(e));F.updateMatrixWorld(true)};
// a hole the size of a coin, with your eye against it
export const peep=k=>{if(!O.peepM){const g=new T.Group(),N=40,rr=i=>{const a=i/N*2*PI;return .0315*(1+.10*Math.sin(a*3+1)+.07*Math.sin(a*7+2)+.05*Math.sin(a*13))},s=new T.Shape();s.moveTo(-.3,-.3);s.lineTo(.3,-.3);s.lineTo(.3,.3);s.lineTo(-.3,.3);s.closePath();const h=new T.Path();for(let i=0;i<=N;i++){const a=i/N*2*PI,q=rr(i%N);h[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.holes.push(h);const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:'#000',depthTest:false,depthWrite:false}));m.renderOrder=90;
  const p=[],c=[];for(let i=0;i<N;i++){const a=i/N*2*PI,b=(i+1)/N*2*PI,q=rr(i),w=rr((i+1)%N);const v=(an,r,l)=>{p.push(Math.cos(an)*r,Math.sin(an)*r,.0005);c.push(.030*l,.022*l,.014*l)};v(a,q*.86,0);v(a,q*1.02,1);v(b,w*1.02,1);v(a,q*.86,0);v(b,w*1.02,1);v(b,w*.86,0)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(p,3));ge.setAttribute('color',new T.Float32BufferAttribute(c,3));const ri=new T.Mesh(ge,new T.MeshBasicMaterial({vertexColors:true,side:2,depthTest:false,depthWrite:false}));ri.renderOrder=91;g.add(m,ri);g.position.z=-.10;for(const q of[m,ri])q.frustumCulled=false;cam.add(g);O.peepM=g}O.peepM.visible=!!k};
