// tape 1. the room
import {T,V3,C,cam,scene,vol,gob,PI,R,cl,mix,hyp,ease,sst,rewindStart,rewindStop,resetExposure} from './vhs.js';
import {mk,lampShadow,G,patch,caster} from './mats.js';
import {O,X,Q,Lv,lamp,pt,hemi,sA,sB,torch,aim,shadows,cellLight,setCell,cellWall,byName,me,bx,board,basic} from './world.js';
import {beetle,unveil,person,arms,bend,nod,jaw,headAt} from './people.js';
import {A,play,loop,stopLoops,silence,scare,voice,sayName,place as putSpk,sdur,dur,wow,hush} from './audio.js';
import {S,P,K as KEY,clk,wait,until,go,each,over,item,items,act,say,sub,cue,hint,hud,osdText,save,human,place,redraw,newRun,date,talking,look,unlock,pickd} from './game.js';
import {FP,swing,Hand} from './fp.js';
import {K,walkTo,put,pose,beam,faceTo,onFace} from './keeper.js';
export const W={fan:1,fanW:1,lamp:1,lampW:1,corr:0,corrW:0,door:0,doorW:0,slot:0,slotW:0,quiet:false,chart:0,chartW:0,bed:false,visit:0,rest:0,heard:0,noise:0,hitT:0,prog:0,busy:false,late:0};
const pick1=a=>a[R()*a.length|0];
// ---- solid things
const solids=[[.0,1.26,1.02,3.5],[3.74,.50,4.2,1.06]];export const freeCell=(x,z)=>{const r=.20;if(x<r+.05||x>4.2-r-.05||z<r+.03||z>3.5-r-.03)return false;for(const b of solids)if(x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)return false;if(hyp(x-3.86,z-3.16)<.36)return false;if(W.door>.1&&W.doorSolid&&hyp(x-3.1,z-.4)<.5)return false;return true};
// ---- paper, strips of light, scratches
export function dressCell(){if(O.chart)return;const g=X.cell;
 const b=board(512,640,(x,w,h)=>{x.fillStyle='#cfc6ab';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${90+R()*40},${70+R()*30},30,${R()*.05})`;const r=R()*40;x.beginPath();x.arc(R()*w,R()*h,r,0,7);x.fill()}x.strokeStyle='rgba(90,70,40,.25)';x.lineWidth=2;for(const y of[.25,.5,.75]){x.beginPath();x.moveTo(0,h*y);x.lineTo(w,h*y+R()*4);x.stroke()}x.fillStyle='#14120e';x.textAlign='center';x.textBaseline='middle';const L=[['E',150,90],['F P',104,206],['T O Z',76,302],['L P E D',56,384],['P E C F D',42,452],['DIG HERE',30,508]];for(const[t,s,y]of L){x.font=`700 ${s}px Rockwell,"Courier New",Georgia,serif`;x.fillText(t,w/2,y)}x.fillStyle='#8a1a10';x.fillRect(w*.2,478,w*.6,4);x.fillStyle='#3a6a3a';x.fillRect(w*.14,418,w*.72,3);x.font='16px "Courier New",monospace';x.fillStyle='#4a4232';x.fillText('FORM 6   DO NOT REMOVE',w/2,600)});O.chartB=b;
 const pg=new T.PlaneGeometry(.78,.94,10,18);pg.translate(0,-.47,0);const cm=new T.MeshStandardMaterial({map:b.t,roughness:.95,side:2});O.ckU={k:{value:0}};patch(cm,{key:'chart',un:O.ckU,vp:'uniform float k;',vb:'{float L=.94,s=-position.y;/* rolls itself up */float e=mix(L,.06,k);if(s>e){float r=.035+.02*k;float a=(s-e)/r;transformed.y=-(e+sin(a)*r*(1.-.0*a));transformed.z+=r-cos(a)*r+a*.0015;}transformed.z+=.006*sin(position.x*9.)*(1.-k)+.012*s*(1.-k);}'});const ch=O.chart=me(pg,cm,[2.35,1.10,3.478],{cs:false});ch.rotation.y=PI;g.add(ch);
 // the gap under the door
 O.gapU={k:{value:.5},a:{value:9},b:{value:9},w:{value:0}};const gm=new T.ShaderMaterial({uniforms:O.gapU,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float k,a,b,w;void main(){float z=u.y;float sp=.03+z*.22;float x=(u.x-.5)*1.25;float s=smoothstep(.085+sp*.4,.085-sp*.25,abs(x-a*(1.+z*.5)))+smoothstep(.085+sp*.4,.085-sp*.25,abs(x-b*(1.+z*.5)));float e=smoothstep(.44+sp*.7,.44-sp*.2,abs(x));gl_FragColor=vec4(vec3(1.,.86,.62)*k*exp(-z*5.2)*e*(1.-min(s,1.)*.93),1.);}'});const gp=new T.PlaneGeometry(1.25,.95);gp.rotateX(-PI/2);gp.rotateY(PI);gp.translate(3.2,.004,.475);O.gap=new T.Mesh(gp,gm);O.gap.renderOrder=2;g.add(O.gap);
 O.slit=me(bx(2.77,.0,-.15,3.63,.034,-.145),new T.MeshBasicMaterial({color:'#000'}),null,{cs:false});g.add(O.slit);O.feet=[0,1].map(i=>{const m=me(bx(-.055,0,-.01,.055,.034,.01),new T.MeshBasicMaterial({color:'#000'}),[3.1+i*.2,0,-.138],{cs:false});m.visible=false;g.add(m);return m});
 // someone kept count
 const tb=board(512,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.lineCap='round';let k=0;for(let r=0;r<7;r++)for(let i=0;i<8;i++){if(r===6&&i>3)break;const sc=1-r*.115,X=30+i*56*sc,Y=20+r*70-r*r*2.4;x.strokeStyle=`rgba(40,34,26,${.75-.06*r})`;x.lineWidth=4.5*sc;for(let j=0;j<4;j++){x.beginPath();x.moveTo(X+j*9*sc,Y+R()*5);x.lineTo(X+j*9*sc+R()*5-2,Y+46*sc+R()*5);x.stroke()}x.beginPath();x.moveTo(X-6*sc,Y+38*sc);x.lineTo(X+36*sc,Y+8*sc);x.stroke()}});
 const dec=(bd,w,h,p,ry,o=1,rx=0)=>{const q=me(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:bd.t,transparent:true,roughness:1,depthWrite:false,opacity:o}),p,{cs:false});q.rotation.set(rx,ry,0,'YXZ');patch(q.material);q.renderOrder=1;g.add(q);return q};O.dec=dec;
 dec(tb,.95,.95,[.006,.98,.72],PI/2,.85);
 const ub=board(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);const sc=(t,X,Y,s,a)=>{x.font=`${s}px VT323,monospace`;for(let i=0;i<5;i++){x.fillStyle=`rgba(226,214,190,${.34})`;x.fillText(t,X+R()*3-1.5,Y+R()*3-1.5)}};sc('FAN STOPS',26,66,74);sc('GO TO BED',26,134,74);sc('EYES SHUT',26,202,74);sc('DONT DI',330,238,44)});O.under=dec(ub,.62,.31,[.006,.20,2.30],PI/2,.95);
 // what was here when you woke up
 O.bolt0=new T.Group();const bo=byName(Q.toys,'bolt').clone();bo.traverse(m=>{if(m.isMesh)m.material=mk(m.material.name)});bo.scale.setScalar(1.22);O.bolt0.add(bo);O.bolt0.position.set(.42,.020,2.12);O.bolt0.rotation.y=1.1;g.add(O.bolt0);
 O.bug=beetle(.034);g.add(O.bug);
 // a hand, a long way in
 const hg=new T.Group();const H=new Hand(1);H.set('hook');H.g.traverse(m=>{if(m.isMesh){m.material=mk('skin',null,{color:'#62564a',roughness:.60});m.layers.enable(2)}});H.pose([0,0,0],[.30,.94,-.05],[.10,-.12,1]);H.g.children.forEach(m=>{if(m.isMesh&&!Object.values(H.sh).includes(m))m.visible=false});hg.add(H.g);const tr=byName(Q.toys,'torch').clone();tr.traverse(m=>{if(m.isMesh)m.material=mk(m.material.name)});const tw=new T.Group();tw.add(tr);tw.position.set(.005,-.035,-.055);tw.rotation.set(-1.25,.25,0);hg.add(tw);hg.visible=false;O.deadHand=hg;O.deadTorch=tw;O.dhH=H;g.add(hg);
 cellWall();
 // bits
 const dg=new T.TetrahedronGeometry(1,0),n=70;O.chips=new T.InstancedMesh(dg,mk('conc',null,{color:'#8a8478'}),n);O.chips.frustumCulled=false;O.chips.castShadow=false;O.chipD=Array.from({length:n},()=>({p:V3(0,-9,0),v:V3(),r:V3(),w:V3(),s:0}));O.chipN=0;X.cell.parent.add(O.chips);
 const pn=260;O.pile=new T.InstancedMesh(dg,mk('conc',null,{color:'#7e786c'}),pn);O.pile.frustumCulled=false;O.pile.count=0;O.pile.castShadow=false;O.pile.receiveShadow=true;g.add(O.pile)}
const M4=new T.Matrix4(),QQ=new T.Quaternion(),EE=new T.Euler();
// lumps fly off, and stay where they land
export function chips(p,n,sz,dir){for(let i=0;i<n;i++){const c=O.chipD[O.chipN++%O.chipD.length];c.p.copy(p);c.v.set(dir.x*(1.1+R())+(R()-.5)*1.5,.6+R()*1.3+dir.y,dir.z*(1.1+R())+(R()-.5)*1.5);c.r.set(R()*6,R()*6,R()*6);c.w.set(R()*16-8,R()*16-8,R()*16-8);c.s=sz*(.35+R()**2*1.2);c.l=1}}
export function tickChips(dt,floor=0){let any=0;O.chipD.forEach((c,i)=>{if(c.l>0){any=1;c.v.y-=9.8*dt;c.p.addScaledVector(c.v,dt);c.r.addScaledVector(c.w,dt);if(c.p.y<floor+c.s*.4){c.p.y=floor+c.s*.4;c.v.y*=-.22;c.v.x*=.5;c.v.z*=.5;c.w.multiplyScalar(.4);if(Math.abs(c.v.y)<.25)c.l-=dt*1.2}}QQ.setFromEuler(EE.set(c.r.x,c.r.y,c.r.z));O.chips.setMatrixAt(i,M4.compose(c.p,QQ,V3(c.s,c.s*.7,c.s)))});O.chips.visible=!!any;O.chips.instanceMatrix.needsUpdate=true}
export function pileUp(n,x0,z0,ax,sg){const p=O.pile;for(let i=0;i<n&&p.count<260;i++){const a=(R()-.5)*1.1,d=R()**2*.5,s=.004+R()**3*.024;const x=ax==='z'?x0+a:x0+sg*d,z=ax==='z'?z0+sg*d:z0+a;QQ.setFromEuler(EE.set(R()*6,R()*6,R()*6));p.setMatrixAt(p.count,M4.compose(V3(x,s*.35,z),QQ,V3(s,s*.7,s)));p.count++}p.instanceMatrix.needsUpdate=true}
// ---- the light in there, every frame
let shT=0;export function tickCell(dt){const w=W;w.fan=mix(w.fan,w.fanW,1-Math.exp(-dt*(w.fanW>w.fan?.9:(w.fanK||.85))));if(Math.abs(w.fan-w.fanW)<.01)w.fan=w.fanW;w.lamp=mix(w.lamp,w.lampW,1-Math.exp(-dt*(w.lampK||7)));w.corr=mix(w.corr,w.corrW,1-Math.exp(-dt*6));w.door=mix(w.door,w.doorW,1-Math.exp(-dt*(w.doorK||2.6)));w.slot=mix(w.slot,w.slotW,1-Math.exp(-dt*16));
 Lv.rot+=w.fan*5.65*dt;const fl=(1-.035*Math.max(0,Math.sin(clk.t*31))*(R()<.5?1:0))*(w.flick>0?(R()<.5?.15:1):1);w.flick=Math.max(0,(w.flick||0)-dt);Lv.lamp=w.lamp*fl;Lv.fan=w.fanL??1;Lv.corr=w.corr;Lv.amb=w.amb||0;cellLight();
 O.door.rotation.y=-w.door*1.75;O.shutter.rotation.x=-w.slot*1.5;X.corr.visible=w.slot>.02||w.door>.01;A.door=w.door;A.slot=w.slot;
 // who is standing outside
 const near=K.on&&K.z<0?cl(1-Math.abs(K.x-3.2)/1.0):0;const gk=(w.gap??.5)*(1-w.door*.7);O.gapU.k.value=gk*.50;const u=O.gapU,fx=3.2-K.x;u.a.value=K.on&&K.z<0?-fx*1-.11:9;u.b.value=K.on&&K.z<0?-fx*1+.11:9;if(K.on&&K.z<0&&Math.abs(fx)>1.2)u.a.value=u.b.value=9;O.slit.material.color.setRGB(1.7*gk,1.45*gk,1.05*gk);O.feet.forEach((f,i)=>{f.visible=near>.2;f.position.x=K.x+(i?.11:-.11)});O.slit.visible=w.door<.05;O.gap.visible=w.door<.3;
 O.ckU.k.value=w.chart=mix(w.chart,w.chartW,1-Math.exp(-dt*7));
 // sound that belongs to the room
 const fv=w.fan**1.6;loop('L_fan',w.fanOff?0:fv*.80,{at:[4.1,2.02,1.95],room:'cell',rate:.42+.58*w.fan,rt:.05,t:.08});loop('L_hum',.034*w.lamp+.008,{at:[2.1,2.4,1.75],room:'cell',t:.1});loop('L_corr',.05+.3*w.door,{at:[3.2,1.2,-1.3],room:'corr',t:.5});loop('L_deep',.040,{t:2});
 O.bugU?.(dt);tickChips(dt);elsewhere(dt,!w.visit&&!w.caught&&!P.busy&&P.mode!=='rail');if(O.wall.m.visible)O.wall.tick(dt);
 // shadows cost money. only when something moved
 shT-=dt;if(K.in||w.chart!==w.chartW||shT<0){shT=K.in?.05:1.2;if(K.in||w.sh!==1)shadows(sA);lampShadow();w.sh=1}
 const fear=cl(w.dread||0);loop('L_d1',.020+fear*.20,{t:2});loop('L_d2',cl(fear-.3)*.42,{t:1.6});loop('L_d3',cl(fear-.62)*.85,{t:1.2});loop('L_hiss',.020,{t:1});
 const kd=K.on?hyp(K.x-P.x,K.z-P.z):9;C.track=mix(C.track,cl(.9-kd*.16)*(K.on?.55:0),dt*2);C.wob=mix(C.wob,K.in?.35:0,dt*2);
 heart(dt,fear)}
// the rest of the building. you only ever hear the end of things
let am=12,bagF=[];export function elsewhere(dt,on){if(!on||A.cut>0)return;am-=dt;if(am>0)return;am=13+R()*24;if(R()<.22){play(R()<.5?'drip':'drip2',{g:.9,at:[2.15,.05,1.45],room:'cell'});return}if(!bagF.length)bagF=[...Array(12).keys()].sort(()=>R()-.5);const a=R()*2*PI,d=7+R()*5;play('far'+bagF.pop(),{g:1.2+R()*.8,j:.14,at:[cam.position.x+Math.cos(a)*d,2.4,cam.position.z+Math.sin(a)*d],room:'*',lp:900+R()*900,wet:.7})}
let hb=0;export function heart(dt,f){if(f<.45)return;hb-=dt;if(hb<0){hb=mix(1.05,.52,cl((f-.45)*2));play('heart',{g:.35+f*.55,j:.02});P.beat=1}}
// a light of your own. it does not last
export function tickTorch(dt){const on=P.torch&&P.bat>0;if(on){P.bat=Math.max(0,P.bat-dt/(P.batT||170));if(P.bat<=0){play('torch',{g:.5,r:.8});P.torch=0}}const low=cl(P.bat*6);let k=on?(.55+.45*low)*(P.bat<.18&&R()<.08?.25:1):0;P.tk=mix(P.tk||0,k,1-Math.exp(-dt*26));const f=look(),c=cam.position;torch.decay=1.15;torch.intensity=P.tk*(P.tI||13)*.34;torch.color.setRGB(1,mix(.72,.90,low),mix(.42,.70,low));const q=cam.quaternion,r=V3(1,0,0).applyQuaternion(q),s=P.scale;const px=c.x-r.x*.16*s,py=c.y-.13*s,pz=c.z-r.z*.16*s;torch.angle=.47;torch.penumbra=.8;aim(torch,[px,py,pz],[px+f.x*3+r.x*.2,py+f.y*3+.1,pz+f.z*3+r.z*.2]);FP.torch=!!P.hasTorch&&(P.torch||FP.mode==='crawl');FP.tl&&(mk('bulbt').emissiveIntensity=0);const v=vol[2];v.p.set(px,py,pz);v.d.copy(f).multiplyScalar(3).addScaledVector(r,.2).normalize();v.c.set(1,.82,.55).multiplyScalar(P.tk*(P.tV??2.4));v.co=.87;v.ci=.97;v.f=1.2;gob[2].y=0}
P.tog=()=>{if(!P.hasTorch||P.lid>.5||P.noTorch)return;if(P.bat<=0){play('torch',{g:.3});return}P.torch=P.torch?0:1;play('torch',{g:.55})};
// ================= hitting it =================
const ray=V3();export function aimWall(w){w.m.updateMatrixWorld();const o=w.m.worldToLocal(ray.copy(cam.position)),d=look().clone().transformDirection(w.m.matrixWorld.clone().invert());if(d.z>=-.05)return null;let k=-o.z/d.z,x=o.x+d.x*k,y=o.y+d.y*k;/* walk the ray in until it meets something */const in_=(x,y)=>w.at(cl(x,-w.w/2,w.w/2),cl(y,-w.h/2,w.h/2));for(let D=0;D<=w.T*1.04;D+=.012){k=(-D-o.z)/d.z;x=o.x+d.x*k;y=o.y+d.y*k;if(in_(x,y)<=D+.002)break}return{x,y,d:k,in:Math.abs(x)<w.w/2-.04&&Math.abs(y)<w.h/2-.04,od:o.z}}
export const digger=(w,o)=>{let held=0;FP.onHit=()=>{const a=aimWall(w);if(!a||!a.in||a.d>1.5)return;const near=hyp(a.x-w.cr.x,a.y-w.cr.y),e=w.inHole(a.x,a.y);const good=near<.088,ham=FP.tool==='ham';const pw=(ham?1.55:1)*(o.power?.()||1)*(good?1:.52)*(e>1.02?.4:1);const q=w.m.localToWorld(V3(a.x,a.y,-w.at(a.x,a.y))),n=V3(0,0,1).transformDirection(w.m.matrixWorld);w.hit(a.x,a.y,pw,good);S.hits[o.tape]=(S.hits[o.tape]||0)+1;P.ky-=good?.016:.008;P.shake=Math.max(P.shake,good?.34:.16);
  const at=[q.x,q.y,q.z];play((ham?'ham'+(R()*3|0):'hit'+(R()*8|0)),{g:good?.72:.62,at,room:A.zone,j:.1,ref:1.5,wet:.2});if(good){play('big'+(R()*4|0),{g:.70,at,room:A.zone,j:.1,ref:1.5,wet:.2});play('deb'+(R()*3|0),{g:.5,d:.12,at,room:A.zone});w.newCrack()}chips(q,good?13:5,good?.017:.009,n);o.pile?.(good?4:1);if(R()<.25&&!good)play('reb'+(R()*2|0),{g:.2,at,room:A.zone});o.hit?.(good,ham)};
 act.hit=()=>{if(P.mode!=='walk'||P.busy||FP.sw>0||FP.tool==='none'||!o.can())return;const a=aimWall(w);if(!a||!a.in||a.d>1.95||a.od>1.08)return;if(a.d>1.25){P.kneel=Math.max(P.kneel,.15);return}FP.swT=FP.tool==='ham'?.62:.58;swing(ray.clone(),a.d);play('swing',{g:.16,j:.2})};
 each('dig',dt=>{const a=P.mode==='walk'&&o.can()?aimWall(w):null,n=!!a&&a.in&&a.d<1.95&&a.od<1.08;FP.near=n;FP.nearD=a?a.d:1;FP.tg2=n;P.kneel=mix(P.kneel,n?1:0,1-Math.exp(-dt*6));if(act.held&&n&&FP.sw<=0)act.hit?.()})};
// ================= getting caught =================
export const jar={f:null};
export async function rewind(t=2.5){osdText('REW');hud.stampOn=false;redraw();C.fade=0;rewindStart(18);hush();stopLoops(.05);play('L_rew',{loud:1,g:.34,j:0});A.cut=0;await until(()=>C.rdone,t);await wait(.25);rewindStop();play('vstop',{g:.7});osdText('PLAY',2.4);hud.stampOn=true;redraw();resetExposure()}
// ---- close
import {face,jumpFace,jumpDark} from './jump.js';export {face,jumpFace,jumpDark};import {bareK} from './keeper.js';
export async function caught(kind){if(W.caught)return;W.caught=1;S.caught++;items.clear();hush();sub('');if(kind==='face')await jumpFace();else await jumpDark();K.on=false;K.in=false;bareK(0);pose({},1);K.breath=0;P.noblink=0;P.canShut=true;hud.mute=0;FP.vis=true;silence(0);human(-20);redraw();C.fade=0;await rewind();P.busy=0;P.shake=0;cam.fov=P.fov=64;W.caught=0}
export const see=()=>{ // is there anything for him to see
 if(P.mode!=='bed')return'bed';if(W.chartW>0)return'chart';if(P.torch)return'torch';if(!P.eyes||P.lid<.5)return'eyes';return null};
