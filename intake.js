// tape 0. a short test
import {T,V3,C,cam,scene,PI,R,cl,mix,ease,resetExposure} from './vhs.js';
import {G,mk} from './mats.js';import {O,X,pt,hemi,sA,sB,torch,lamp,Lv,Q,byName} from './world.js';import {TERM} from './places.js';
import {A,play,loop,stopLoops,silence,scare,voice,hush,prepName,sayName,nameDur,dur,wet} from './audio.js';
import {S,P,K as KEY,clk,wait,until,go,each,over,item,items,act,say,sub,hint,hud,osdText,redraw,typer,mouse,save,touch,ui,lineText,lockNow,unlock} from './game.js';
import {FP} from './fp.js';import {board} from './world.js';import {face} from './jump.js';
export const tm={L:[],cur:true,opts:null,sel:0,typ:null,big:null,col:'#a8f0b2',dirty:1,refl:0};
const draw=()=>{const x=TERM.x,w=640,h=480;x.fillStyle='#010402';x.fillRect(0,0,w,h);x.textBaseline='alphabetic';x.textAlign='left';x.fillStyle=tm.col;let y=96;x.font='70px VT323,monospace';for(const l of tm.L){x.fillText(l,50,y);y+=58}
 if(tm.typ!==null){x.fillText('> '+tm.typ+(Math.floor(clk.t*2.6)%2?'_':''),54,y+24)}
 if(tm.opts){y=Math.max(y+22,250);const n=tm.opts.length,c=tm.cols||1;tm.box=[];tm.opts.forEach((o,i)=>{const X=54+(i%c)*(540/c),Y=y+Math.floor(i/c)*64;const s=i===tm.sel;if(s){x.fillStyle=tm.col;x.fillRect(X-10,Y-46,540/c-12,58);x.fillStyle='#010402'}else x.fillStyle=tm.col;x.fillText((s?'':'')+o,X+4,Y);tm.box.push([X-10,Y-46,540/c-12,60])})}
 if(tm.big){x.font='230px VT323,monospace';x.textAlign='center';x.fillText(tm.big,320,310)}
 TERM.t.needsUpdate=true};
const clr=()=>{tm.L=[];tm.opts=null;tm.typ=null;tm.big=null;tm.dirty=1};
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
export function setIntake(){P.noLock=1;unlock();document.body.classList.add('pt');for(const k in X)X[k].visible=false;X.intake.visible=true;G.lon.value=0;lamp.intensity=0;sA.intensity=0;sB.intensity=0;torch.intensity=0;hemi.intensity=.018;hemi.color.set('#9ab');hemi.groundColor.set('#223');scene.environmentIntensity=.05;pt.color.set('#a0ffb6');pt.position.set(0,1.19,-.24);A.zone='intake';FP.mode='none';O.mask.visible=false;for(const h of O.bh)h.g.visible=false;Object.assign(P,{mode:'seat',x:0,y:0,z:-.09,h:1.185,H:1.185,yaw:0,pitch:-.075,lim:[-.62,.62,-.72,.30],fov:54,scale:1,free:null,kneel:0,roll:0,busy:0,canShut:false,noblink:0,lookK:.55,prompt:''});cam.fov=54;cam.near=.02;C.fog=.01;C.key=.14;C.exMax=3.4;C.noise=.8;
 let li=.1;each('room',dt=>{const b=tm.L.join('').length/60+(tm.opts?.length||0)*.12+(tm.big?.3:0);li=mix(li,.045+.05*Math.min(1,b),.1);const k=(.94+.06*Math.sin(clk.t*53)*(R()<.9?1:-4))*(tm.off?0:1);O.scr.material.uniforms.k.value=k;O.scr.material.uniforms.r.value=mix(O.scr.material.uniforms.r.value,tm.refl,.06);pt.intensity=li*k;if(tm.typ!==null&&Math.floor(clk.t*2.6)!==tm.bl){tm.bl=Math.floor(clk.t*2.6);tm.dirty=1}if(tm.dirty){tm.dirty=0;draw()}
  pr=Math.max(0,pr-dt*4.5);const e=Math.sin(Math.min(1,pr)*PI)*.007;O.btn.position.y=.893-e;const t=clk.t,h=O.ih;h[0].pose([.19,.905-e*.8+Math.sin(t*1.3)*.0008,-.30],[-1,.02+e*6,-.06],[.16,-.02,1]);h[1].pose([-.19,.905+Math.sin(t*1.1)*.0008,-.30],[1,.02,-.06],[-.16,-.02,1]);if(!touch.on&&P.lookK!==0){const e=Math.min(1,dt*3);P.yaw+=(-(mouse.x-.5)*.30-P.yaw)*e;P.pitch+=(-.075-(mouse.y-.5)*.20-P.pitch)*e}})}
export async function intake(){S.tape=0;Object.assign(S,{name:'',hits:[0,0,0],doors:0,secs:0,caught:0,stamp:null,human:100,mid:0});setIntake();clr();tm.off=true;tm.refl=0;K0=null;act.key=null;hud.human=false;hud.stampOn=false;redraw();C.fade=1;C.fadeC=[0,0,0];wet(.25);resetExposure();await wait(.2);C.fade=0;loop('L_hiss',.10);loop('L_hum',.05,{id:'ih'});await wait(1.2);play('degauss',{g:.55});tm.off=false;loop('L_crt',.09);C.jam=.5;await wait(.18);C.jam=0;await wait(1.3);
 tm.rt=1;const U=O.scr.material.uniforms;
 // the glass goes dark, and you can see the room behind you
 const dark=async(i,t)=>{clr();tm.dirty=1;if(i>=0){U.rx.value=O.rx[i];tm.refl=1.5;U.r.value=1.5}loop('L_crt',.02,{t:.02});await wait(t);tm.refl=0;U.r.value=0;loop('L_crt',.09,{t:.05})};
 // ---- no hello
 const hear=async(f,mx)=>{let p=0;act.click=()=>{p=p||clk.t;press();return true};act.key=(c)=>{if(['Space','Enter','KeyE'].includes(c)){p=p||clk.t;press();return true}return false};const t0=clk.t;f();await until(()=>p,mx);act.click=null;act.key=null;return p?p-t0:0};
 tm.typ='';await wait(2.2);tm.typ=null;await put('s40',{gap:1.1});await put('s41',{gap:1.3});P.canShut=false;await put('s42',{gap:0});hint(touch.on?'TAP':'CLICK, OR PRESS SPACE',6);let r=await hear(()=>{},8);while(!r){await put('s43',{gap:0});r=await hear(()=>{},9)}await wait(.7);
 // ---- listen
 await put('s44',{gap:.2});clr();
 const tone=(pan,g,f=1000)=>{const c=A.ctx;if(!c)return;const o=c.createOscillator(),n=c.createGain(),p=c.createStereoPanner();o.frequency.value=f;p.pan.value=pan;n.gain.value=0;o.connect(n);n.connect(p);p.connect(A.vo);const t=c.currentTime;n.gain.linearRampToValueAtTime(g,t+.03);n.gain.setValueAtTime(g,t+.85);n.gain.linearRampToValueAtTime(0,t+.95);o.start();o.stop(t+1)};
 await wait(1.1);await hear(()=>tone(-.95,.20),3.0);await wait(1.5);await hear(()=>tone(.95,.14,1400),3.0);await wait(1.9);await hear(()=>tone(-.2,.035,2400),3.2);
 // that was three. this is not one of them
 loop('L_crt',.02,{t:1.0});loop('L_hiss',.03,{t:1.0});await wait(2.6);let br=null;r=await hear(()=>{br=play('L_breathK',{g:.95,j:0,at:[-.16,1.20,.10],room:'*',ref:.35,o:.4})},5.4);br?.stop(.03);silence(1.2);await wait(1.25);loop('L_crt',.09);loop('L_hiss',.10);
 if(r){await put('s45',{gap:.05});await choose(['A TONE','A VOICE','BREATHING']);await wait(.6);await put('s46',{gap:1.2})}else await put('s47',{gap:1.2});
 // ---- who
 await put('s48',{gap:0});let nm='';const ok=await new Promise(async res=>{const inp=document.getElementById('nm');const set=()=>{tm.typ=nm;tm.dirty=1};set();const add=k=>{if(nm.length<12){nm+=k.toUpperCase();play('key',{g:.5,j:.12});set()}};let fin=0;const end=()=>{if(!nm.trim()||fin)return;fin=1;res(1)};typer(k=>{if(k==='Enter')end();else if(k==='Backspace'){nm=nm.slice(0,-1);play('key',{g:.35});set()}else if(/^[a-z' -]$/i.test(k))add(k);else return false});act.click=()=>{if(touch.on){inp.style.display='block';inp.focus()}return true};if(inp){inp.value='';inp.oninput=()=>{nm=inp.value.replace(/[^a-z' -]/ig,'').slice(0,12).toUpperCase();play('key',{g:.4});set()};inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();end()}e.stopPropagation()};if(touch.on){inp.style.display='block';hint('TAP HERE AND TYPE',6);try{inp.focus()}catch{}}}W0=()=>end();});
 typer(null);act.click=null;{const i=document.getElementById('nm');if(i){i.blur();i.style.display='none'}}S.name=nm.trim().slice(0,12);play('click',{g:.5});tm.typ=null;const pn=prepName(S.name);await Promise.race([pn,new Promise(r=>setTimeout(r,2500))]);await wait(.3);await put(['name'],{gap:1.3});
 // somebody else says it too
 clr();loop('L_crt',.02,{t:.3});loop('L_hiss',.02,{t:.3});await wait(1.5);sayName({at:[.17,1.20,.07],room:'*',ref:.35,r:.80,g:.95,lp:3000});await wait(nameDur(.8)+1.5);loop('L_crt',.09);loop('L_hiss',.10);loop('L_d1',.06,{t:6});
 // ---- who will come looking
 await put('s49',{gap:.1});let i=await choose(['NOBODY','MY FAMILY','I CANNOT SAY']);S.alone=i===0;await wait(.6);if(i===0)await put('s52',{gap:1.5});else{await put('s50',{gap:.1});await choose(['A DAY','A WEEK','THEY WILL NOT']);await wait(.9);await put('s51',{gap:1.4})}
 // ---- this one is not about the game
 tm.rt=.96;await put('s53',{gap:1.5});await put('s54',{gap:.1});i=await choose(['YES','NO','THERE IS NO DOOR']);await wait(.9);
 if(i===0){await put('s55',{gap:0});clr();loop('L_crt',.0,{t:.1});loop('L_hiss',.0,{t:.1});await wait(2.4);play('creak',{g:.34,r:.92,at:[1.5,1.1,1.7],room:'*',lp:2600});await wait(2.3);play('bf0',{g:.22,r:.8,at:[1.3,.1,1.5],room:'*'});await wait(1.5);loop('L_crt',.09);loop('L_hiss',.10)}else{await put(i===1?'s56':'s57',{gap:2.0})}
 // ---- where did it stand
 await put('s58',{gap:1.1});await put('s59',{gap:.1});i=await choose(['IN THE DOORWAY','END OF THE BED','BEHIND THE CURTAIN']);S.fear=['door','bed','curtain'][i];await wait(1.0);await put('s60',{gap:.7});loop('L_d1',.14,{t:4});await dark(0,.85);await wait(.25);
 await put('s61',{gap:.1});i=await choose(['BLUE','GREEN','PINK','YELLOW'],2);S.color=['blue','green','pink','yellow'][i];await wait(.5);
 await put('s62',{gap:.1});i=await choose(['MY BEAR','MY RABBIT','MY DOLL']);S.toy=['bear','rabbit','doll'][i];await wait(.7);await put('s63',{gap:.6});/* it was in the glass a minute ago */await dark(-1,.9);
 // ---- parts
 tm.rt=.92;await put('s64',{gap:.05});clr();tm.L=['CHOOSE ONE','TO KEEP.'];tm.dirty=1;i=await choose(['MY HANDS','MY EYES','MY VOICE']);S.keep=['hands','eyes','voice'][i];await wait(.9);await put('s65',{gap:1.2});
 C.jam=1;play('static',{g:.35,o:.034});await wait(.20);C.jam=0;play('vin',{g:.4});hud.stampOn=true;redraw();loop('L_d2',.10,{t:5});await wait(1.2);
 // ---- shut them
 await put('s66',{gap:0});hint(touch.on?'HOLD EYES':'HOLD SPACE',9);P.canShut=true;await until(()=>P.eyes&&P.lid>.9,14);loop('L_crt',.02,{t:.5});loop('L_hiss',.03,{t:.5});clr();await wait(1.0);
 let st=0;const bs=async(z0,z1,n)=>{for(let k=0;k<n;k++){play('bt'+(R()*5|0),{g:.85,at:[.25,.1,mix(z0,z1,k/(n-1))],room:'*',ref:1.2});await wait(.78)}};go(bs(4.2,.70,6).then(()=>{st=1}));let op=0;
 // nobody looks in the middle of it. if you do, the glass shows you how close it is
 while(!st){await wait(.05);if(!P.eyes&&!op){op=1;U.rx.value=O.rx[1];tm.refl=1.3}}tm.refl=0;
 const b2=play('L_breathK',{g:1,j:0,at:[.14,1.24,.06],room:'*',ref:.35});await wait(1.3);play('fabric',{g:.5,at:[.1,1.1,.1],room:'*',ref:.4});await wait(1.0);b2?.stop(.2);await wait(.8);
 // that is not the machine
 const ey=P.eyes;voice('e10',{at:[.15,1.22,.03],room:'*',ref:.34,g:1.9});sub('You can open them now.',2.4);await wait(1.9);const fool=await until(()=>!P.eyes,2.6);sub('');
 if(!P.eyes){U.rx.value=O.rx[2];tm.refl=1.5;U.r.value=1.5;play('veil',{g:.4,at:[.1,1.2,.15],room:'*',ref:.4});await wait(1.0);tm.refl=0;U.r.value=0;loop('L_crt',.09);loop('L_hiss',.10);await put('s67',{gap:1.5})}
 else{loop('L_crt',.09);loop('L_hiss',.10);sub('That was not us.',2);await put('s68',{gap:.5});sub('Keep them closed.',2.4);await put('s69',{gap:.2});play('veil',{g:.4,at:[.1,1.2,.15],room:'*',ref:.4});await wait(1.5);play('bt2',{g:.5,at:[.3,.1,1.0],room:'*',ref:1.2});await wait(1.6);sub('You can open them now.',3);await put('s25',{gap:.2});await until(()=>!P.eyes,8);sub('');await wait(.8)}
 P.canShut=false;
 // ---- count
 tm.rt=.88;await put('s70',{gap:.7});loop('L_d1',.25,{t:2});loop('L_d2',.25,{t:5});
 for(const[k,n,i,t]of[['s27','10',0,.50],['s28','9',1,.60],['s29','8',2,.75]]){clr();tm.big=n;tm.dirty=1;go(say(k,{nosub:1,r:.9}));await wait(1.05);await dark(i,t)}
 clr();tm.big='7';tm.dirty=1;silence(4);P.noblink=1;await wait(.55);clr();tm.dirty=1;U.rx.value=O.rx[3];tm.refl=1.6;U.r.value=1.6;await wait(1.25);
 // not seven. it has you by the head, and it wants you to look up
 P.lookK=0;P.lim=null;{const p0=P.pitch;go(over(.13,k=>{P.pitch=mix(p0,1.10,ease(k))}))}
 await face('j_mask',{flip:1,hands:1,hold:1.25,bite:1,col:'#d4ffe0',rim:'#8fffb0',after:.9});
 // somebody puts something over your mouth
 silence(0);stopLoops(.05);loop('L_breathP',.75,{t:.05});loop('L_hiss',.16,{t:.3});await wait(2.2);loop('L_breathP',.35,{t:1.2});await wait(1.6);C.fade=1;loop('L_breathP',0,{t:.6});stopLoops(.6);await wait(.9);tm.refl=0;U.r.value=0;U.rx.value=O.rx[2];hud.mute=0;redraw();FP.vis=true;C.blur=0;C.dim=0;C.warp=0;P.noblink=0;P.lookK=undefined;P.canShut=true;C.key=.20;C.exMax=9;C.noise=1;C.pin=0;act.click=null;act.key=null;each('room');each('hov');each('type');P.yaw=P.pitch=0;P.noLock=0;document.body.classList.remove('pt');lockNow(1)}
let W0=null;
