// the places
import {T,V3,scene,cam,ren,gob,vol,C,PI,R,cl,mix,hyp} from './vhs.js';
import {mk,LM,G,patch,rep,load,caster,tx} from './mats.js';
import {GLTFLoader} from './lib/GLTFLoader.js';import {mergeGeometries} from './lib/BufferGeometryUtils.js';import {clone as skClone} from './lib/SkeletonUtils.js';
export const O={},X={},group=n=>{const g=new T.Group();g.name=n;g.visible=false;scene.add(g);return X[n]=g};
const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
const gl=new GLTFLoader();export const glb=async n=>{const m=await import('./m/'+n+'.js');return new Promise((a,b)=>gl.parse(b64(m.default),'',q=>a(loosen(q.scene)),b))};
// the files are packed tight. put the numbers back to metres, and the hinges back where they were
const loosen=s=>{const done=new Map();s.updateMatrixWorld(true);const L=[];s.traverse(q=>{if(q.userData.t)L.push(q)});for(const q of L){const t=q.userData.t;const M=new T.Matrix4().makeTranslation(-t[0],-t[1],-t[2]).multiply(q.matrix);q.traverse(m=>{if(!m.isMesh||done.has(m.geometry))return;done.set(m.geometry,1);const p=m.geometry.attributes.position,a=new Float32Array(p.count*3),v=V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);a[i*3]=v.x;a[i*3+1]=v.y;a[i*3+2]=v.z}m.geometry.setAttribute('position',new T.BufferAttribute(a,3));m.geometry.computeBoundingSphere();m.geometry.computeBoundingBox()});q.position.set(...t);q.quaternion.identity();q.scale.set(1,1,1);q.updateMatrix()}return s};
// ---- lights. always the same number of them, so nothing ever has to stop and think
export const lamp=new T.PointLight('#ffe2b4',0,0,2);scene.add(lamp);export const pt=new T.PointLight('#ffb070',0,7,1.6);scene.add(pt);
const spot=(ang,pen,sh,near,far)=>{const l=new T.SpotLight('#fff',0,0,ang,pen,2);scene.add(l,l.target);if(sh){l.castShadow=true;l.shadow.mapSize.set(640,640);l.shadow.camera.near=near;l.shadow.camera.far=far;l.shadow.bias=-.0016;l.shadow.normalBias=.012;l.shadow.radius=2.2;l.shadow.autoUpdate=false}return l};
export const sA=spot(.2,.1,1,1.2,9),sB=spot(.3,.3,1,.2,8),torch=spot(.46,.75,0);
export const hemi=new T.HemisphereLight('#fff','#a98',0);scene.add(hemi);
export const aim=(l,p,q)=>{l.position.set(...p);l.target.position.set(...q);l.target.updateMatrixWorld();l.updateMatrixWorld()};
export const shadows=(...l)=>{for(const q of l)q.shadow.needsUpdate=true;ren.shadowMap.needsUpdate=true};
// ---- making things
export const wuv=g=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv||new T.BufferAttribute(new Float32Array(p.count*2),2);for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));if(b>=a&&b>=c)u.setXY(i,p.getX(i),p.getZ(i));else if(a>=c)u.setXY(i,p.getZ(i),p.getY(i));else u.setXY(i,p.getX(i),p.getY(i))}g.setAttribute('uv',u);return g};
export const bx=(x0,y0,z0,x1,y1,z1,s=0)=>{const w=x1-x0,h=y1-y0,d=z1-z0,f=v=>s?Math.max(1,Math.round(v/s)):1;const g=new T.BoxGeometry(w,h,d,f(w),f(h),f(d));g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return wuv(g)};
export const cy=(r0,r1,h,x,y,z,s=14,rx=0,rz=0,open=false)=>{const g=new T.CylinderGeometry(r0,r1,h,s,1,open);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);g.translate(x,y,z);return wuv(g)};
export const me=(g,m,p,o={})=>{const q=new T.Mesh(Array.isArray(g)?mergeGeometries(g.map(k=>k.index?k.toNonIndexed():k)):g,typeof m==='string'?mk(m):m);if(p)q.position.set(...p);q.castShadow=o.cs??true;q.receiveShadow=o.rs??true;if(o.ry)q.rotation.y=o.ry;return q};
// light painted on by hand, for places you only see through a slot
export function paint(g,lamps,amb=.02,cut){const p=g.attributes.position,n=g.attributes.normal,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){let r=amb*1.1,gg=amb,b=amb*.9;for(const l of lamps){const dx=l[0]-p.getX(i),dy=l[1]-p.getY(i),dz=l[2]-p.getZ(i),d2=dx*dx+dy*dy+dz*dz+.05,d=Math.sqrt(d2);let k=Math.max(0,(dx*n.getX(i)+dy*n.getY(i)+dz*n.getZ(i))/d)*(l[4]?Math.max(.08,dy/d):1)*l[3]/d2+l[3]*.035/(1+d2);const q=l[5]||[1,.93,.78];r+=k*q[0];gg+=k*q[1];b+=k*q[2]}c[i*3]=r;c[i*3+1]=gg;c[i*3+2]=b}g.setAttribute('color',new T.BufferAttribute(c,3));return g}
const bm={};export const basic=(n,o={})=>{const k=n+JSON.stringify(o);if(bm[k])return bm[k];const s=mk(n);return bm[k]=new T.MeshBasicMaterial({map:s.map,color:s.color.clone(),vertexColors:true,side:s.side,...o})};
// ---- a canvas you can read in the world
export function board(w,h,draw,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;return{c,x,t,draw:f=>{f(x,w,h);t.needsUpdate=true}}}
// ---- bring in the models
export const Q={};
export async function loadAll(tick){let d=0;const L=['cell','home','beetle','keeper','seven','relief','toys','amyb','dad'];await Promise.all(L.map(async n=>{try{Q[n]=await glb(n)}catch(e){console.warn('model',n,e)}tick?.(++d/L.length)}))}
const dress=(o,lm,skip=()=>null)=>o.traverse(q=>{if(!q.isMesh)return;const n=q.material.name,k=skip(q,n);q.material=mk(n,k===0?null:lm);q.castShadow=true;q.receiveShadow=true;q.frustumCulled=!q.isSkinnedMesh});
export const byName=(o,n)=>o.getObjectByName(n);
// ================= the room =================
export const FAN={c:[4.42,2.02,1.95],p:[5.75,2.52,2.08],to:[.3,.45,1.55],r:.29};
export function buildCell(){const g=group('cell'),c=Q.cell,add=(n,o)=>{O[n]=o;g.add(o);return o};
 for(const n of['static','bulb','door','shutter','led','bl0','bl1','bl2','bl3']){const o=byName(c,n);if(!o){console.warn('cell',n);continue}add(n,o);dress(o,'cell',()=>n.startsWith('bl')&&n!=='bulb'?0:1)}
 for(const k of[1,2,3])O['bl'+k].visible=false;O.bulb.traverse(q=>q.castShadow=false);O.shutter.traverse(q=>q.castShadow=false);
 // the fan
 const fb=[];for(let i=0;i<5;i++){const s=new T.Shape();const N=8,a0=-.24,a1=.24;for(let j=0;j<=N;j++){const r=.055+j/N*.222;s[j?'lineTo':'moveTo'](Math.cos(a0-j*.02)*r,Math.sin(a0-j*.02)*r)}for(let j=N;j>=0;j--){const r=.055+j/N*.222;s.lineTo(Math.cos(a1+j*.012)*r,Math.sin(a1+j*.012)*r)}const e=new T.ExtrudeGeometry(s,{depth:.005,bevelEnabled:false});e.rotateX(.0);const p=e.attributes.position;for(let k=0;k<p.count;k++){const an=Math.atan2(p.getY(k),p.getX(k));p.setZ(k,p.getZ(k)+an*.10)}e.computeVertexNormals();e.rotateZ(i/5*2*PI);e.rotateY(PI/2);fb.push(wuv(e))}
 fb.push(cy(.055,.05,.07,0,0,0,16,0,PI/2));const fan=add('fan',me(fb,mk('steel',null,{color:'#3a3a36'}),FAN.c));fan.castShadow=false;
 const gr=[];for(let i=1;i<7;i++)gr.push(wuv(new T.TorusGeometry(i*.042,.0022,5,30).rotateY(PI/2)));for(let i=0;i<4;i++)gr.push(cy(.003,.003,.56,0,0,0,5,i*PI/4,0));const gg=me(gr,mk('steel',null,{color:'#4b4a44'}),[4.235,2.02,1.95]);gg.castShadow=false;g.add(gg);
 // sky at the other end of the duct, or something lit like it
 O.sky=me(new T.CircleGeometry(.31,24).rotateY(-PI/2),new T.MeshBasicMaterial({color:'#000'}),[4.70,2.02,1.95],{cs:false});g.add(O.sky);
 // the corridor
 const co=group('corr'),L=[];for(let x=-7.8;x<14;x+=3.6)L.push([x+ .0,2.36,-1.35,x>2&&x<4?1.7:1.5,1]);O.corrL=L;const f=(a,m)=>{const q=me(paint(a,L,.006),basic(m,{fog:false}),null,{cs:false,rs:false});co.add(q);return q};
 f(bx(-9,-.05,-2.55,15,0,-.32,.5),'concf');f(bx(-9,2.5,-2.55,15,2.55,-.32,.5),'concc');f(bx(-9,0,-2.6,15,2.5,-2.55,.42),'conc');
 const wl=[[-9,2.75,0,2.5],[3.65,15,0,2.5],[2.75,3.65,2.06,2.5]].map(([a,b,c2,d])=>bx(a,c2,-.325,b,d,-.32,.42).applyMatrix4(new T.Matrix4()));f(mergeGeometries(wl),'conc');
 for(const x of[-9,14.95])f(bx(x,0,-2.55,x+.05,2.5,-.32,.5),'black');
 // doors down both sides. they have numbers
 const D=[];for(let i=0;i<6;i++)for(const s of[0,1]){const x=-7.2+i*3.6+(s?1.8:0);if(s&&Math.abs(x-3.2)<1)continue;const z=s?-.33:-2.545;D.push(bx(x-.42,.03,z-(s?.02:0),x+.42,2.02,z+(s?0:.02),.4),bx(x-.15,1.45,z-.03,x+.15,1.56,z+.03))}f(mergeGeometries(D),'steel');
 O.num=board(64,64,(x,w,h)=>{x.fillStyle='#b9b29a';x.fillRect(0,0,w,h);x.fillStyle='#16130e';x.font='700 54px Rockwell,Georgia,serif';x.textAlign='center';x.fillText('5',32,50)});{const pl=me(new T.PlaneGeometry(.16,.16),new T.MeshBasicMaterial({map:O.num.t,color:'#b5b0a2'}),[3.6,1.78,-2.515],{cs:false});co.add(pl)}
 O.tubes=me(L.map(l=>bx(l[0]-.5,2.38,-1.40,l[0]+.5,2.42,-1.30)),new T.MeshBasicMaterial({color:new T.Color(9,8.3,6.6)}),null,{cs:false,rs:false});co.add(O.tubes);
 return g}
// light levels. everything that shines asks here
export const Lv={lamp:0,fan:0,corr:0,amb:0,beam:0,rot:0,env:.5};const cw=new T.Color(),LAMPC=[1,.84,.60],FANC=[.74,.88,1.],CORC=[1,.93,.78];
export function cellLight(){const m=LM('cell'),a=Lv.lamp,f=Lv.fan,c=Lv.corr;m.L0.value.set(...LAMPC).multiplyScalar(a*m.k[0]*.98);m.L1.value.set(...FANC).multiplyScalar(f*m.k[1]*.62);m.L2.value.set(...CORC).multiplyScalar(c*m.k[2]);m.P2.value.set(3.2,1.9,-.9);G.lp.value.set(2.1,2.43,1.75);G.lon.value=1;
 lamp.position.set(2.1,2.43,1.75);lamp.color.setRGB(...LAMPC);lamp.intensity=4.38*a;hemi.color.setRGB(LAMPC[0]*a*.16+FANC[0]*f*.05+CORC[0]*c*.05+Lv.amb,LAMPC[1]*a*.16+FANC[1]*f*.05+CORC[1]*c*.05+Lv.amb,LAMPC[2]*a*.16+FANC[2]*f*.05+CORC[2]*c*.05+Lv.amb*1.1);hemi.groundColor.copy(hemi.color).multiplyScalar(.55);hemi.intensity=1;
 mk('glassl','cell').emissiveIntensity=a*26;sA.color.setRGB(...FANC);sA.intensity=f*72;gob[0].y=1;gob[0].p.set(...FAN.p);gob[0].c.set(...FAN.c);gob[0].a.set(Lv.rot,FAN.r,0,0);O.sky.material.color.setRGB(3.2*f,4.1*f,5*f);
 const v=vol[0];v.p.set(...FAN.p);v.d.set(FAN.to[0]-FAN.p[0],FAN.to[1]-FAN.p[1],FAN.to[2]-FAN.p[2]).normalize();v.c.set(...FANC).multiplyScalar(f*34);v.co=.965;v.ci=.975;v.f=.35;O.fan.rotation.x=-Lv.rot;scene.environmentIntensity=Lv.env*(a*.8+f*.25+c*.2)}
export function setCell(on){X.cell.visible=on;if(on){aim(sA,FAN.p,FAN.to);sA.angle=.26;sA.penumbra=.05;sA.shadow.camera.near=1.55;shadows(sA)}}
import {Wall} from './wall.js';
export function cellWall(){const w=O.wall=new Wall({w:1.3,h:1.3,lm:'cell',uv:O.cd});w.m.position.set(2.35,.70,3.5);w.m.rotation.y=PI;X.cell.add(w.m);return w}
