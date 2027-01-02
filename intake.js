// tape 0. a short test
import {T,V3,C,cam,scene,PI,R,cl,mix,ease,resetExposure} from './vhs.js';
import {G,mk} from './mats.js';import {O,X,pt,hemi,sA,sB,torch,lamp,Lv,Q,byName} from './world.js';import {TERM} from './places.js';
import {A,play,loop,stopLoops,silence,scare,voice,hush,prepName,sayName,nameDur,dur,wet} from './audio.js';
import {S,P,K as KEY,clk,wait,until,go,each,over,item,items,act,say,sub,hint,hud,osdText,redraw,typer,mouse,save,touch,ui,lineText,lockNow,unlock,date,opt} from './game.js';
import {FP} from './fp.js';import {board} from './world.js';import {calm,ring} from './jump.js';import {rush,bendOver,crack as cr,lampsUp as on} from './sprint.js';import {rest,arms,headAt} from './people.js';import * as RU from './run.js';import {snap} from './pics.js';
export const tm={L:[],cur:true,opts:null,sel:0,typ:null,big:null,col:'#a8f0b2',dirty:1,refl:0};
const draw=()=>{const x=TERM.x,w=640,h=480;x.fillStyle='#010402';x.fillRect(0,0,w,h);x.textBaseline='alphabetic';x.textAlign='left';x.fillStyle=tm.col;let y=96;x.font='70px VT323,monospace';for(const l of tm.L){x.fillText(l,50,y);y+=58}
 if(tm.typ!==null){x.fillText('> '+tm.typ+(Math.floor(clk.t*2.6)%2?'_':''),54,y+24)}
 if(tm.opts){y=Math.max(y+22,250);const n=tm.opts.length,c=tm.cols||1;tm.box=[];tm.opts.forEach((o,i)=>{const X=54+(i%c)*(540/c),Y=y+Math.floor(i/c)*64;const s=i===tm.sel;if(s){x.fillStyle=tm.col;x.fillRect(X-10,Y-46,540/c-12,58);x.fillStyle='#010402'}else x.fillStyle=tm.col;x.fillText((s?'':'')+o,X+4,Y);tm.box.push([X-10,Y-46,540/c-12,60])})}
 if(tm.cap){x.font='40px VT323,monospace';x.fillText(tm.cap[0],34,440);x.textAlign='right';x.fillText(tm.cap[1],606,440);x.textAlign='left'}
 if(tm.big){x.font='230px VT323,monospace';x.textAlign='center';x.fillText(tm.big,tm.side?480:320,310)}
 TERM.t.needsUpdate=true};
const clr=()=>{tm.cap=null;tm.L=[];tm.opts=null;tm.typ=null;tm.big=null;tm.dirty=1};
const wrap=t=>{const o=[];let l='';for(const q of t.split(' ')){if((l+' '+q).trim().length>19){o.push(l);l=q}else l=(l+' '+q).trim()}o.push(l);return o};
// it types what it says
async function put(ids,o={}){const t=lineText(ids);if(!o.add)clr();const W=wrap(t),rt=o.r||tm.rt||1,d=[].concat(ids).reduce((a,i)=>a+(i==='name'?.7:dur(i)),0)/rt,n=W.join('').length,cps=Math.max(18,n/Math.max(.4,d*.85));const base=tm.L.length;const p=o.mute?wait(d*.7):say(ids,{nosub:1,r:rt,...o});let c=0,acc=0,last=clk.t,sn=0;tm.L=[...tm.L,...W.map(()=>'')];each('type',()=>{acc+=(clk.t-last)*cps;last=clk.t;const k=Math.min(n,Math.floor(acc));if(k===c)return;c=k;let r=k;W.forEach((l,i)=>{tm.L[base+i]=l.slice(0,Math.max(0,r));r-=l.length});if(++sn%2===0)play('blip',{g:.05,j:.1});tm.dirty=1;if(k>=n)each('type')});await p;await until(()=>c>=n,2);await wait(o.gap??.35)}
async function choose(opts,cols=1){tm.opts=opts;tm.cols=cols;tm.sel=0;tm.dirty=1;let done=-1;const mv=d=>{tm.sel=(tm.sel+d+opts.length)%opts.length;play('key',{g:.25});tm.dirty=1};act.key=(c,k)=>{if(c==='ArrowDown'||c==='KeyS')mv(cols);else if(c==='ArrowUp'||c==='KeyW')mv(-cols);else if(c==='ArrowRight'||c==='KeyD')mv(1);else if(c==='ArrowLeft'||c==='KeyA')mv(-1);else if(c==='Enter'||c==='KeyE'||c==='Space')done=tm.sel;else if(/^[1-9]$/.test(k)&&+k<=opts.length)done=+k-1;else return false;return true};
 const at=()=>{const r=ray2();if(!r)return -1;return tm.box?.findIndex(b=>r[0]>b[0]&&r[0]<b[0]+b[2]&&r[1]>b[1]&&r[1]<b[1]+b[3])??-1};each('hov',()=>{const i=at();if(i>=0&&i!==tm.sel&&tm.mv!==mouse.x+mouse.y){tm.sel=i;tm.mv=mouse.x+mouse.y;play('key',{g:.15});tm.dirty=1}});act.click=()=>{const i=at();if(i>=0)done=i;else if(!touch.on)done=tm.sel;return true};
 await until(()=>done>=0);act.key=K0;act.click=null;each('hov');tm.sel=done;tm.dirty=1;play('click',{g:.6});press();await wait(.28);tm.opts=null;tm.dirty=1;return done}
let K0=null;
// the pointer, on the glass
const rc=new T.Raycaster();const ray2=()=>{rc.setFromCamera(new T.Vector2(mouse.x*2-1,1-mouse.y*2),cam);const h=rc.intersectObject(O.scr)[0];if(!h)return null;const u=(h.uv.x-.5)*1.06+.5,v=(h.uv.y-.5)*1.06+.5;return[u*640,(1-v)*480]};
let pr=0;const press=()=>{pr=1;play('click',{g:.5,at:[.19,.89,-.35]})};
const LK={k:1,y:0,p:-.075};
export function setIntake(){RU.place();Object.assign(LK,{k:1,y:0,p:-.075});crtAt(0);O.hall.visible=false;RU.hallDoors(0);RU.lampsOff();RU.nobody();redBulb(0);P.noLock=1;unlock();document.body.classList.add('pt');for(const k in X)X[k].visible=false;X.intake.visible=true;G.lon.value=0;lamp.intensity=0;sA.intensity=0;sB.intensity=0;torch.intensity=0;hemi.intensity=.018;hemi.color.set('#9ab');hemi.groundColor.set('#223');scene.environmentIntensity=.05;pt.color.set('#a0ffb6');pt.position.set(0,1.19,-.24);A.zone='intake';FP.mode='none';Object.assign(P,{mode:'seat',x:0,y:0,z:-.09,h:1.185,H:1.185,yaw:0,pitch:-.075,lim:[-.62,.62,-.72,.30],fov:54,scale:1,free:null,kneel:0,roll:0,busy:0,canShut:false,noblink:0,lookK:.55,prompt:''});cam.fov=54;cam.near=.02;C.fog=.01;C.key=.14;C.exMax=3.4;C.noise=.8;
 let li=.1;each('room',dt=>{const b=tm.L.join('').length/60+(tm.opts?.length||0)*.12+(tm.big?.3:0);li=mix(li,.045+.05*Math.min(1,b),.1);const k=(.94+.06*Math.sin(clk.t*53)*(R()<.9?1:-4))*(tm.off?0:1);O.scr.material.uniforms.k.value=k;O.scr.material.uniforms.r.value=mix(O.scr.material.uniforms.r.value,tm.refl,.06);pt.intensity=li*k;if(tm.typ!==null&&Math.floor(clk.t*2.6)!==tm.bl){tm.bl=Math.floor(clk.t*2.6);tm.dirty=1}if(tm.dirty){tm.dirty=0;draw()}
  pr=Math.max(0,pr-dt*4.5);const e=Math.sin(Math.min(1,pr)*PI)*.007;O.btn.position.y=.893-e;const t=clk.t,h=O.ih;h[0].pose([.19,.905-e*.8+Math.sin(t*1.3)*.0008,-.30],[-1,.02+e*6,-.06],[.16,-.02,1]);h[1].pose([-.19,.905+Math.sin(t*1.1)*.0008,-.30],[1,.02,-.06],[-.16,-.02,1]);if(!touch.on&&P.lookK!==0){const e=Math.min(1,dt*3);P.yaw+=(LK.y-(mouse.x-.5)*.30*LK.k-P.yaw)*e;P.pitch+=(LK.p-(mouse.y-.5)*.20*LK.k-P.pitch)*e}})}
export async function intake(){S.tape=0;Object.assign(S,{name:'',hits:[0,0,0],doors:0,secs:0,caught:0,stamp:null,human:100,mid:0});Object.assign(date,{y:1994,m:2,d:11,s:60*9,f:null});setIntake();clr();tm.off=true;tm.side=0;tm.refl=0;K0=null;act.key=null;hud.human=false;hud.stampOn=false;redraw();C.fade=1;C.fadeC=[0,0,0];wet(.25);resetExposure();await wait(.2);C.fade=0;loop('L_hiss',.10);loop('L_hum',.05,{id:'ih'});await wait(1.2);play('degauss',{g:.55});tm.off=false;loop('L_crt',.09);C.jam=.5;await wait(.18);C.jam=0;await wait(1.3);
 tm.rt=1;const U=O.scr.material.uniforms;
 // they have pictures
 let fz=54;each('fz',()=>{P.fov=cam.fov=mix(cam.fov,fz,.09)});
 const pic=async(k,cap,t,o={})=>{clr();fz=41;P.noblink=1;P.blink=0;U.rx.value=snap(k);tm.cap=cap;tm.dirty=1;tm.refl=1;U.r.value=1;play('shot',{g:.55,at:[0,1.1,-.6],room:'*',ref:1.1});loop('L_crt',.04,{t:.02});await wait(t);if(!o.keep){P.noblink=0;fz=54;tm.refl=0;U.r.value=0;clr();play('relay',{g:.3});loop('L_crt',.09,{t:.05})}};
 // ---- no hello
 const hear=async(f,mx)=>{let p=0;act.click=()=>{p=p||clk.t;press();return true};act.key=(c)=>{if(['Space','Enter','KeyE'].includes(c)){p=p||clk.t;press();return true}return false};const t0=clk.t;f();await until(()=>p,mx);act.click=null;act.key=null;return p?p-t0:0};
 tm.typ='';await wait(2.0);tm.typ=null;await put('t01',{gap:1.3});await put('s40',{gap:1.0});P.canShut=false;await put('s42',{gap:0});hint(touch.on?'TAP':'CLICK, OR PRESS SPACE',6);let r=await hear(()=>{},8);while(!r){await put('s43',{gap:0});r=await hear(()=>{},9)}await wait(.6);
 // ---- somebody you know
 await put('t02',{gap:.3});clr();
 const pan=x=>{const c=A.ctx,q=c?.createStereoPanner?.();if(!q)return A.vo;q.pan.value=x;q.connect(A.vo);return q};await wait(.8);loop('L_line',.16,{t:.3});
 const V=async(k,x,t)=>{const q=hear(()=>{voice(k,{bus:pan(x),g:1.0});sub(lineText(k),dur(k)+.3)},dur(k)+t);return q};await V('p21',-.85,.9);await wait(.7);await V('p22',.85,.9);await wait(1.0);
 r=await V('p01',0,1.5);if(!r)await wait(.2);sub('');await wait(.5);loop('L_line',0,{t:.1});await put(r?'t03':'t04',{gap:.8});clr();
 // ---- who
 await put('s48',{gap:0});let nm='';const ok=await new Promise(async res=>{const inp=document.getElementById('nm');const set=()=>{tm.typ=nm;tm.dirty=1};set();const add=k=>{if(nm.length<12){nm+=k.toUpperCase();play('key',{g:.5,j:.12});set()}};let fin=0;const end=()=>{if(!nm.trim()||fin)return;fin=1;res(1)};typer(k=>{if(k==='Enter')end();else if(k==='Backspace'){nm=nm.slice(0,-1);play('key',{g:.35});set()}else if(/^[a-z' -]$/i.test(k))add(k);else return false});act.click=()=>{if(touch.on){inp.style.display='block';inp.focus()}return true};if(inp){inp.value='';inp.oninput=()=>{nm=inp.value.replace(/[^a-z' -]/ig,'').slice(0,12).toUpperCase();play('key',{g:.4});set()};inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();end()}e.stopPropagation()};if(touch.on){inp.style.display='block';hint('TAP HERE AND TYPE',6);try{inp.focus()}catch{}}}W0=()=>end();});
 typer(null);act.click=null;{const i=document.getElementById('nm');if(i){i.blur();i.style.display='none'}}S.name=nm.trim().slice(0,12);play('click',{g:.5});tm.typ=null;const pn=prepName(S.name);await Promise.race([pn,new Promise(r=>setTimeout(r,2500))]);await wait(.3);await put(['name'],{gap:.6});await put('t07',{gap:.9});loop('L_d1',.06,{t:6});
 // ---- who you came for. and who will come for you
 await put('t08',{gap:.1});await choose(['MY SISTER','MY DAD','BOTH OF THEM']);await wait(.5);await put('t09',{gap:.9});
 await put('t10',{gap:.1});let i=await choose(['NOBODY','MY MOM','I WILL NOT SAY']);S.alone=i===0;S.mom=i;await wait(.9);await put('t11',{gap:1.4});
 // ---- they need to know what it looks like
 tm.rt=.96;await put('t12',{gap:.1});i=await choose(['BLUE','GREEN','PINK','YELLOW'],2);S.color=['blue','green','pink','yellow'][i];await wait(.4);await put('t14',{gap:.1});i=await choose(['MY BEAR','MY RABBIT','MY DOLL']);S.toy=['bear','rabbit','doll'][i];await wait(.4);await put('t13',{gap:.9});go(wait(.9).then(()=>sub('That is your room.',2.4)));await pic(0,['MAR 11 1994','12:10 AM'],3.1);await wait(.3);
 // ---- where did he stand
 loop('L_d1',.14,{t:4});await put('t15',{gap:.8});/* one picture every so often, all night */await pic(1,['MAR 10 1994','1:26 AM'],1.25,{keep:1});await pic(2,['MAR 10 1994','2:03 AM'],1.15,{keep:1});await pic(3,['MAR 10 1994','2:04 AM'],1.25,{keep:1});await pic(4,['MAR 10 1994','2:31 AM'],1.15,{keep:1});await pic(5,['MAR 10 1994','3:48 AM'],1.30,{keep:1});silence(.9);await pic(6,['MAR 10 1994','3:49 AM'],1.05,{keep:1});await pic(7,['MAR 10 1994','3:49 AM'],.34,{keep:1});C.jam=.8;play('static',{g:.6,o:.034});await wait(.12);C.jam=0;silence(0);clr();P.noblink=0;fz=54;tm.refl=0;U.r.value=0;await wait(1.3);await put('t16',{gap:.1});i=await choose(['IN THE DOORWAY','END OF THE BED','BEHIND THE CURTAIN']);S.fear=['door','bed','curtain'][i];await wait(.7);await pic(8,['JUN 02 1988','2:47 AM'],3.2);await wait(.3);await put('t17',{gap:.9});
 // ---- parts
 tm.rt=.92;await put('s64',{gap:.05});clr();tm.L=['CHOOSE ONE','TO KEEP.'];tm.dirty=1;i=await choose(['MY HANDS','MY EYES','MY VOICE']);S.keep=['hands','eyes','voice'][i];await wait(.8);await put('t18',{gap:1.4});
 C.jam=1;play('static',{g:.35,o:.034});await wait(.20);C.jam=0;play('vin',{g:.4});hud.stampOn=true;redraw();loop('L_d2',.10,{t:5});await wait(1.0);
 // ---- shut them
 await put('s66',{gap:0});hint(touch.on?'HOLD EYES':'HOLD SPACE',9);P.canShut=true;await until(()=>P.eyes&&P.lid>.9,14);loop('L_crt',.02,{t:.5});loop('L_hiss',.03,{t:.5});clr();await wait(1.0);
  await company(hear);
 // ---- and then it is somewhere else
 act.click=null;act.key=null;each('room');each('hov');each('type');P.yaw=P.pitch=0;P.noLock=0;document.body.classList.remove('pt');lockNow(1)}
// ================= the computer goes over there. there is a door behind it. there was always a door behind it =================
const crtAt=k=>{const e=ease(k);O.crt.position.set(-.51*e,0,-.78-.07*e);O.crt.rotation.y=.60*e;O.crt.rotation.z=.006*Math.sin(k*40)*(k>0&&k<1?1:0)};
const redBulb=k=>{O.redB.material.color.setRGB(.10+2.6*k,.012+.10*k,.008+.05*k);lamp.color.set('#ff3018');lamp.position.set(0,2.24,-2.16);lamp.intensity=.55*k};
const D_=[0,1.2,-2.4];
export async function company(hear){each('fz');const g=RU.RN.girl,st=RU.st,U=O.scr.material.uniforms;
 // a bell. bolts. and it gets colder
 play('buzz',{g:.75,at:[0,2.3,-2.3],room:'*',ref:1.6});await wait(1.15);play('bolts',{g:1.1,at:D_,room:'*',ref:1.6});await wait(.85);O.hall.visible=true;RU.girlStand();g.g.visible=false;play('hdoor',{g:1.25,at:D_,room:'*',ref:1.8});go(over(1.5,k=>RU.hallDoors(ease(k))));loop('L_hall',.32,{t:1.4});wet(.9);redBulb(1);await wait(1.9);
 // somebody moves the computer
 play('crtd',{g:1.1,at:[-.2,.95,-.8],room:'*',ref:1.1});await over(1.15,k=>{crtAt(k);pt.position.set(-.42*k,1.19,-.24-.26*k)});await wait(.9);
 // bare feet. they stop right next to you
 for(const[x,z]of[[.50,-2.9],[.58,-2.2],[.62,-1.5],[.56,-.85],[.46,-.35],[.38,-.02]]){play('ft'+(R()*3|0),{g:.62,at:[x,.05,z],room:'*',ref:1.2});await wait(.50+.10*R())}
 const b2=play('L_breathK',{g:1,j:0,at:[.14,1.24,.06],room:'*',ref:.35,r:1.25});await wait(2.1);b2?.stop(.15);await wait(.7);
 // that is not the machine
 voice('e10',{at:[.15,1.22,.03],room:'*',ref:.34,g:1.9});sub("It's okay, Bug. You can open them now.",3.2);await wait(2.9);sub('');await wait(.25);
 // she goes back where she was. she does not go the way that people go
 go((async()=>{for(let i=0;i<15;i++){const z=-.4-i*1.02;play('ft'+(R()*3|0),{g:.95,at:[.30*(1-i/15),.05,z],room:'*',ref:1.9,r:1.1});await wait(.125-.003*i)}})());await wait(2.0);
 if(P.eyes){await put('s25',{gap:.2});await until(()=>!P.eyes,7)}else clr();S.fool=1;if(P.eyes)P.canShut=false;await wait(.9);P.canShut=false;P.noblink=1;
 // ---- one light, a long way off. and somebody under it
 g.g.visible=true;RU.girlStand();LK.p=-.022;const far=5;play('lmp0',{g:1.2,at:[0,2.4,RU.LZ(far)],room:'*',ref:4.5});RU.lampOn(far,.9);await wait(.07);RU.lampOn(far,.05);await wait(.13);RU.lampOn(far,1.5);await wait(.05);RU.lampOn(far,.3);await wait(.10);RU.lampOn(far,1.5);
 let zm=50;each('zm',dt=>{P.fov=cam.fov=mix(cam.fov,zm,1-Math.exp(-dt*1.6));LK.k=mix(LK.k,cl(zm/54)*.7,.05)});await wait(1.7);zm=44;sub('Amy?',2.2);await wait(1.9);
 await say('t20');await wait(1.0);await say('s70');await wait(.5);
 // you say them. she can hear you
 const num=async(k,n,mx=8)=>{clr();tm.side=1;tm.big=n;tm.dirty=1;go(say(k,{r:.9}));if(n==='10')hint(touch.on?'TAP':'CLICK, OR PRESS SPACE',5);let p=await hear(()=>{},mx);if(!p&&n!=='6'){go(say('t21'));p=await hear(()=>{},5)}hint('');return p};
 await num('s27','10');zm=38;await wait(.22);await on(4);await wait(1.15);
 // nine
 await num('s28','9');zm=33;await wait(.20);await on(3);await wait(.35);cr(0);st.w.nz=.55;st.w.nx=.12;await wait(.42);cr(1);st.w.nz=1.22;await wait(1.25);
 // eight
 await num('s29','8');zm=29;await wait(.20);await on(2);await wait(.30);cr(2);st.w.nz=.75;st.w.ny=1.05;await wait(.34);cr(3);st.w.ny=2.1;st.w.nz=.35;await wait(.55);cr(4);st.w.ny=3.10;st.w.nz=.10;st.w.nx=-.05;await wait(1.45);
 // seven
 await num('n7','7');zm=22;LK.p=-.036;await wait(.20);await on(1,0);await wait(.25);
 const w=st.w;await bendOver();LK.p=-.045;await wait(.25);
 // and then there is no noise at all
 silence(60);w.tr=.10;zm=16;let br=0;each('pb',()=>{g.pf.set(.55*Math.sin((clk.t-br)*2.6),0)});await wait(1.5);
 // six. that is you
 await num('n6','6',4.6);each('pb');each('zm');w.tr=0;clr();await rush();await after()}
async function after(){calm();redBulb(0);crtAt(0);clr();
 // ---- keep counting
 hud.mute=1;redraw();ring(.06,4.2);await wait(1.5);loop('L_breathP',.55,{t:.5,rate:1.05});await wait(1.7);loop('L_breathP',.16,{t:1.2,rate:.8});wet(.9);hud.mute=0;redraw();await say('t19',{g:1.1});await wait(1.1);await say('t22',{g:1.1});await wait(.9);loop('L_breathP',0,{t:1.6,rate:.55});await say('n6',{nosub:1,r:.66,g:1.3});await wait(1.0);
 stopLoops(.9);wet(.25);P.roll=0;P.shake=0;FP.vis=true;C.jam=0;C.blur=0;C.dim=0;C.warp=0;P.noblink=0;P.lookK=undefined;P.lim=null;P.canShut=true;C.key=.20;C.exMax=9;C.noise=1;C.pin=0;cam.near=.03;lamp.color.set('#ffe2b4')}
const hyp_=Math.hypot;
let W0=null;
