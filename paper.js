// their faces. it is only paper
import {T,V3,PI,cl,mix,cam} from './vhs.js';import {load,patch} from './mats.js';import {clk} from './game.js';import {front,fit} from './people.js';
const late=(t,f)=>{const g=()=>t.image?f():setTimeout(g,20);g()};
// amy, dad, mom, you. where the mouth is, and where it is thin
const MW=[[-.013,-.081],[-.016,-.094],[.017,-.045],[-.001,-.028]],NX=22,NY=26,W=.285,H=.346;let TX=null;const MT={};
function mats(px){const ky=px?px.key:'';if(MT[ky])return MT[ky];TX=load('faces',true,false);return MT[ky]=[0,1,2,3].map(i=>{const m=patch(new T.MeshStandardMaterial({roughness:.96,side:2,alphaTest:.5,color:'#f2eee4'}),{...(px?{un:px.un,fp:px.fp,fe:px.fe}:{}),key:'paperf'+ky});late(TX,()=>{const q=TX.clone();q.repeat.set(.5,.5);q.offset.set((i%2)*.5,i<2?.5:0);q.needsUpdate=true;m.map=q;m.needsUpdate=true});return m})}
const hs=n=>{const s=Math.sin(n*91.7+4.1)*9143.13;return s-Math.floor(s)};
export function paperFace(i,o={}){const g=new T.PlaneGeometry(W,H,NX,NY),p=g.attributes.position,b=p.array.slice(),m=new T.Mesh(g,mats(o.px)[i]),[mx,my]=MW[i];m.castShadow=!!o.cs;m.receiveShadow=true;m.frustumCulled=false;const cr=[0,1,2,3,4].map(k=>[hs(i*7+k)*6.28,hs(i*11+k+3)*6.28,18+hs(k+i)*30]);
 // a: in with the breath, out with the breath. s: all the way in
 m.k=o.k??1.7;m.set=(a=0,s=0,w=0)=>{for(let j=0;j<p.count;j++){const x=b[j*3],y=b[j*3+1],dx=x-mx,dy=y-my,r=Math.hypot(dx,dy),q=Math.exp(-r*r/.00115),an=Math.atan2(dy,dx);let z=-x*x*m.k-Math.max(0,Math.abs(y)-.05)**2*.8;for(const[c,d,f]of cr)z+=.0011*Math.sin((x*Math.cos(c)+y*Math.sin(c))*f+d);z+=-a*.026*q-Math.abs(a)*.0035*Math.cos(an*7+i)*Math.exp(-((r-.036)**2)/.0004)+w*.006*Math.sin(x*30+y*13+clk.t*9);let X=x,Y=y;if(s>0){const k=cl(s*1.5-r*3.2);X=mix(x,mx+dx*.10,k);Y=mix(y,my+dy*.10,k);z-=k*.17+s*.03*Math.sin(an*5+r*60)*(1-k)}p.array[j*3]=X;p.array[j*3+1]=Y;p.array[j*3+2]=z}p.needsUpdate=true;g.computeVertexNormals()};m.set();return m}
// somebody puts it on. i: whose
export function wearFace(o,i,on=true){o.pf||={};for(const k in o.pf)o.pf[k].visible=false;if(on){let m=o.pf[i];if(!m){m=o.pf[i]=paperFace(i,{cs:true});o.b.head.add(m);m.position.set(.0,i===3?.000:.026,.176);m.rotation.set(-.05,0,i===2?.05:-.04)}m.visible=true;m.set()}if(o.fl){o.fl.paper=on?1:0;fit(o)}return on?o.pf[i]:null}
// so that they are there when they are wanted
export const warmPaper=()=>{mats()};
