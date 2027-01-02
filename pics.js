// somebody has been taking pictures of your room
import {T,V3,PI,scene,ren,cl,mix} from './vhs.js';
import {G,LM,mk} from './mats.js';
import {O,X,me,pt,hemi,lamp,sA,sB,torch} from './world.js';
import {HX,HZ,colourHome} from './places.js';
import {K} from './keeper.js';import {rest,arms,bend,nod,curl} from './people.js';
import {S} from './game.js';import {homeAs} from './story.js';
import {dressHome,buildToy,toyOf} from './tape2.js';
const RT=[0,1].map(()=>new T.WebGLRenderTarget(400,300,{type:T.HalfFloatType,samples:4,generateMipmaps:false})),c=new T.PerspectiveCamera(66,4/3,.05,14);let n=0;
const at=(x,y,z)=>V3(HX+x,y,HZ+z);
// you, in there, not knowing
let SL=null,LA=null;const sleeper=()=>{if(SL)return SL;SL=new T.Group();const e=(a,b,d,x,y,z,m,r=0)=>{const q=me(new T.SphereGeometry(1,26,18),m,[x,y,z]);q.scale.set(a,b,d);q.rotation.y=r;SL.add(q);return q};const d=mk('duvet');e(.25,.20,.34,3.86,.74,1.66,d,.1);e(.21,.16,.40,3.92,.74,2.10,d,-.15);e(.14,.13,.34,3.98,.74,2.56,d,.1);e(.088,.090,.112,3.84,.79,1.12,'hair',.5);e(.060,.055,.088,3.795,.775,1.145,'sskin',.5);SL.traverse(q=>{if(q.isMesh)q.castShadow=q.receiveShadow=false});O.homeG.add(SL);SL.visible=false;return SL};
export const prepPics=()=>{dressHome();sleeper()};
const man=(x,z,yaw,f=()=>{},y=0)=>{const o=K.o;o.visible=true;rest(o);arms(o,.76,.05,.16);curl(o,.55);f(o);o.scale.setScalar(1);o.position.set(HX+x,y,HZ+z);o.rotation.set(0,yaw,0);o.updateMatrixWorld(true)};
// k: 0 tonight. 1 to 6, one night, and what goes on in it. 7 he has seen the camera. 8 a long time ago
export function snap(k){const keep={};for(const q in X){keep[q]=X[q].visible;X[q].visible=false}X.home.visible=true;const o=K.o,L=[pt,hemi,lamp,sA,sB,torch].map(l=>[l,l.intensity,l.position.clone(),l.color.clone()]),e=scene.environmentIntensity,hg=hemi.groundColor.clone(),lon=G.lon.value,m=LM('home'),V=['L0','L1','L2'].map(q=>m[q].value.clone()),ov=o.visible,op=o.position.clone(),or=o.rotation.clone(),os=o.scale.clone(),D=[O.h_door2,O.h_wdL,O.h_wdR].map(d=>[d,d.rotation.y]),cu=[O.h_cuL.scale.x,O.h_cuR.scale.x];
 dressHome();buildToy();colourHome(S.color);homeAs(1);const t=toyOf();let tv,tp,tr;if(t){tv=t.g.visible;tp=t.g.position.clone();tr=t.g.rotation.clone();t.g.visible=true;t.g.position.copy(at(2.95,.425,.50));t.g.rotation.set(0,.25,0);t.g.updateMatrixWorld(true)}
 for(const[l]of L)l.intensity=0;G.lon.value=0;for(const q of['L0','L1','L2'])m[q].value.setScalar(0);scene.environmentIntensity=.012;hemi.color.set('#fff');hemi.groundColor.set('#888');hemi.intensity=.016;sleeper().visible=k>0;SL.scale.setScalar(k===8?.82:1);SL.position.set(k===8?.70:0,k===8?.12:0,k===8?.20:0);O.h_door2.rotation.y=k?0:-1.1;O.h_wdL.rotation.y=k===2?-.34:k>2&&k<8||!k?-2.1:0;O.h_wdR.rotation.y=k===3?0:k>3&&k<8||!k?.35:0;o.visible=false;O.slat.visible=false;if(!LA)O.h_static.traverse(q=>{if(q.isMesh&&q.material.name==='paperl')LA=q});if(LA)LA.visible=false;let li=3.0;
 // it sits on the curtain rail. a long time ago it was on the wardrobe
 c.fov=56;if(k<8){c.position.copy(at(4.36,2.12,3.50));c.lookAt(at(2.72,.58,.95))}else{c.position.copy(at(4.20,2.14,.34));c.lookAt(S.fear==='door'?at(1.35,.82,2.66):S.fear==='bed'?at(3.10,.72,3.0):at(2.15,.90,3.3))}
 const side=(f,x=2.90)=>man(x,1.30,PI/2,f);
 if(k===3){man(1.00,.88,.80,q=>{nod(q,.12,.10);arms(q,.78,.02,.06)});li=3.6}
 if(k===4)side(q=>{bend(q,.20);nod(q,.42);arms(q,.78,.05,.10)},2.88);
 if(k===5)side(q=>{bend(q,1.02);nod(q,.25);arms(q,.62,1.15,.35)},2.72);
 if(k===6)side(q=>{nod(q,-.10,1.35,.16);arms(q,.78,0,.05)},2.84);
 if(k===7){man(3.86,2.90,0,q=>{nod(q,-.16,0,.16)});o.rotation.y=Math.atan2(c.position.x-o.position.x,c.position.z-o.position.z);o.updateMatrixWorld(true);c.lookAt(at(3.92,1.76,2.90));c.fov=46;li=.62}
 if(k===8){if(S.fear==='door')(man(.46,2.78,PI/2+.25,q=>{nod(q,.14)}),li=5.2);else if(S.fear==='bed')man(3.70,3.36,PI+.1,q=>{bend(q,.46);nod(q,.34);arms(q,.72,.42,.5)});else{O.h_cuL.scale.x=.80;O.h_cuR.scale.x=.52;man(2.02,3.52,PI+.35,q=>{nod(q,.12)})}li=2.3}
 c.updateProjectionMatrix();c.updateMatrixWorld();pt.color.set('#ffffff');pt.position.copy(c.position).add(V3(0,.05,0));if(k===8&&S.fear==='door'){pt.position.copy(at(2.5,2.1,1.7));li=2.6}if(k===8&&S.fear==='curtain'){pt.position.copy(at(3.1,2.1,1.7));li=2.6}pt.intensity=li;
 const rt=RT[n^=1];ren.setRenderTarget(rt);ren.setClearColor(0,1);ren.clear(true,true,false);ren.render(scene,c);ren.setRenderTarget(null);
 if(LA)LA.visible=true;sleeper().visible=false;for(const[l,i,p,q]of L){l.intensity=i;l.position.copy(p);l.color.copy(q)}hemi.groundColor.copy(hg);scene.environmentIntensity=e;G.lon.value=lon;['L0','L1','L2'].forEach((q,i)=>m[q].value.copy(V[i]));for(const[d,r]of D)d.rotation.y=r;O.h_cuL.scale.x=cu[0];O.h_cuR.scale.x=cu[1];rest(o);o.visible=ov;o.position.copy(op);o.rotation.copy(or);o.scale.copy(os);if(t){t.g.visible=tv;t.g.position.copy(tp);t.g.rotation.copy(tr)}for(const q in X)X[q].visible=keep[q];return rt.texture}
