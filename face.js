// what is under the veil
import {T,V3,scene} from './vhs.js';import {patch} from './mats.js';
let fm=null;export const faceMat=()=>fm||(fm=(()=>{const m=new T.MeshStandardMaterial({color:'#b5aa98',roughness:.56});patch(m,{key:'face',vp:'attribute vec3 aB;varying vec3 vB;',vb:'vB=aB;',
fp:`varying vec3 vB;float fh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(fh(i),fh(i+vec3(1,0,0)),f.x),mix(fh(i+vec3(0,1,0)),fh(i+vec3(1,1,0)),f.x),f.y),mix(mix(fh(i+vec3(0,0,1)),fh(i+vec3(1,0,1)),f.x),mix(fh(i+vec3(0,1,1)),fh(i+vec3(1,1,1)),f.x),f.y),f.z);}float wet=0.;`,
fc:`{vec3 b=vB+5.;float n=fn(b*55.)*.6+fn(b*140.)*.4,n2=fn(b*23.+7.);vec3 c=diffuseColor.rgb;c=mix(c,vec3(.34,.20,.22),smoothstep(.50,.78,n2)*.40);c=mix(c,vec3(.30,.32,.24),smoothstep(.55,.8,fn(b*31.+19.))*.35);c*=.74+.45*n;
float v=abs(fn(b*vec3(62.,50.,62.)+fn(b*40.)*2.2)-.5);c=mix(c,vec3(.12,.09,.16),smoothstep(.035,.006,v)*.5*smoothstep(1.76,1.90,vB.y));
vec3 e=vec3(abs(vB.x),vB.y,vB.z)-vec3(.030,1.867,.134);float d=length(e*vec3(1.,1.18,.72)+(n-.5)*.006);c*=mix(1.,.05,smoothstep(.036,.010,d));
float mx=abs(vB.x),my=vB.y-1.790-.030*smoothstep(.012,.075,mx)*mx/.06+(fn(b*120.)-.5)*.004;float s=smoothstep(.0055,.001,abs(my))*smoothstep(.070,.050,mx)*step(.08,vB.z)*step(.016,mx);float s2=smoothstep(.0030,.0008,mx+(fn(b*170.)-.5)*.003)*step(vB.y,1.776)*step(.06,vB.z);c=mix(c,vec3(.035,.006,.008),max(s,s2));
float m=smoothstep(.052,.012,length((vB-vec3(0.,1.786,.155))*vec3(.8,1.15,.8)+(n2-.5)*.014));c=mix(c,vec3(.075,.016,.018),m*.72);float ins=smoothstep(1.0,.80,length((vB-vec3(0.,1.795,.106))/vec3(.034,.036,.043)));c=mix(c,vec3(.040,.010,.010)*(.6+.8*n),ins);wet=max(max(m,ins),smoothstep(.03,.012,d)*.6);diffuseColor.rgb=c;}`,
fr:'roughnessFactor=mix(roughnessFactor,.16,clamp(wet,0.,1.));'});return m})());
// where every bit of skin was before he moved, so the marks stay put
export function restAttr(o){o.updateMatrixWorld(true);const inv=o.matrixWorld.clone().invert();o.traverse(q=>{if(!q.isSkinnedMesh||q.userData.mat!=='skin')return;const g=q.geometry;if(!g.attributes.aB){const n=g.attributes.position.count,a=new Float32Array(n*3),v=V3();for(let i=0;i<n;i++){v.fromBufferAttribute(g.attributes.position,i);q.applyBoneTransform(i,v);v.applyMatrix4(q.matrixWorld).applyMatrix4(inv);a[i*3]=v.x;a[i*3+1]=v.y;a[i*3+2]=v.z}g.setAttribute('aB',new T.BufferAttribute(a,3))}q.material=faceMat()})}
