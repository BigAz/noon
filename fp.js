// your hands. for now
import {T,V3,cam,scene,PI,R,cl,mix,ease,hyp} from './vhs.js';
import {mk} from './mats.js';import {Q,byName} from './world.js';import {P,S,clk,phase} from './game.js';
import {Hand,claw,worn} from './hand.js';
export {Hand,claw,worn};
// ---- what you are holding
// wind: how far back you have pulled it, 0..1. wall: {n,p} the one in front of you, or nothing
export const FP={r:null,l:null,tool:'none',torch:false,sw:0,swT:1,tg:null,mode:'none',brace:0,t:0,vis:true,show:0,jolt:0,wind:0,wall:null,hard:0,fear:0,br:null,rest:0};
const tool=n=>{const q=byName(Q.toys,n).clone();q.traverse(m=>{if(m.isMesh){m.material=mk(m.material.name);m.castShadow=false;m.receiveShadow=true}});q.position.set(0,0,0);const g=new T.Group();g.add(q);g.rotation.y=-PI/2;const h=new T.Group();h.add(g);return h};
export function initFP(){scene.add(cam);FP.g=new T.Group();cam.add(FP.g);const r=FP.r=new Hand(1),l=FP.l=new Hand(-1);r.live=l.live=true;FP.g.add(r.g,l.g);r.set('bolt');l.set('tor');
 // +x is the thumb side. the sharp end of the bolt comes out of that side on the right, and the other side on the left
 FP.bolt=tool('bolt');FP.bolt.position.set(-.056,0,0);FP.bolt.scale.setScalar(1.22);r.hold.add(FP.bolt);FP.bolt2=tool('bolt');FP.bolt2.position.set(.060,0,0);FP.bolt2.rotation.y=PI;FP.bolt2.scale.setScalar(1.22);l.hold.add(FP.bolt2);FP.ham=tool('hammer');FP.ham.position.set(.006,0,0);FP.ham.rotation.x=-PI/2;r.hold.add(FP.ham);FP.tor=tool('torch');FP.tor.position.set(-.066,0,0);l.hold.add(FP.tor);FP.tl=byName(Q.toys,'tglass');
 FP.g.visible=false}
export const swing=(pt,d)=>{FP.sw=0.0001;FP.swD=d;FP.tg=pt.clone()};
// ---- where things are, if you hold your head still
const IQ=new T.Quaternion(),A_=V3(),sway=[0,0,0,0];let ly=0,lp=0;
const lvl=v=>{/* as if you were looking straight ahead */const c=Math.cos(-P.pitch),s=Math.sin(-P.pitch);return[v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c]},L3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const B0={p:[.172,-.132,-.395],r:[-.20,.17,-1],e:[.40,-.60,.70]},H0={p:[.205,-.165,-.42],r:[-.30,.93,-.20],e:[.42,-.55,.72]},T0={p:[-.185,-.150,-.385],r:[.13,.11,-1],e:[-.42,-.58,.70]};
// the right one, when the left one has something else to do
let ID=[0,0,0];FP.idle=(r,dt)=>{const k=1-Math.exp(-dt*12);r.sqW=0;r.g.visible=FP.tool!=='none';if(FP.tool==='ham'){r.set('ham');r.grip(add(H0.p,ID),H0.r,H0.e,k)}else if(FP.tool==='bolt'){r.set('bolt');r.grip(add(B0.p,ID),B0.r,B0.e,k)}};
// every frame
export function tickFP(dt){const f=FP,r=f.r,l=f.l;if(!r)return;f.t+=dt;const t=clk.t,b=Math.sin(t*1.4)*.004,ph=phase(),w=P.bob,bx=Math.sin(ph)*.011*w,by=Math.abs(Math.cos(ph))*.011*w;const inHand=f.vis&&P.lid<.98&&(f.mode!=='none');f.g.visible=inHand;claw.value=mix(claw.value,cl((100-S.human)/100*.95),1-Math.exp(-dt*.5));
 // heavier than your head
 {let a=P.yaw-ly;a=((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;const c=P.pitch-lp;ly=P.yaw;lp=P.pitch;if(Math.abs(a)<.5){sway[2]+=cl(a,-.12,.12)*.35;sway[3]+=cl(c,-.12,.12)*.30}const e=Math.exp(-dt*9);sway[2]*=e;sway[3]*=e;sway[0]=mix(sway[0],sway[2],1-Math.exp(-dt*18));sway[1]=mix(sway[1],sway[3],1-Math.exp(-dt*18))}
 f.jolt*=Math.exp(-dt*11);if(!inHand)return;const k=1-Math.exp(-dt*12),sx=sway[0]*.30,sy=sway[1]*.26,idle=[bx-sx,b-by+sy,0],near=f.near&&f.wall&&!(f.rest>0);ID=idle;f.rest=Math.max(0,f.rest-dt);
 r.trem=l.trem=mix(r.trem,f.fear,.05);f.bolt.visible=f.tool==='bolt'&&!(f.reach>0&&f.torch);f.ham.visible=f.tool==='ham'&&!(f.reach>0&&f.torch);const chisel=f.tool==='ham'&&(f.near&&!(f.rest>0)||f.sw>0)&&!(f.reach>0);f.bolt2.visible=chisel;f.tor.visible=!!f.torch&&!chisel;
 if(f.mode==='walk'){r.g.visible=f.tool!=='none';l.g.visible=false;
  // ---- the right one
  if(f.tool==='bolt'){r.set('bolt');let p=add(B0.p,idle),d=B0.r,e=B0.e;const wd=f.wind;if(f.sw>0){f.sw+=dt/f.swT;const s=f.sw,D=Math.min(1.15,f.swD);/* back, in, and the shock of it */const hd=[-.13,.13,-1],hl=Math.hypot(...hd),hp=[-hd[0]/hl*.176,-hd[1]/hl*.176-.004,-D+.172/hl],bk=f.hard?[.262,-.085,-.225]:[.222,-.095,-.285],bd=[-.30,-.02,-1];
     if(s<.38){const q=ease((s-(f.s0||0))/(.38-(f.s0||0)));p=L3(f.w0||p,bk,q);d=L3(f.d0||d,bd,q)}else if(s<.50){const q=((s-.38)/.12)**2.2;p=L3(bk,hp,q);d=L3(bd,hd,q)}else{const q=ease((s-.56)/.44),j=Math.exp(-(s-.5)*20)*(f.hard?.016:.009)*Math.sin(s*130);p=add(L3(hp,p,q),[j,j*.6,0]);d=L3(hd,d,q)}
     r.sqW=s>.36&&s<.62?.10:0;if(s>=.5&&!f.done){f.done=1;f.jolt=1;f.onHit?.()}if(s>=1){f.sw=0;f.done=0;f.hard=0}r.grip(p,d,e,1)}
    else{if(wd>0){const q=ease(Math.min(1,wd)),sh=wd>.55?(wd-.55)*.010:0;p=add(L3(p,[.262,-.085,-.225],q),[Math.sin(t*61)*sh,Math.sin(t*53)*sh,0]);d=L3(d,[-.30,-.02,-1],q);r.sqW=.12*q}else r.sqW=0;f.w0=p;f.d0=d;r.grip(p,d,e,wd>0?1-Math.exp(-dt*20):k)}}
  else if(f.tool==='ham'){r.set('ham');let p=add(H0.p,idle),d=H0.r,e=H0.e;const D=Math.min(1.1,f.swD||1),hit=[.084,-.198,-D+.357],hd=[-.25,.93,-.20],up=f.hard?[.205,-.020,-D+.60]:[.165,-.075,-D+.50],ud=f.hard?[-.02,.28,.96]:[-.08,.60,.80],wd=f.wind;
    if(f.sw>0){f.sw+=dt/f.swT;const s=f.sw;if(s<.42){const q=ease((s-(f.s0||0))/(.42-(f.s0||0)));p=L3(f.w0||p,up,q);d=L3(f.d0||hd,ud,q)}else if(s<.54){const q=((s-.42)/.12)**2;p=L3(up,hit,q);d=L3(ud,hd,q)}else{const q=ease((s-.60)/.40),j=Math.exp(-(s-.54)*20)*(f.hard?.018:.010)*Math.sin(s*120);p=add(L3(hit,p,q),[j*.5,j,Math.abs(j)]);d=L3(hd,d,q)}r.sqW=s>.40&&s<.66?.10:0;if(s>=.54&&!f.done){f.done=1;f.jolt=1;f.onHit?.()}if(s>=1){f.sw=0;f.done=0;f.hard=0}r.grip(p,d,e,1)}
    else{const dn=Math.min(1.1,f.nearD||1);if(near)p=add(L3(p,[.15,-.19,-dn+.46],.75),idle);if(wd>0){const q=ease(Math.min(1,wd)),sh=wd>.55?(wd-.55)*.010:0;p=add(L3(p,[.205,-.020,-dn+.60],q),[Math.sin(t*61)*sh,Math.sin(t*53)*sh,0]);d=L3(d,[-.02,.28,.96],q);r.sqW=.12*q}else r.sqW=0;f.w0=p;f.d0=d;r.grip(p,d,e,wd>0?1-Math.exp(-dt*20):k)}}
  // ---- the other one holds the light, or the bolt, or the wall
  if(chisel){l.set('bolt');l.g.visible=true;const d=Math.min(1.1,f.sw>0?f.swD:f.nearD),q=f.sw>.54&&f.sw<.64?-.014:0,a=[.10,.13,1],n=Math.hypot(...a);l.sqW=f.sw>.5&&f.sw<.7?.10:.02;l.grip([a[0]/n*.172+b*.3,a[1]/n*.172+b*.3,-d+a[2]/n*.172+q],a,[-.66,-.72,.16],k)}
  else if(f.torch){l.set('tor');l.g.visible=true;l.sqW=0;const o=add(T0.p,add([-bx*.7,0,0],[-sx,b-by+sy+(near?-.02:0),0]));l.grip(o,T0.r,T0.e,k)}
  else if(near&&!(f.reach>0)){l.set('flat',.2);l.g.visible=true;wallHand(l,dt)}
  else if(!(f.reach>0)){l.p.set(-.30,-.52,-.20);f.br=null}
  // ---- reaching for something
  if(f.reach>0){const T_=f.reachT||.5;f.reach-=dt;const h=f.torch?r:l,s=h.s,u=cl(1-f.reach/T_),q=Math.sin(Math.min(1,u*1.12)*PI)**.8;h.set(u>.42?'hook':'open',.12);h.g.visible=true;h.sqW=0;const p=[s*mix(.27,.075,q),mix(-.44,-.115,q),mix(-.22,-.50,q)];h.pose(p,[-s*.42,.90,-.10],[s*.30,-.30,.90],1-Math.exp(-dt*24));h.arm([s*.36,-.52,.78]);if(f.reach<=0)f.br=null}}
 else if(f.mode==='crawl'){f.bolt.visible=f.bolt2.visible=f.ham.visible=false;const h0=-(P.h||.36)+.018;for(const h of[r,l]){const s=h.s;if(s<0&&f.torch)continue;const a=ph*.5+(s>0?0:PI),u=Math.max(0,Math.sin(a)),z=Math.cos(a);h.set(u>.25&&w>.2?'open':'flat',.14);h.g.visible=true;h.sqW=0;h.pose(lvl([s*.155,h0+u*.065*w,-.56-z*.13*Math.max(.25,w)]),lvl([-s*.96,0,-.22]),lvl([s*.16,.10*u,1]),k);h.arm(lvl([s*.30,.62,.66]))}if(f.torch){l.set('tor');l.g.visible=true;l.sqW=0;l.grip([-.165-sx,-.150+b+sy+Math.sin(ph)*.008*w,-.36],[.12,.07,-1],[-.38,-.62,.66],k)}f.tor.visible=!!f.torch}
 else if(f.mode==='bed'){r.g.visible=l.g.visible=false}
 else if(f.mode==='custom')f.custom?.(r,l,dt,t)}
// one hand flat on the wall, and it stays where you put it
const N_=V3(),U_=V3(),RT=V3(),C_=V3(),Wp=V3();
function wallHand(h,dt){const f=FP,W=f.wall;/* the wall, the way you see it */IQ.copy(cam.quaternion).invert();N_.copy(W.n).applyQuaternion(IQ);RT.set(0,1,0).cross(W.n).normalize();const s=h.s;const tg=f.bp||[s*.30,.02];/* in the wall's own terms: along, up, from the middle of the hole */
 if(!f.br)f.br={x:tg[0],y:tg[1],x0:tg[0],y0:tg[1],k:1};const q=f.br;const far=hyp(tg[0]-q.x,tg[1]-q.y);if(q.k>=1&&far>.10){q.x0=q.x;q.y0=q.y;q.x1=tg[0];q.y1=tg[1];q.k=0}if(q.k<1){q.k=Math.min(1,q.k+dt/.30);const e=ease(q.k);q.x=mix(q.x0,q.x1,e);q.y=mix(q.y0,q.y1,e)}
 const lift=.05*Math.sin(Math.min(1,q.k)*PI)*(q.k<1?1:0);Wp.copy(W.p).addScaledVector(RT,q.x);Wp.y+=q.y;Wp.addScaledVector(W.n,.0165+lift+(f.wb||0));cam.worldToLocal(Wp);U_.set(0,1,0).applyQuaternion(IQ);RT.applyQuaternion(IQ);
 // fingers up and in, thumb in
 const a=f.ba??.42,X=C_.copy(RT).multiplyScalar(-s*Math.cos(a)).addScaledVector(U_,-Math.sin(a)*.9),Z=A_.copy(U_).multiplyScalar(-Math.cos(a)).addScaledVector(RT,s*Math.sin(a));h.sqW=f.jolt*.05;h.pose([Wp.x,Wp.y,Wp.z-f.jolt*.002],[X.x,X.y,X.z],[Z.x,Z.y,Z.z],1-Math.exp(-dt*16));h.arm([s*.40-Wp.x,-.46-Wp.y,-.10-Wp.z])}
