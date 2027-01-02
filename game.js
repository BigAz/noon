// you: what you can do, where you are, and what the machine remembers about it
import {T,V3,C,cam,scene,stamp,osd,OS,PI,R,cl,mix,hyp,ease,cv} from './vhs.js';
import {A,voice,sayName,numKeys,dur,nameDur,hush,play} from './audio.js';
import SUB from './sub.js';
export const S={tape:0,name:'',color:'blue',toy:'bear',alone:false,fear:'door',keep:'hands',human:100,hits:[0,0,0],doors:0,eye:0,stamp:null,caught:0,secs:0,seen0:false,done:0};
export const opt={vol:.8,flash:true,cues:false,sens:1};
export const P={x:0,y:0,z:0,yaw:0,pitch:0,h:1.6,H:1.6,mode:'none',lid:0,eyes:0,blink:0,nb:6,torch:0,bat:1,bob:0,mv:0,kneel:0,sway:0,lim:null,fov:64,roll:0,scale:1,lock:0,on:{},spd:1,tx:0,ty:0,shake:0,kx:0,ky:0};
const KEY='specimen6';export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}},loadSave=()=>{try{const s=JSON.parse(localStorage.getItem(KEY)||'null');return s&&s.tape>0?s:null}catch{return null}},clearSave=()=>{try{localStorage.removeItem(KEY)}catch{}};
export const saveOpt=()=>{try{localStorage.setItem(KEY+'o',JSON.stringify(opt))}catch{}};try{Object.assign(opt,JSON.parse(localStorage.getItem(KEY+'o')||'{}'))}catch{}
// ---- time. nothing here uses the clock on the wall
export const clk={t:0,run:0};let jobs=[];const DEAD={dead:1};
export const wait=t=>new Promise((r,j)=>jobs.push({t:clk.t+t,r,j}));
export const until=(f,mx=1e9)=>new Promise((r,j)=>jobs.push({f,t:clk.t+mx,r,j,u:1}));
export const newRun=()=>{const o=jobs;jobs=[];clk.run++;items.clear();hooks.clear();act.use=null;P.pc=0;P.noOff=0;P.dimT=0;for(const q of o)q.j(DEAD)};
export const go=f=>{const p=(typeof f==='function'?f():f);p?.catch?.(e=>{if(e!==DEAD){console.error(e);window.__err=(window.__err||[]).concat(String(e?.stack||e))}});return p};
// things that happen every frame while the tape runs
export const hooks=new Map();export const each=(n,f)=>{f?hooks.set(n,f):hooks.delete(n)};
export const over=(t,f)=>{const a=clk.t;return until(()=>{const k=cl((clk.t-a)/t);f(k);return k>=1})};
// ---- things you can use
export const items=new Map();export const item=(id,o)=>{o?items.set(id,{d:1.75,r:.16,...o}):items.delete(id)};let cur=null;export const pickd=()=>cur;
const fw=V3(),tv=V3();
export const look=()=>cam.getWorldDirection(fw);
function pick(){if((P.eyes&&P.lid>.5)||P.nopick||P.busy){cur=null;return}look();let b=null,bs=9;for(const[id,o]of items){if(o.when&&!o.when()||typeof o.l==='function'&&!o.l())continue;const p=typeof o.p==='function'?o.p():o.p;tv.set(p[0]-cam.position.x,p[1]-cam.position.y,p[2]-cam.position.z);const d=tv.length();if(d>o.d*(P.scale||1))continue;const a=Math.acos(cl(tv.dot(fw)/d,-1,1)),m=Math.atan((typeof o.r==='function'?o.r():o.r)*(P.scale||1)/Math.max(d,.01))+.035;if(a<m){const s=a/m+d*.12-(o.pri||0);if(s<bs){bs=s;b={id,o,d}}}}cur=b}
export function use(){if(act.use?.())return true;if(P.busy||(P.eyes&&P.lid>.4))return false;if(cur){const o=cur.o;o.on&&go(async()=>o.on());return true}return false}
// what a click does when there is nothing to pick up
export const act={hit:null,held:false,key:null,use:null};
// ---- input
export const K={};let last=0;const typing={f:null};export const typer=f=>{typing.f=f};
export const ui={paused:false,playing:false,onPause:null,ownExit:0,lock:false,nolock:false};
const isT=matchMedia?.('(pointer:coarse)').matches&&!matchMedia?.('(pointer:fine)').matches;export const touch={on:!!isT,x:0,y:0};
let hard=0;/* soft: nobody clicked just now, so it is fine if the browser says no */
export const lockNow=(soft)=>{if(touch.on||ui.nolock||P.noLock||document.pointerLockElement===cv)return;hard=soft?0:1;const no=()=>{if(hard)ui.nolock=true};try{if(!cv.requestPointerLock){ui.nolock=true;return}const p=cv.requestPointerLock();p?.catch?.(no)}catch{no()}};
export const unlock=()=>{if(document.pointerLockElement){ui.ownExit=performance.now();document.exitPointerLock()}};
document.addEventListener('pointerlockchange',()=>{ui.lock=document.pointerLockElement===cv;if(!ui.lock&&ui.playing&&!ui.paused&&performance.now()-ui.ownExit>600)ui.onPause?.()});
document.addEventListener('pointerlockerror',()=>{if(hard)ui.nolock=true});
const mapk={KeyW:'w',ArrowUp:'w',KeyS:'s',ArrowDown:'s',KeyA:'a',ArrowLeft:'a',KeyD:'d',ArrowRight:'d',Space:'eyes',ShiftLeft:'run',ShiftRight:'run'};
addEventListener('keydown',e=>{if(!ui.playing||ui.paused){if(e.code==='Escape'&&ui.paused)ui.onPause?.(1);return}
 if(typing.f){if(e.ctrlKey||e.metaKey)return;if(typing.f(e.key,e.code)!==false)e.preventDefault();if(e.code!=='Escape')return}
 if(e.code==='Escape'){ui.onPause?.();return}const k=mapk[e.code];if(k){K[k]=1;e.preventDefault()}if(e.repeat)return;if(act.key?.(e.code,e.key))return;if(e.code==='KeyE'||e.code==='Enter')use();if(e.code==='KeyF')P.tog?.()});
addEventListener('keyup',e=>{const k=mapk[e.code];if(k)K[k]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0;act.held=false});
let ex=0,ey=0;export const mouse={x:.5,y:.5};
addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();mouse.x=cl((e.clientX-r.left)/r.width);mouse.y=cl((e.clientY-r.top)/r.height);if(!ui.playing||ui.paused||touch.on)return;if(P.noLock||!ui.lock&&!ui.nolock)return;let dx=e.movementX||0,dy=e.movementY||0;if(Math.abs(dx)>260||Math.abs(dy)>260)return;turn(-dx*.0021,-dy*.0019);if(ui.nolock){ex=mouse.x<.10?1:mouse.x>.90?-1:0;ey=mouse.y<.08?.6:mouse.y>.92?-.6:0}});
export const turn=(a,b)=>{const s=opt.sens*(P.lid>.6?.35:1)*(P.lookK??1);P.yaw+=a*s;P.pitch+=b*s};
cv.addEventListener('mousedown',e=>{if(!ui.playing||ui.paused||touch.on)return;if(!ui.lock&&!ui.nolock&&!P.noLock){lockNow();if(P.mode==='walk'||P.mode==='bed')return}if(e.button===0){act.held=true;click()}if(e.button===2)use()});addEventListener('mouseup',()=>{act.held=false});cv.addEventListener('contextmenu',e=>e.preventDefault());
export const click=()=>{if(act.click?.())return;if(P.eyes&&P.lid>.4)return;if(cur&&!(cur.o.noclick)){use();return}act.hit?.()};
// fingers
const th={};const tb=document.getElementById('tb');
if(tb){cv.addEventListener('touchstart',e=>{touch.on=true;if(ui.playing)tb.style.display='block';if(!ui.playing||ui.paused)return;e.preventDefault();for(const t of e.changedTouches){const r=cv.getBoundingClientRect();mouse.x=cl((t.clientX-r.left)/r.width);mouse.y=cl((t.clientY-r.top)/r.height);const l=t.clientX<innerWidth*.42&&P.mode==='walk';const q=th[t.identifier]={l,x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:performance.now()};if(!l)q.h=setTimeout(()=>{if(th[t.identifier]===q&&hyp(q.x-q.sx,q.y-q.sy)<14&&ui.playing&&!ui.paused){q.held=1;act.held=true;click()}},190)}},{passive:false});
 cv.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){const q=th[t.identifier];if(!q)continue;if(q.l){touch.x=cl((t.clientX-q.sx)/60,-1,1);touch.y=cl((t.clientY-q.sy)/60,-1,1)}else{turn(-(t.clientX-q.x)*.0052,-(t.clientY-q.y)*.0046)}q.x=t.clientX;q.y=t.clientY}},{passive:false});
 const end=e=>{for(const t of e.changedTouches){const q=th[t.identifier];if(!q)continue;clearTimeout(q.h);if(q.held)act.held=false;if(q.l){touch.x=touch.y=0}else if(!q.held&&performance.now()-q.t<230&&hyp(t.clientX-q.sx,t.clientY-q.sy)<14&&ui.playing&&!ui.paused)click();delete th[t.identifier]}};cv.addEventListener('touchend',end);cv.addEventListener('touchcancel',end);
 const bind=(id,d,u)=>{const b=document.getElementById(id);if(!b)return;b.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();d()},{passive:false});b.addEventListener('touchend',e=>{e.preventDefault();u?.()},{passive:false})};bind('tE',()=>use());bind('tS',()=>{K.eyes=1},()=>{K.eyes=0});bind('tF',()=>P.tog?.());bind('tP',()=>ui.onPause?.())}
// ---- what is written on the picture
const hud={sub:'',st:0,pr:'',cue:'',ct:0,osd:'',stampOn:true,dirty:1,card:null,play:'',hint:'',hl:0};export {hud};
let said=-99;export const sub=(t,d=3)=>{hud.sub=t||'';hud.st=d;hud.dirty=1;if(t)said=Math.max(said,clk.t+Math.min(d,3.2))};export const cue=(t,d=2.2)=>{if(opt.cues){hud.cue='['+t+']';hud.ct=d;hud.dirty=1}};
export const hint=(t,d=6)=>{hud.hint=t||'';hud.hl=d;hud.dirty=1};
export const osdText=(t,d)=>{hud.play=t;hud.pt=d||1e9;hud.dirty=1};
// what to do. never why. at: where it is, if it is somewhere
Object.assign(hud,{goal:'',gt:99,gAt:null,arr:0,gg:null,ears:0});
export const goal=(t,at=null)=>{t=t||'';hud.gAt=at;if(t===hud.goal)return;hud.goal=t;hud.gt=0;hud.seen=0;hud.dirty=1;if(t)play('goal',{g:.22,j:0})};
// how far through you are, and how far everybody else got
export const gauge=(g)=>{hud.gg=g;hud.dirty=1};
function drawGoal(x){const g=hud.gg;if(hud.goal){const y=hud.play?100:60,s=hud.goal.slice(0,Math.floor(hud.gt*52)),hot=hud.gt<3.4;x.textAlign='left';x.font='32px VT323,monospace';const tr=(o,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(43+o,y-18+o);x.lineTo(43+o,y-2+o);x.lineTo(55+o,y-10+o);x.fill()};tr(2,'#000');tr(0,hot?'#ffe9a0':'#cfd2be');x.fillStyle='#000';x.fillText(s,65,y+2);x.fillText(s,62,y+1);x.fillStyle=hot?'#fff2c4':'#d9dcca';x.fillText(s,63,y)}
 if(g&&g.on){const X=50,a=142,b=372,Y=p=>a+(b-a)*cl(p);x.font='21px VT323,monospace';x.textAlign='left';const w=(s,X,Y,c)=>{x.fillStyle='#000';x.fillText(s,X+2,Y+1);x.fillStyle=c;x.fillText(s,X,Y)};w(g.t||'DEPTH',43,a-10,'#c9ccb8');x.fillStyle='rgba(0,0,0,.6)';x.fillRect(X-2,a-1,6,b-a+2);x.fillStyle='rgba(226,229,212,.42)';x.fillRect(X,a,2,b-a);x.fillStyle='#f2f3e4';x.fillRect(X-1,a,4,Y(g.p)-a);
  g.l.forEach((t,i)=>{const p=i<g.m.length?g.m[i]:1,y=Math.round(Y(p)),on=g.p>=p-.004,hot=g.hot===i&&hud.gh>0;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(X-5,y-2,12,5);x.fillStyle=on?'#f2f3e4':'rgba(226,229,212,.55)';x.fillRect(X-4,y-1,10,2);w(t,X+12,y+6,hot?'#ffe08a':on?'#f2f3e4':'rgba(206,209,190,.72)')});const y=Y(g.p);x.fillStyle='#000';x.beginPath();x.moveTo(X-15,y-9);x.lineTo(X-15,y+9);x.lineTo(X-1,y);x.fill();x.fillStyle='#ffe08a';x.beginPath();x.moveTo(X-13,y-6);x.lineTo(X-13,y+6);x.lineTo(X-3,y);x.fill()}
 if(hud.arr){const s=hud.arr>0?1:-1,c=s>0?602:38;for(const[o,k]of[[2,'#000'],[0,'#ffe08a']]){x.fillStyle=k;x.beginPath();x.moveTo(c+o,240+o);x.lineTo(c-s*20+o,225+o);x.lineTo(c-s*20+o,255+o);x.fill()}}
 if(OS.micA>0){x.font='23px VT323,monospace';x.textAlign='right';x.fillStyle='#000';x.fillText('NOISE',465,92);x.fillStyle='#e2e5d2';x.fillText('NOISE',463,91);if(hud.ears>0){x.fillStyle='#000';x.fillText('HE HEARD',541,120);x.fillStyle='#ff9a7c';x.fillText('HE HEARD',539,119);for(let i=0;i<3;i++){x.fillStyle='#000';x.fillRect(547+i*17,104,14,16);x.fillStyle=i<hud.ears?'#ff6a48':'rgba(255,154,124,.25)';x.fillRect(548+i*17,105,11,13)}}}}
const wrap=(x,t,w)=>{const o=[];let l='';for(const q of t.split(' ')){const n=l?l+' '+q:q;if(x.measureText(n).width>w&&l){o.push(l);l=q}else l=n}if(l)o.push(l);return o};
function drawOsd(){const{x,c,t}=osd;x.clearRect(0,0,640,480);x.textBaseline='alphabetic';
 if(hud.card){x.textAlign='center';for(const[s,y,z,co]of hud.card){x.font=(z||46)+'px VT323,monospace';x.fillStyle='#000';x.fillText(s,322,y+2);x.fillStyle=co||'#e6e6dc';x.fillText(s,320,y)}}
 if(!hud.mute&&!hud.card)drawGoal(x);x.textAlign='left';if(hud.play){x.font='44px VT323,monospace';x.fillStyle='#000';x.fillText(hud.play,44,62);x.fillStyle='#e8ece0';x.fillText(hud.play,41,59)}
 const bx=(s,y,z,co='#f0f0ea')=>{x.font=z+'px VT323,monospace';x.textAlign='center';const L=wrap(x,s,520);L.forEach((l,i)=>{const w=x.measureText(l).width,yy=y-(L.length-1-i)*(z*.98);x.fillStyle='rgba(0,0,0,.80)';x.fillRect(320-w/2-9,yy-z*.74,w+18,z*.98);x.fillStyle=co;x.fillText(l,320,yy)})};
 if(hud.sub&&!hud.mute)bx(hud.sub,399,33);if(hud.cue&&!hud.mute)bx(hud.cue,hud.sub?327:399,27,'#c8ccb8');
 if(hud.pr&&!hud.mute){x.font='29px VT323,monospace';x.textAlign='center';const py=hud.prl?386:289;if(!(hud.prl&&hud.sub)){x.fillStyle='#000';x.fillText(hud.pr,321,py+2);x.fillStyle='#f2f2e6';x.fillText(hud.pr,320,py)}}
 /* how to do things goes at the top, where nothing else is */if(hud.hint&&!hud.mute){x.font='27px VT323,monospace';x.textAlign='center';const L=wrap(x,hud.hint,430),y0=158;L.forEach((l,i)=>{const w=x.measureText(l).width;x.fillStyle='rgba(0,0,0,.80)';x.fillRect(320-w/2-8,y0+i*26-20,w+16,26);x.fillStyle='#ffe9a0';x.fillText(l,320,y0+i*26)})}
 if(hud.dot&&!hud.mute){x.fillStyle=hud.pr?'rgba(255,255,255,.9)':'rgba(235,235,225,.42)';x.fillRect(318,238,4,4)}t.needsUpdate=true}
export const date={y:1994,m:2,d:11,s:3*3600+12*60+7,rate:1,f:null};const MO='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');let ls='';
function drawStamp(){const h=Math.floor(date.s/3600)%24,mi=Math.floor(date.s/60)%60,se=Math.floor(date.s)%60,p=n=>String(n).padStart(2,'0');const a=date.f?date.f():`${MO[date.m]} ${p(date.d)} ${date.y}`,b=`${((h+11)%12)+1}:${p(mi)}:${p(se)} ${h<12?'AM':'PM'}`,hm=hud.human?`HUMAN ${Math.max(0,Math.round(S.human))}%`:'';const k=hud.stampOn?a+b+hm+(hud.human&&hud.hf>0?Math.floor(hud.hf*6):'')+(P.torch?'T'+Math.ceil(P.bat*8)+(OS.micA>0?'m':''):''):'-';if(k===ls)return;ls=k;const x=stamp.x;x.clearRect(0,0,640,480);if(hud.stampOn){x.font='36px VT323,monospace';x.textBaseline='alphabetic';const w=(s,X,Y,al,co='rgba(244,244,232,.95)')=>{x.textAlign=al;x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(s,X,Y);x.fillStyle=co;x.fillText(s,X,Y)};w(a,44,440,'left');w(b,596,440,'right');if(hm&&!(hud.hf>0&&Math.floor(hud.hf*6)%2))w(hm,596,64,'right',S.human<=40?'rgba(255,190,170,.97)':undefined);if(P.torch){const n=Math.ceil(P.bat*4);x.strokeStyle='rgba(240,240,230,.9)';x.lineWidth=3;const B=OS.micA>0?132:80;x.strokeRect(540,B,46,18);x.fillStyle='rgba(240,240,230,.9)';x.fillRect(587,B+5,5,8);for(let i=0;i<n;i++)x.fillRect(544+i*10.5,B+4,8,10)}}stamp.t.needsUpdate=true}
// ---- talking
const words=i=>i==='name'?(S.name||'YOU'):typeof i==='number'?String(Math.round(i)):SUB[i]?.[1]||'';
export const lineText=ids=>[].concat(ids).map((i,k,a)=>{let t=words(i);if(i==='name'&&k===a.length-1)t+='.';if(typeof i==='number'&&k===a.length-1)t+='.';return t}).join(' ').replace(/\s+/g,' ');
let talk=0;export const talking=()=>talk>0;/* nobody has said anything for a while */export const lull=s=>talk<1&&clk.t-said>s;export const claim=s=>{said=Math.max(said,clk.t+s)};
export async function say(ids,o={}){const L=[].concat(ids);if(!o.nosub)sub(lineText(L),30);talk++;try{for(const i of L){if(i==='name'){const r=o.r||1;sayName(o);await wait(nameDur(r)+.06)}else for(const k of typeof i==='number'?numKeys(i):[i]){voice(k,o);await wait(dur(k)/(o.r||1)*(typeof i==='number'?.90:.97)+.02)}}}finally{talk--;said=clk.t}if(!o.nosub){const t=hud.sub;hud.st=o.hold??.7}}
// ---- moving about
export const place=(x,z,yaw,o={})=>{Object.assign(P,{x,z,yaw,pitch:0,vx:0,vz:0,...o})};
function unstick(){for(let r=.02;r<1.6;r+=.03)for(let a=0;a<16;a++){const x=P.x+Math.cos(a*PI/8)*r*P.scale,z=P.z+Math.sin(a*PI/8)*r*P.scale;if(P.free(x,z)){P.x=x;P.z=z;return}}}
let ph=0,lf=0;
function move(dt){let f=(K.w?1:0)-(K.s?1:0)-touch.y,s=(K.d?1:0)-(K.a?1:0)+touch.x;const l=hyp(f,s);if(l>1){f/=l;s/=l}if(P.busy||P.nomove)f=s=0;const sp=(K.run?2.15:1.55)*(P.spd||1)*P.scale*(P.lid>.5?.35:1);const sn=Math.sin(P.yaw),cs=Math.cos(P.yaw),vx=(-sn*f+cs*s)*sp,vz=(-cs*f-sn*s)*sp;const k=1-Math.exp(-dt*(P.ice||10));P.vx=mix(P.vx||0,vx,k);P.vz=mix(P.vz||0,vz,k);
 if(P.busy){/* somebody else is moving you */}else if(P.free){if(!P.free(P.x,P.z))unstick();const n=Math.max(1,Math.ceil(hyp(P.vx,P.vz)*dt/(.05*P.scale)));for(let i=0;i<n;i++){const nx=P.x+P.vx*dt/n,nz=P.z+P.vz*dt/n;if(P.free(nx,P.z))P.x=nx;else P.vx*=.4;if(P.free(P.x,nz))P.z=nz;else P.vz*=.4}}else{P.x+=P.vx*dt;P.z+=P.vz*dt}
 const v=hyp(P.vx,P.vz)/P.scale;P.mv=v;ph+=v*dt*(P.stride||4.4);if(Math.floor(ph/PI)!==lf){lf=Math.floor(ph/PI);if(v>.3)P.step?.(lf)}P.bob=mix(P.bob,cl(v/1.5),1-Math.exp(-dt*8))}
export const phase=()=>ph;
// ---- one tick of you
export function tickGame(dt){clk.t+=dt;date.s+=dt*date.rate;S.secs+=ui.playing?dt:0;
 for(const[n,f]of[...hooks])f(dt,clk.t);const J=jobs;jobs=[];const L=[];for(const j of J){let ok=clk.t>=j.t,v;if(!ok&&j.f){try{v=j.f();ok=!!v}catch(e){j.j(e);continue}}if(ok)L.push([j,v]);else jobs.push(j)}for(const[j,v]of L)j.r(v);
 if(P.mode==='walk'&&!P.busy&&!P.hold)P.h=mix(P.h,mix(P.H,P.kH||.86,ease(P.kneel)),1-Math.exp(-dt*6.5));
 if(P.mode==='walk')move(dt);else{P.mv=0;P.bob=mix(P.bob,0,1-Math.exp(-dt*6))}
 if(ui.nolock&&(ex||ey)&&ui.playing){turn(ex*dt*1.5,ey*dt*.8)}
 // eyes. they need it even when you do not want to
 P.nb-=dt;{/* nobody blinks while it is happening */const sc=A.now-A.sc;if(sc<3){P.nb=Math.max(P.nb,2);if(sc<.4)P.blink=0}}if(P.nb<0&&!P.noblink&&!P.busy){P.nb=5+R()*8;P.blink=.17;P.onBlink?.()}P.blink=Math.max(0,P.blink-dt);const shut=(K.eyes&&P.canShut!==false)||P.force;P.eyes=shut?1:0;const w=shut?1:P.blink>0?.97:0;P.lid=mix(P.lid,w,1-Math.exp(-dt*(w?(P.blink>0&&!shut?30:13):11)));if(shut&&P.lid>.985)P.lid=1;if(!w&&P.lid<.012)P.lid=0;C.lid=P.lid;
 if(P.lim){const[y0,y1,p0,p1]=P.lim;P.yaw=cl(P.yaw,y0,y1);P.pitch=cl(P.pitch,p0,p1)}else P.pitch=cl(P.pitch,-1.45,1.4);
 if(P.mode!=='rail'){const b=P.bob*P.scale,y=P.y+P.h+Math.sin(ph*2)*.016*b;cam.position.set(P.x+Math.cos(P.yaw)*Math.sin(ph)*.014*b,y+Math.sin(clk.t*1.3)*.0022*P.scale,P.z-Math.sin(P.yaw)*Math.sin(ph)*.014*b);P.shake=Math.max(0,P.shake-dt*1.6);const k=P.shake*P.shake;cam.rotation.set(P.pitch+P.ky+Math.sin(clk.t*.7)*.002+(R()-.5)*k*.10,P.yaw+P.kx+(R()-.5)*k*.10,P.roll+Math.sin(ph)*.004*b+(R()-.5)*k*.06)}P.kx*=Math.exp(-dt*9);P.ky*=Math.exp(-dt*9);
 cam.fov=mix(cam.fov,P.fov,1-Math.exp(-dt*6));cam.updateMatrixWorld();pick();
 // words
 hud.st-=dt;if(hud.sub&&hud.st<0){hud.sub='';hud.dirty=1}hud.ct-=dt;if(hud.cue&&hud.ct<0){hud.cue='';hud.dirty=1}hud.hl-=dt;if(hud.hint&&hud.hl<0){hud.hint='';hud.dirty=1}if(hud.pt!==undefined){hud.pt-=dt;if(hud.play&&hud.pt<0){hud.play='';hud.dirty=1}}if(hud.hf>0)hud.hf-=dt;
 // the goal writes itself out. if you have your back to it, it says which way
 if(hud.goal){const g0=hud.gt;hud.gt+=dt;if(g0*52<hud.goal.length+1||g0<3.4&&hud.gt>=3.4)hud.dirty=1}if(hud.gh>0){hud.gh-=dt;if(hud.gh<=0)hud.dirty=1}
 {let a=0;const q=hud.gAt;if(q&&hud.goal&&!hud.mute&&!P.busy&&P.mode==='walk'&&P.lid<.6){const d=((Math.atan2(-(q[0]-P.x),-(q[2]-P.z))-P.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;if(Math.abs(d)<.50)hud.seen=clk.t;if(Math.abs(d)>.72&&hud.gt>.7&&(hud.gt<9||clk.t-(hud.seen||0)>7)&&clk.t*2.4%1<.68)a=d>0?-1:1}if(a!==hud.arr){hud.arr=a;hud.dirty=1}}
 if(OS.micA>0!==!!hud.mc){hud.mc=OS.micA>0;hud.dirty=1}
 const lk=ui.playing&&!ui.lock&&!ui.nolock&&!touch.on&&!P.noLock&&(P.mode==='walk'||P.mode==='bed');let ol='';const o=lk?null:cur?.o,pr=lk?'CLICK TO LOOK AROUND':(o&&(ol=typeof o.l==='function'?o.l():o.l))?((touch.on?'':'E  ')+ol):(P.prompt||'');if(pr!==hud.pr){hud.pr=pr;hud.prl=!ol&&!P.pc;hud.dirty=1}const dt2=P.mode==='walk'||P.mode==='bed';if(dt2!==hud.dot){hud.dot=dt2;hud.dirty=1}if(hud.dirty){hud.dirty=0;drawOsd()}drawStamp()}
export const lis=()=>{look();return{x:cam.position.x,y:cam.position.y,z:cam.position.z,fx:fw.x,fy:fw.y,fz:fw.z}};
export const human=(d)=>{S.human=cl(S.human+d,0,100);hud.hf=2.4};
export const redraw=()=>{hud.dirty=1;ls=''};
