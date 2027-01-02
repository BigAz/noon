// the one who listens
import {T,V3,C,cam,vol,gob,PI,R,cl,mix,hyp,ease} from './vhs.js';
import {lampShadow,G} from './mats.js';
import {O,X,Lv,sA,sB,aim,shadows,cellLight,pt} from './world.js';
import {person,arms,walk,bend,nod,headOn,unveil,curl,rest,headAt} from './people.js';
import {A,play,loop} from './audio.js';
import {P,S,clk,wait,until,each,cue} from './game.js';
export const K={x:11,z:-1.35,y:0,yaw:0,ph:0,sp:0,path:[],on:false,in:false,lean:0,leanW:0,leanY:0,nod:0,nodW:0,ny:0,nyW:0,twist:0,duck:0,ar:[.74,.06,.16],arW:[.74,.06,.16],breath:0,room:'corr',vol:1,look:0,still:false,md:0,id:0};
export function initKeeper(){const o=K.o=headOn(person('keeper'));O.keeper=o;o.visible=false;/* you never find out */o.swap(0);curl(o,.5);X.cell.parent.add(o)}
const turnTo=(a,b,k)=>{let d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;return a+d*k};
const roomAt=(x,z)=>K.roomF?K.roomF(x,z):z<-.12?'corr':'cell';
export function tickKeeper(dt){const o=K.o;if(!o)return;if(K.path.length){const[tx,tz,sp]=K.path[0],dx=tx-K.x,dz=tz-K.z,d=hyp(dx,dz);const s=(sp||K.speed||1.05);K.sp=mix(K.sp,s,1-Math.exp(-dt*6));const m=Math.min(d,K.sp*dt);if(d>.001){K.x+=dx/d*m;K.z+=dz/d*m;K.yaw=turnTo(K.yaw,Math.atan2(dx,dz),1-Math.exp(-dt*7))}if(d<.03)K.path.shift();const a=Math.floor(K.ph/PI);K.ph+=m*(K.run?2.5:3.7);if(Math.floor(K.ph/PI)!==a){K.room=roomAt(K.x,K.z);if(!K.quiet){const g=(K.room==='corr'?2.1:1.25)*K.vol;play('bt'+(R()*5|0),{g,at:[K.x,K.y+.06,K.z],room:K.room,j:.08,ref:1.6});if(R()<.12)play('keysj',{g:.18*K.vol,at:[K.x,1,K.z],room:K.room})}K.onStep?.()}}else{K.sp=mix(K.sp,0,1-Math.exp(-dt*8));if(K.yawW!==undefined)K.yaw=turnTo(K.yaw,K.yawW,1-Math.exp(-dt*4))}
 K.room=K.zone||roomAt(K.x,K.z);const mv=cl(K.sp/1.0);const e=1-Math.exp(-dt*(K.lk||2.4));K.lean=mix(K.lean,K.leanW,e);K.nod=mix(K.nod,K.nodW,e);K.ny=mix(K.ny,K.nyW,e);for(let i=0;i<3;i++)K.ar[i]=mix(K.ar[i],K.arW[i],e);
 loop('L_breathK',K.breath*1.9,{id:'kbr',at:[K.x+Math.sin(K.yaw)*K.lean*.6,K.y+1.72-K.lean*.55,K.z+Math.cos(K.yaw)*K.lean*.6],room:K.room,t:.25});
 o.visible=K.on;if(!K.on)return;o.position.set(K.x,K.y,K.z);/* he can go over sideways, all in one piece, like a door */o.rotation.set(0,K.yaw,K.plank||0);const t=clk.t;if(mv>.05)walk(o,K.ph,mv,K.ar[0]);else{walk(o,0,0,K.ar[0])}if(mv<.9)arms(o,mix(K.ar[0],.74,mv*.5),K.ar[1]*(1-mv),mix(K.ar[2],.16,mv));
 const br=Math.sin(t*2.35)*.012;bend(o,K.lean+K.duck*.5+br,K.twist,Math.sin(t*.37)*.02);nod(o,K.nod+K.duck*.2-br,K.ny,Math.sin(t*.23)*.05+(K.tilt||0));K.post?.(o,t)}
// only the last place he was told to go to counts. and nobody may send him away for something that is already over
export const walkTo=(...p)=>{const id=++K.id;K.path=p;return until(()=>K.id===id&&!K.path.length)};
export const leave=t=>{const id=K.id;wait(t).then(()=>{if(K.id===id)K.on=false},()=>{})};
export const put=(x,z,yaw,on=true)=>{K.id++;K.x=x;K.z=z;K.yaw=yaw;K.yawW=undefined;K.path=[];K.on=on;K.sp=0;K.ph=0};
export const pose=(o,snap)=>{const d={lean:0,nod:0,ny:0,tilt:0,duck:0,twist:0,ar:[.74,.06,.16],...o};K.leanW=d.lean;K.nodW=d.nod;K.nyW=d.ny;K.tilt=d.tilt;K.duck=d.duck;K.twist=d.twist;K.arW=d.ar;if(snap){K.lean=d.lean;K.nod=d.nod;K.ny=d.ny;K.ar=[...d.ar]}};
// without the hat
export const bareK=k=>unveil(K.o,k);
// put the face exactly where you are looking
export const faceTo=(x,y,z)=>{const h=headAt(K.o);K.x+=x-h.x;K.y+=y-h.y;K.z+=z-h.z};
// ---- his torch, through the slot or in his hand
export const beam={on:0,want:0,p:[3.2,1.62,-.62],q:[2,1,2],qq:[2,1,2],slot:true};
export function tickBeam(dt){beam.on=mix(beam.on,beam.want,1-Math.exp(-dt*9));if(beam.on<.004&&!beam.want)beam.on=0;const e=1-Math.exp(-dt*2.6);for(let i=0;i<3;i++)beam.qq[i]=mix(beam.qq[i],beam.q[i]+Math.sin(clk.t*(1.9+i)+i)*.05,e);aim(sB,beam.p,beam.qq);sB.intensity=beam.on*46;sB.color.set('#fff0cf');sB.angle=beam.slot?.42:.30;sB.penumbra=.45;const g=gob[1];g.y=beam.slot&&beam.on?2:0;g.p.set(...beam.p);g.c.set(3.2,1.5,-.16);g.a.set(.148,.046,1,.010);const v=vol[1];v.p.set(...beam.p);v.d.set(beam.qq[0]-beam.p[0],beam.qq[1]-beam.p[1],beam.qq[2]-beam.p[2]).normalize();v.c.set(1,.92,.76).multiplyScalar(beam.on*15);v.co=beam.slot?.88:.935;v.ci=beam.slot?.96:.985;v.f=.5;if(beam.on)shadows(sB)}
export const onFace=(x,y,z)=>{if(!beam.on)return 0;const a=V3(beam.qq[0]-beam.p[0],beam.qq[1]-beam.p[1],beam.qq[2]-beam.p[2]).normalize(),b=V3(x-beam.p[0],y-beam.p[1],z-beam.p[2]).normalize();return cl((a.dot(b)-.93)/.06)*beam.on};
