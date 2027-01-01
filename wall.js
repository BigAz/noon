// the wall, and what you do to it
import {T,V3,PI,R,cl,mix,hyp} from './vhs.js';
import {mk,LM,patch,DEF,rep,G} from './mats.js';
export const NX=76,NY=76; // cells
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)*2-1};
const fbm=(x,y)=>vn(x,y)*.6+vn(x*2.1+5,y*2.1)*.28+vn(x*4.3,y*4.3+9)*.14;
// one dig site. local space: x right, y up, z INTO the wall is negative (towards you is +z)
export class Wall{
 constructor(o){Object.assign(this,o);const{w,h,lm,uv}=o;this.T=o.thick||.42;this.d=new Float32Array((NX+1)*(NY+1));this.rough=new Float32Array((NX+1)*(NY+1));this.cem=new Float32Array((NX+1)*(NY+1));
  const g=this.g=new T.PlaneGeometry(w,h,NX,NY);const n=g.attributes.position.count,U=new Float32Array(n*2);this.ao=new Float32Array(n).fill(1);this.dp=new Float32Array(n);
  for(let i=0;i<n;i++){const u=g.attributes.position.getX(i)/w+.5,v=g.attributes.position.getY(i)/h+.5;/* corners of the lightmap island: 00,10,01,11 */const c=uv;U[i*2]=mix(mix(c[0][0],c[1][0],u),mix(c[2][0],c[3][0],u),v);U[i*2+1]=mix(mix(c[0][1],c[1][1],u),mix(c[2][1],c[3][1],u),v)}
  g.setAttribute('uv1',new T.BufferAttribute(U,2));g.setAttribute('aD',new T.BufferAttribute(this.dp,1).setUsage(T.DynamicDrawUsage));g.setAttribute('aO',new T.BufferAttribute(this.ao,1).setUsage(T.DynamicDrawUsage));g.setAttribute('aC',new T.BufferAttribute(this.cem,1).setUsage(T.DynamicDrawUsage));
  const d=DEF[o.mat||'conc'];const m=new T.MeshStandardMaterial({color:d.color,roughness:.95,map:rep(d.map[0],true,d.map[1]),normalMap:rep(o.nm||'conc_n',false,o.nm?d.map[1]:1/2.4)});if(!o.nm&&o.mat&&o.mat!=='conc')m.normalScale.setScalar(.12);
  this.un={brk:{value:rep('brk_c',true,1/1.2)},bkn:{value:rep('brk_n',false,1/1.2)},crk:{value:new T.Vector4(0,0,0,0)},ck:{value:0},ckA:{value:0},cs:{value:0}};
  patch(m,{lm,dirt:.7,key:'wall',un:this.un,vp:'attribute float aD,aO,aC;varying float vD,vO,vC;varying vec2 vQ;',vb:'vD=aD;vO=aO;vC=aC;vQ=position.xy;',
   fp:`varying float vD,vO,vC;varying vec2 vQ;uniform sampler2D brk,bkn;uniform vec4 crk;uniform float ck,ckA,cs;
float cH(float n){return fract(sin(n)*43758.5);}
float crack(vec2 q){vec2 d=q-crk.xy;float r=length(d);float a=0.;for(int i=0;i<5;i++){float fi=float(i);float an=cs+fi*1.257+.6*cH(cs+fi);vec2 u=vec2(cos(an),sin(an));float s=dot(d,u);float o=dot(d,vec2(-u.y,u.x));float l=ck*(.55+.6*cH(cs*2.+fi*3.));o+=.010*sin(s*90.+fi*4.+cs)+.006*sin(s*210.+cs*3.);float w=.0026*(1.-clamp(s/l,0.,1.))+.0006;a=max(a,step(0.,s)*step(s,l)*smoothstep(w,w*.35,abs(o)));}return a*ckA*smoothstep(ck*1.3,0.,r*.8);}`,
   fc:`if(vD>${this.T.toFixed(3)}-.006)discard;float inn=smoothstep(.0035,.012,vD);float sl=clamp(length(vec2(dFdx(vD),dFdy(vD)))/max(length(vec2(length(dFdx(vQ)),length(dFdy(vQ)))),1e-5)*.9-.45,0.,1.);vec3 bk=mix(texture2D(brk,vQ*.8333+.31).rgb,texture2D(brk,vec2((vQ.x-vQ.y)*.8333,vD*1.3+.2)).rgb,sl);bk*=mix(vec3(1.),vec3(.80,.72,.62),smoothstep(.10,.40,vD));diffuseColor.rgb=mix(diffuseColor.rgb,bk*1.05,inn);vec3 fc=vec3(.235,.225,.205)*(.85+.3*bk.r);diffuseColor.rgb=mix(diffuseColor.rgb,fc,vC);diffuseColor.rgb*=mix(1.,.06,crack(vQ));diffuseColor.rgb*=.22+.78*vO;`,
   fr:'roughnessFactor=mix(mix(roughnessFactor,1.,inn),.45,vC*.8);',fn:'{vec3 bn=texture2D(bkn,vQ*.8333+.31).xyz*2.-1.;vec3 nf=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)))*faceDirection;vec3 ng=normalize(mix(normalize(vNormal)*faceDirection,nf,.62));vec3 tx=normalize(dFdx(vViewPosition)+1e-5),ty=normalize(cross(ng,tx));normal=normalize(mix(normal,normalize(ng+(tx*bn.x+ty*bn.y)*.75),inn*(1.-vC*.7)));}',ex:'mix(.10,1.,vO*vO)'});
  this.m=new T.Mesh(g,m);this.m.receiveShadow=true;this.m.scale.set(1.006,1.006,1);this.m.castShadow=false;this.m.frustumCulled=false;this.cx=o.cx??0;this.cy=o.cy??-.12;this.hw=.31;this.hh=.27;this.hits=0;this.big=0;this.newCrack();this.update(0,0,99)}
 idx(i,j){return j*(NX+1)+i}
 at(x,y){const u=cl((x/this.w+.5)*NX,0,NX-.001),v=cl((.5-y/this.h)*NY,0,NY-.001),i=u|0,j=v|0;const a=mix(this.d[this.idx(i,j)],this.d[this.idx(i+1,j)],u-i),b=mix(this.d[this.idx(i,j+1)],this.d[this.idx(i+1,j+1)],u-i);return mix(a,b,v-j)}
 // how much of the way out is done. only the part you fit through counts
 prog(){let s=0,n=0;for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const x=(i/NX-.5)*this.w-this.cx,y=(.5-j/NY)*this.h-this.cy;const e=hyp(x/this.hw,y/this.hh);if(e<1){n++;s+=Math.min(1,this.d[this.idx(i,j)]/this.T)}}return s/n}
 inHole(x,y){return hyp((x-this.cx)/this.hw,(y-this.cy)/this.hh)}
 // knock a lump out. returns what came off
 hit(x,y,pw,big){const cx=x,cy=y,rad=(big?.108:.064)*(.85+R()*.35),dep=(big?.039:.018)*pw*(.8+R()*.4);const sides=4+(R()*3|0),ph=R()*7,nr=[];for(let k=0;k<sides;k++)nr.push([ph+k/sides*2*PI+(R()-.5)*.5,.55+R()*.5]);const lim=e=>this.T*(e<.96?1.02:cl(1.02-(e-.96)*2.0,0,1.02));
  let took=0;const u0=Math.floor((x-rad*1.4)/this.w*NX+NX/2),u1=Math.ceil((x+rad*1.4)/this.w*NX+NX/2),v0=Math.floor(NY/2-(y+rad*1.4)/this.h*NY),v1=Math.ceil(NY/2-(y-rad*1.4)/this.h*NY);const base=this.at(x,y);
  for(let j=Math.max(1,v0);j<=Math.min(NY-1,v1);j++)for(let i=Math.max(1,u0);i<=Math.min(NX-1,u1);i++){const px=(i/NX-.5)*this.w,py=(.5-j/NY)*this.h,dx=px-cx,dy=py-cy;let r=0;for(const[a,s]of nr)r=Math.max(r,(dx*Math.cos(a)+dy*Math.sin(a))/(rad*s));r=Math.max(r,hyp(dx,dy)/(rad*1.3));if(r>=1)continue;const k=this.idx(i,j),e=this.inHole(px,py),L=lim(e);const f=Math.min(1,(1-r)*1.7)*(1+.25*fbm(px*38,py*38));const want=Math.min(L,Math.max(this.d[k],Math.min(this.d[k]+dep*f*1.15,base+dep*f+ .02)));if(want>this.d[k]){took+=want-this.d[k];this.d[k]=want}this.cem[k]*=.0}
  this.hits++;if(big)this.big++;this.update(u0-2,v0-2,u1+2,v1+2);return took}
 update(a=0,b=0,c=NX,d=NY){const p=this.g.attributes.position;c=Math.min(NX,c);d=Math.min(NY,d);a=Math.max(0,a);b=Math.max(0,b);if(a===0&&b===0&&c===99)c=NX,d=NY;
  for(let j=b;j<=d;j++)for(let i=a;i<=c;i++){const k=this.idx(i,j),D=this.d[k],x=(i/NX-.5)*this.w,y=(.5-j/NY)*this.h;const r=D>.002?fbm(x*26+3,y*26)*.010*Math.min(1,D*30)+fbm(x*60,y*60+4)*.004*Math.min(1,D*30):0;p.setZ(k,-(D+r));const ed=D>.002&&i>0&&j>0&&i<NX&&j<NY?Math.min(1,D*20):0;p.setX(k,x+fbm(y*40,x*40+2)*.007*ed);p.setY(k,y+fbm(x*40+7,y*40)*.007*ed);this.dp[k]=D}
  // light does not get far into a hole
  const S=5;for(let j=Math.max(0,b-S);j<=Math.min(NY,d+S);j++)for(let i=Math.max(0,a-S);i<=Math.min(NX,c+S);i++){const k=this.idx(i,j),D=this.d[k];if(D<.002){this.ao[k]=1;continue}let s=0,n=0;for(const[dx,dy]of RING){const q=this.d[this.idx(cl(i+dx,0,NX),cl(j+dy,0,NY))];s+=cl(1-(D-q)*6.5/(.35+hyp(dx,dy)*.10));n++}this.ao[k]=cl(s/n*1.12-D*1.9,.02,1)}
  p.needsUpdate=true;for(const n of['aD','aO','aC'])this.g.attributes[n].needsUpdate=true;this.g.computeVertexNormals()}
 // a hairline that was not there before. hit it and more comes away
 newCrack(){let b=null;for(let t=0;t<30;t++){const a=R()*2*PI,r=Math.sqrt(R())*.92,x=this.cx+Math.cos(a)*r*this.hw,y=this.cy+Math.sin(a)*r*this.hh,s=this.at(x,y)+R()*.05;if(!b||s<b[2])b=[x,y,s]}this.cr={x:b[0],y:b[1]};this.un.crk.value.set(b[0],b[1],0,0);this.un.cs.value=R()*50;this.un.ckA.value=0;this.age=0}
 tick(dt){this.age+=dt;this.un.ckA.value=cl((this.age-.25)*1.6)*.95;this.un.ck.value=.030+.050*cl(this.age/1.2)}
 // fresh cement, still wet. k = how much of it he put back
 refill(k){for(let i=0;i<this.d.length;i++){const D=this.d[i];if(D>.004){const keep=D*(1-k);this.d[i]=keep+.004*hash(i,3);this.cem[i]=cl((D-this.d[i])*30)}}this.update();this.newCrack()}
 save(){return Array.from(this.d,v=>Math.round(v*500)).map((v,i,a)=>v).join()}
 load(s){const a=s.split(',');for(let i=0;i<this.d.length;i++)this.d[i]=(+a[i]||0)/500;this.update()}
}
const RING=[];for(const r of[1,2,4])for(let k=0;k<8;k++)RING.push([Math.round(Math.cos(k*PI/4)*r),Math.round(Math.sin(k*PI/4)*r)]);
