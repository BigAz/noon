// the camera, the tape and the television. everything you see has been through all three
import * as T from 'three';
export {T};export const PI=Math.PI,R=Math.random,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),hyp=Math.hypot,ease=k=>(k=cl(k))*k*(3-2*k),sst=(a,b,x)=>ease((x-a)/(b-a));
export const W=480,F=240,cv=document.getElementById('g');
export const ren=new T.WebGLRenderer({canvas:cv,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});ren.setPixelRatio(1);ren.toneMapping=T.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.shadowMap.autoUpdate=false;ren.autoClear=false;ren.info.autoReset=false;
const GL=ren.getContext(),HF=(GL.getExtension('EXT_color_buffer_float')||GL.getExtension('EXT_color_buffer_half_float'))?T.HalfFloatType:T.UnsignedByteType;
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(64,4/3,.03,60);cam.rotation.order='YXZ';
const rt=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false,...o});
const sc=rt(W,F,{type:HF,samples:4,depthBuffer:true});sc.depthTexture=new T.DepthTexture(W,F,T.UnsignedIntType);sc.depthTexture.minFilter=sc.depthTexture.magFilter=T.NearestFilter;
const dn=rt(64,32,{type:HF}),exA=[rt(1,1,{type:HF,minFilter:T.NearestFilter,magFilter:T.NearestFilter}),rt(1,1,{type:HF,minFilter:T.NearestFilter,magFilter:T.NearestFilter})],sm=rt(160,1,{type:HF}),ca=[rt(W,F),rt(W,F)],fl=[rt(W,F),rt(W,F)];
const RW=8,RH=6,ring=rt(RW*160,RH*120);
// what is written on the picture: by the camera (goes through the tape) and by the machine that is playing it (does not)
const canv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const t=new T.CanvasTexture(c);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.colorSpace=T.NoColorSpace;return{c,x,t}};
export const stamp=canv(640,480),osd=canv(640,480);
// what the camera thinks it can see, and hear
export const OS={mic:0,cov:1,red:0,micA:0,b:[0,1].map(()=>({x:.5,y:.5,s:.05,a:0,l:0}))};
const q=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const H='precision highp float;varying vec2 u;uniform float t;float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}\n';
const pass=(fs,un)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:H+fs,uniforms:{t:{value:0},...un},depthTest:false,depthWrite:false});
const v=x=>({value:x});
// what the fan does to the light, and what the slot in the door does to it. the walls and the dust both ask
export const GOB=`struct Gb{vec3 p;vec3 c;vec4 a;float y;};
float gobo(Gb g,vec3 P){ if(g.y<.5)return 1.;
 if(g.y<1.5){float k=(g.c.x-P.x)/(g.p.x-P.x);if(k<0.)return 1.;vec3 q=P+(g.p-P)*k-g.c;float r=length(q.yz);float a=atan(q.y,q.z)+g.a.x;float w=.06+.10*(1.-k);float b=smoothstep(-.35-w,-.35+w,cos(a*5.+r*5.));float gr=1.-.5*smoothstep(.55,1.,cos(r*150.));return smoothstep(g.a.y+.004,g.a.y-.012,r)*mix(1.,b,step(.05,r))*smoothstep(.045,.06,r)*gr;}
 float k=(g.c.z-P.z)/(g.p.z-P.z);if(k<0.)return 1.;vec3 q=P+(g.p-P)*k-g.c;float s=.012+g.a.w;return smoothstep(g.a.x+s,g.a.x-s,abs(q.x))*smoothstep(g.a.y+s,g.a.y-s,abs(q.y)+(1.-g.a.z)*g.a.y*2.*step(0.,1.));}
`;
const mkG=()=>({p:V3(0,0,0),c:V3(0,0,0),a:new T.Vector4(0,0,1,0),y:0});
export const gob=[mkG(),mkG(),mkG()]; // one per spot light
const Vl=()=>({p:V3(),d:V3(0,0,1),c:V3(),co:.9,ci:.95,f:0,g:0});
export const vol=[Vl(),Vl(),Vl()];
export const C={ // the knobs the game turns
 vL:6.5,key:.20,exMin:.25,exMax:9,pin:0,noise:1,lid:0,lidG:0,lidC:[.30,.035,.02],fade:0,fadeC:[0,0,0],white:0,track:0,wob:0,drop:.35,sat:1,warp:0,blue:0,rew:0,jam:0,inv:0,fog:.018,blur:0,zoom:0,tint:[1,1,1],roll:0,osdA:1,bend:1,soft:0,dim:0,noflash:false,lag:.34,pink:0};
const P_dn=pass('uniform sampler2D s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=min(texture2D(s,u+(vec2(float(i),float(j))-1.5)/vec2(256.,128.)).rgb,vec3(60.));gl_FragColor=vec4(c/16.,1.);}',{s:v(sc.texture)});
const P_ex=pass('uniform sampler2D s,pv;uniform float dt,key,mn,mx,first,pin;void main(){float a=0.,w=0.;for(int i=0;i<8;i++)for(int j=0;j<6;j++){vec2 p=(vec2(float(i),float(j))+.5)/vec2(8.,6.);float k=1.2-length(p-.5);a+=k*pow(max(dot(texture2D(s,p).rgb,vec3(.3,.6,.1)),1e-5),.5);w+=k;}a=pow(a/w,2.);float e=clamp(key/pow(a+.0006,.86),mn,mx);if(pin>0.)e=pin;float o=texture2D(pv,vec2(.5)).r;e=first>.5?e:mix(o,e,1.-exp(-dt*(e<o?3.2:.85)));gl_FragColor=vec4(e,a,0.,1.);}',{s:v(dn.texture),pv:v(null),dt:v(.016),key:v(.2),mn:v(.25),mx:v(9),first:v(1),pin:v(0)});
const P_sm=pass('uniform sampler2D s,ex;void main(){vec3 c=vec3(0.);float e=texture2D(ex,vec2(.5)).r;for(int i=0;i<24;i++){vec3 q=texture2D(s,vec2(u.x,(float(i)+.5)/24.)).rgb*e;c+=min(max(q-9.,0.),vec3(9.));}gl_FragColor=vec4(max(c/24.-.25,0.),1.);}',{s:v(sc.texture),ex:v(null)});
// ---- the camera: dust in the light, auto gain, a tired chip that smears and holds on to bright things
const P_ca=pass(GOB+`uniform sampler2D s,d,dn,ex,sm,lg,st;uniform mat4 iv;uniform vec3 cp,tint,lidC,fadeC;uniform float vL,fr,noise,lid,lidG,fog,vig,lag,zoom,blur,fade,white,dim,exMx,stA;
struct Vl{vec3 p;vec3 d;vec3 c;float co;float ci;float f;float g;};uniform Vl v[3];uniform Gb gb[3];
vec3 tone(vec3 x){x=max(x,0.);vec3 a=x*(1.+x*.10)/(1.+x*.86);return pow(clamp(a*1.04,0.,1.),vec3(.47));}
void main(){vec2 uu=u;if(zoom>0.)uu=(u-.5)*(1.-zoom)+.5;
 float e=texture2D(ex,vec2(.5)).r;vec3 c=texture2D(s,uu).rgb;
 if(blur>0.){vec3 b=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*2.4+h2(u*91.)*.6,r=sqrt((float(i)+.5)/12.)*blur;b+=texture2D(s,uu+vec2(cos(a),sin(a)*1.33)*r).rgb;}c=b/12.;}
 float z=texture2D(d,uu).r;vec4 wp=iv*vec4(uu*2.-1.,z*2.-1.,1.);vec3 P=wp.xyz/wp.w,rd=P-cp;float L=min(length(rd),vL);rd=normalize(rd);
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+floor(fract(t*.5)*64.)*vec2(5.588,3.17),vec2(.06711056,.00583715))));
 for(int k=0;k<3;k++){if(dot(v[k].c,vec3(1.))<1e-4)continue;vec3 a=vec3(0.);float st=L/14.;for(int i=0;i<14;i++){vec3 q=cp+rd*(float(i)+j)*st;vec3 l=q-v[k].p;float r=length(l);float cs=dot(l/r,v[k].d);float m=smoothstep(v[k].co,v[k].ci,cs)/(1.+r*r*v[k].f);if(m>.001){m*=gobo(gb[k],q);m*=.55+.9*n2(q.xy*2.6+vec2(t*.05,q.z*2.1-t*.07));float ph=.25+1.1*pow(max(0.,dot(rd,-l/r)),4.);a+=m*ph;}}c+=v[k].c*a*st*fog;}
 // halation
 vec3 gl=texture2D(dn,uu).rgb*.5+(texture2D(dn,uu+vec2(.03,.02)).rgb+texture2D(dn,uu+vec2(-.03,.02)).rgb+texture2D(dn,uu+vec2(.03,-.03)).rgb+texture2D(dn,uu+vec2(-.03,-.03)).rgb)*.125;
 c=c*e+max(gl*e-.55,0.)*.16;c+=texture2D(sm,vec2(uu.x,.5)).rgb*vec3(1.,.74,.88)*.22;
 // behind your own eyelids
 float ld=clamp(lid*1.25,0.,1.);if(ld>0.){float y=abs(u.y-.46+.05*cos(u.x*3.1))*2.;float ap=1.-ld;float m=smoothstep(ap+.10,ap-.10-.25*ld,y*(1.+.16*pow(abs(u.x-.5)*2.,2.)));if(ld>=.999)m=0.;vec3 sk=lidC*(.018+lidG*(.6+.6*n2(u*vec2(7.,5.)+t*.13)))*(.7+.5*n2(u*vec2(30.,4.)));c=mix(sk,c*(1.-ld*.35),m);}
 float vg=dot((u-.5)*vec2(1.,.86),(u-.5)*vec2(1.,.86));c*=1.-vig*vg*1.5;c*=tint*(1.-dim);
 // the gain comes up in the dark and brings things with it
 float gn=sqrt(clamp(e/exMx,0.,1.));float ns=(h2(floor(vec2(u.x*480.,u.y*240.))+fract(t*7.13)*311.)-.5),nb=(n2(vec2(u.x*150.,u.y*240.)+vec2(fract(t*3.7)*531.,fract(t*5.1)*77.))-.5);
 c=max(c,0.);vec3 y=tone(c*1.05+.0035);y+=(ns*.55+nb*.9)*noise*(.020+.105*gn)*(1.-.55*y);y+=vec3(.016,.010,.022)*gn*noise;
 y=mix(y,fadeC,fade);y=mix(y,vec3(1.),white);
 // tube lag
 vec3 o=texture2D(lg,u).rgb;y=mix(y,max(y,o-.035),lag*step(.12,max(o.r,max(o.g,o.b))));
 vec4 k=texture2D(st,u);y=mix(y,k.rgb/max(k.a,.001),k.a*stA);gl_FragColor=vec4(y,1.);}`,
 {s:v(sc.texture),d:v(sc.depthTexture),dn:v(dn.texture),ex:v(null),sm:v(sm.texture),lg:v(null),st:v(stamp.t),iv:v(new T.Matrix4()),cp:v(V3()),tint:v(V3(1,1,1)),lidC:v(V3(.3,.03,.02)),fadeC:v(V3()),vL:v(6.5),fr:v(0),noise:v(1),lid:v(0),lidG:v(0),fog:v(.05),vig:v(1),lag:v(.34),zoom:v(0),blur:v(0),fade:v(0),white:v(0),dim:v(0),exMx:v(9),stA:v(1),v:v(vol),gb:v(gob)});
// ---- the tape: brightness is soft, colour is softer and late, and the lines do not quite start in the same place
const P_tp=pass(`uniform sampler2D s,rg;uniform float par,track,wob,drop,sat,warp,blue,rew,jam,inv,rt,soft,pink;uniform vec2 rA;
vec3 src(vec2 p){p=clamp(p,0.,1.);if(rew>.5){vec2 c=vec2(mod(rA.x,8.),floor(rA.x/8.));return texture2D(rg,(c+clamp(p,.004,.996))/vec2(8.,6.)).rgb;}return texture2D(s,p).rgb;}
vec3 yiq(vec3 c){return vec3(dot(c,vec3(.299,.587,.114)),dot(c,vec3(.596,-.274,-.322)),dot(c,vec3(.211,-.523,.312)));}
void main(){float ln=floor(u.y*240.),tl=1.-u.y;vec2 p=u;float s1=fract(t*.917)*97.;
 // lines
 float x=(n1(ln*.9+s1*31.)-.5)*.0016+(n1(ln*.045+t*2.3)-.5)*.0030*(1.+wob*6.);
 x+=wob*.05*(n1(ln*.02+t*5.)-.5)+warp*.10*sin(u.y*9.+t*3.)*n1(ln*.03+t*4.);
 // the band that crawls
 float tb=0.;if(track>0.){float by=fract(.13*t+.35*n1(t*.21));float d=abs(tl-by);d=min(d,1.-d);tb=smoothstep(.055+.10*track,0.,d)*track;x+=tb*(n1(ln*.7+t*40.)-.35)*.10;}
 if(rew>.5){float b=0.;for(int i=0;i<4;i++){float by=fract(float(i)*.27+t*(.55+.1*float(i)));float d=abs(tl-by);b=max(b,smoothstep(.050,.012,d));}tb=max(tb,b);x+=b*(n1(ln*.5+t*60.)-.5)*.35+sin(tl*16.+t*30.)*.006;p.y+=(n1(t*19.)-.5)*.02;}
 // head switching at the foot of the picture
 float hs=smoothstep(.030,.012,u.y);x+=hs*(.035+.05*n1(t*9.)+.02*n1(ln+t*50.));
 if(jam>0.){x+=jam*(n1(ln*.3+floor(t*24.)*7.)-.5)*.5*step(.45,n1(floor(ln/9.)+floor(t*17.)*3.));p.y=fract(p.y+jam*floor(n1(floor(t*8.))*3.)*.17);}
 p.x+=x;vec2 px=vec2(1./480.,1./240.);
 float y0=yiq(src(p)).x,y1=yiq(src(p-vec2(px.x*1.3,0.))).x,y2=yiq(src(p+vec2(px.x*1.3,0.))).x,y3=yiq(src(p-vec2(px.x*3.2,0.))).x,y4=yiq(src(p+vec2(px.x*3.,0.))).x,y5=yiq(src(p-vec2(px.x*6.,0.))).x;
 float lo=(y0*1.2+y1+y2)/3.2,wd=(y3+y4+lo)/3.;float Y=mix(lo,wd,soft)+(lo-wd)*.95+(lo-y5)*.10; // ringing and a ghost on the right
 vec2 ch=vec2(0.);float wt=0.;for(int i=-4;i<=5;i++){float f=float(i);float k=exp(-f*f*.055);vec3 q=yiq(src(p+vec2((f*3.4-4.5)*px.x,px.y*(1.5+mod(ln,2.)))));ch+=q.yz*k;wt+=k;}ch/=wt;
 ch*=1.12*sat;float cn=n2(vec2(u.x*26.,ln*.33)+vec2(floor(t*29.97)*3.1,0.))-.5,cm=n2(vec2(u.x*19.+9.,ln*.27)+vec2(floor(t*29.97)*5.3,0.))-.5;ch+=vec2(cn,cm)*(.040+.05*tb);
 float a=(n1(ln*.03+t*.7)-.5)*.10;ch=mat2(cos(a),-sin(a),sin(a),cos(a))*ch;ch=mix(ch,vec2(.10,.13)*Y,pink);
 // hiss you can see
 float g=n2(vec2(u.x*210.+fract(t*13.1)*911.,ln+fract(t*3.3)*57.))-.5;Y+=g*.050*(1.1-Y);
 // dropouts
 float lk=h2(vec2(ln,floor(t*30.)+par*.5)),lx=h2(vec2(ln*1.7,floor(t*30.)));float dr=step(1.-(.0012+.004*drop+.10*tb),lk);float seg=smoothstep(0.,.004,u.x-lx)*smoothstep(lx+.05+.22*h1(lk*99.),lx,u.x);Y=mix(Y,.95,dr*seg*.8);
 if(tb>0.){float w=n2(vec2(u.x*60.+t*300.,ln*1.3+t*50.));float w2=n2(vec2(u.x*8.+t*90.,ln*.9));Y=mix(Y,w*.9,tb*smoothstep(.42,.75,w2+.18*tb));ch*=1.-tb*.8;}
 if(hs>0.){float w=h2(vec2(floor(u.x*240.),ln+floor(t*60.)));Y=mix(Y,w*.75,hs*.55);ch*=1.-hs;}
 if(rew>.5){ch*=.35;Y=Y*.95+.03;}
 Y=Y*.94+.022;vec3 c=vec3(Y+.956*ch.x+.621*ch.y,Y-.272*ch.x-.647*ch.y,Y-1.106*ch.x+1.703*ch.y);
 if(inv>0.)c=mix(c,1.-c,inv);vec3 bl=vec3(.035,.055,.62)+g*.03;c=mix(c,bl,blue);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`,
 {s:v(null),rg:v(ring.texture),par:v(0),track:v(0),wob:v(0),drop:v(.35),sat:v(1),warp:v(0),blue:v(0),rew:v(0),jam:v(0),inv:v(0),rt:v(0),soft:v(0),pink:v(0),rA:v(new T.Vector2())});
const P_cp=pass('uniform sampler2D s;void main(){gl_FragColor=texture2D(s,u);}',{s:v(null)});
// ---- the television
const P_fn=pass(`uniform sampler2D a,b,o;uniform float par,roll,bend,osA;uniform vec2 rs;uniform vec4 mc,bk[2];uniform vec2 bl;
/* the corners it puts round things it has noticed */
float brc(vec2 p,vec4 b,float g){vec2 d=abs(p-b.xy)*vec2(640.,480.);float h=b.z*640.,L=max(5.,h*.34),t=1.1+g;vec2 e=abs(d-h);float v=step(e.x,t)*step(h-L-g,d.y)*step(d.y,h+t),w=step(e.y,t)*step(h-L-g,d.x)*step(d.x,h+t);return max(v,w);}
vec3 ln(vec2 p){p.y=fract(p.y+roll);float l=p.y*480.;float i=floor(l);float f=fract(l)-.5;float od=mod(i,2.);/* weave: one field on the even lines, one on the odd */
 float j=(floor(i/2.)+.5)/240.;vec3 A=texture2D(a,vec2(p.x,j)).rgb,B=texture2D(b,vec2(p.x,j)).rgb;vec3 me=od>.5?A:B;vec2 q=vec2(p.x,p.y);vec3 bl=(texture2D(a,q+vec2(0.,-.25/240.)).rgb+texture2D(b,q+vec2(0.,.25/240.)).rgb)*.5;float be=exp(-f*f*3.2);return mix(bl,me,.58)*mix(1.,be*1.18,.30);}
void main(){vec2 p=u-.5;float r2=dot(p,p);p*=1.+bend*r2*.055;p+=.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec3 c=vec3(ln(p-vec2(.0006,0.)).r,ln(p).g,ln(p+vec2(.0007,0.)).b);
 vec3 g=vec3(0.);for(int i=0;i<8;i++){float an=float(i)*.785+.3;vec2 kk=vec2(cos(an),sin(an)*1.33)*.018;g+=texture2D(b,p+kk).rgb;}g/=8.;c+=g*g*.13;
 vec4 k=texture2D(o,p),k2=texture2D(o,p-vec2(.0022,0.)),k3=texture2D(o,p+vec2(.0018,0.));float ka=max(k.a,max(k2.a,k3.a)*.75)*osA;vec3 kc=vec3(k2.r,k.g,k3.b);c=mix(c*(1.-ka*.0),kc+c*.06,ka);
 for(int i=0;i<2;i++){vec4 q=bk[i];if(q.w>.01){float lk=i==0?bl.x:bl.y;vec3 bc=mix(vec3(.94,.95,.86),vec3(1.,.86,.38),lk);c=mix(c,c*.25,brc(p,q,1.3)*q.w*.7);c=mix(c,bc,brc(p,q,0.)*q.w);}}
 if(mc.w>.01){vec2 m=vec2((p.x*640.-470.)/126.,((1.-p.y)*480.-78.)/13.);if(m.x>-.02&&m.x<1.02&&m.y>-.6&&m.y<1.6){float i=floor(m.x*18.),f=fract(m.x*18.),in_=step(0.,m.x)*step(m.x,1.)*step(0.,m.y)*step(m.y,1.);float on=step(i+.6,mc.x*18.),ov=step(mc.y,(i+.5)/18.);vec3 q=mix(vec3(.90,.92,.84),vec3(1.,.20,.10),ov);c=mix(c,c*.35,in_*.75*mc.w);c=mix(c,q*mix(.20,1.,on),in_*step(f,.70)*mc.w*mix(.55,1.,on));float l=step(abs(m.x-mc.y)*126.,1.5);c=mix(c,mix(vec3(1.,.84,.36),vec3(1.,.2,.1),mc.z),l*mc.w);}}
 if(rs.x>900.){float m=mod(floor(gl_FragCoord.x),3.);vec3 ms=m<.5?vec3(1.10,.95,.95):m<1.5?vec3(.95,1.10,.95):vec3(.95,.95,1.10);c*=ms;}
 c*=1.-.55*pow(r2*1.9,1.7);vec2 e=smoothstep(vec2(0.),vec2(.006),p)*smoothstep(vec2(0.),vec2(.006),1.-p);c*=e.x*e.y;c+=(h2(gl_FragCoord.xy+t)-.5)/255.;gl_FragColor=vec4(c*1.05,1.);}`,{a:v(fl[0].texture),b:v(fl[1].texture),o:v(osd.t),mc:v(new T.Vector4()),bk:v([new T.Vector4(),new T.Vector4()]),bl:v(new T.Vector2()),par:v(0),roll:v(0),bend:v(1),osA:v(1),rs:v(new T.Vector2(960,720))});
const run=(m,t)=>{q.material=m;ren.setRenderTarget(t);ren.render(qs,qc)};
let n=0,now=0,cap=0,head=0,full=0,first=1,last=0;const jit=new T.Matrix4(),vp=new T.Matrix4();
export const pre=new Set();export let calls=0;
export function size(w,h){ren.setSize(w,h,false);P_fn.uniforms.rs.value.set(w,h)}
export function render(dt,o={}){const c=o.cam||cam,k=n&1;n++;now+=dt;const tt=now%1000,U=m=>m.uniforms;ren.info.reset();
 if(!C.rew&&!o.flat){for(const f of pre)f();c.updateMatrixWorld();c.updateProjectionMatrix();vp.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);U(P_ca).iv.value.copy(vp).invert();c.getWorldPosition(U(P_ca).cp.value);c.projectionMatrix.elements[9]+=(k?-1:1)/480;c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  ren.setRenderTarget(sc);ren.setClearColor(scene.background||0,1);ren.clear(true,true,false);ren.render(scene,c);calls=ren.info.render.calls;run(P_dn,dn);
  let u=U(P_ex);u.pv.value=exA[k^1].texture;u.dt.value=dt;u.key.value=C.key;u.mn.value=C.exMin;u.mx.value=C.exMax;u.first.value=first;u.pin.value=C.pin;run(P_ex,exA[k]);first=0;U(P_sm).ex.value=exA[k].texture;run(P_sm,sm);
  u=U(P_ca);u.ex.value=exA[k].texture;u.lg.value=ca[last].texture;u.t.value=tt;u.noise.value=C.noise;u.lid.value=C.lid;u.lidG.value=C.lidG;u.lidC.value.set(...C.lidC);u.fog.value=C.fog;u.vL.value=C.vL;u.lag.value=C.lag;u.zoom.value=C.zoom;u.blur.value=C.blur;u.fade.value=C.fade;u.fadeC.value.set(...C.fadeC);u.white.value=C.white;u.dim.value=C.dim;u.exMx.value=C.exMax;u.tint.value.set(...C.tint);last^=1;run(P_ca,ca[last])}
 const u=U(P_tp);u.s.value=ca[last].texture;u.t.value=tt;u.par.value=k;for(const i of['track','wob','drop','sat','warp','blue','jam','inv','soft','pink'])u[i].value=C[i];u.rew.value=C.rew?1:0;
 if(C.rew){C.rp=(C.rp||0)+dt*C.rs;const m=Math.min(full,RW*RH);if(!m||C.rp>=m-1)C.rdone=true;u.rA.value.x=((head-1-Math.floor(Math.min(C.rp,Math.max(0,m-1))))%(RW*RH)+RW*RH)%(RW*RH)}
 run(P_tp,fl[k]);
 if(!C.rew&&!o.flat&&!C.norec&&(cap-=dt)<0){cap=.30;U(P_cp).s.value=ca[last].texture;const x=head%RW,y=Math.floor(head/RW)%RH;ring.viewport.set(x*160,y*120,160,120);run(P_cp,ring);head=(head+1)%(RW*RH);full++}
 const f=U(P_fn);f.par.value=k;f.t.value=tt;f.roll.value=C.roll;f.bend.value=C.bend;f.osA.value=C.osdA;const ok=C.rew?0:1;f.mc.value.set(OS.mic,OS.cov,OS.red,OS.micA*ok);for(let i=0;i<2;i++){const b=OS.b[i];f.bk.value[i].set(b.x,b.y,b.s,b.a*ok)}f.bl.value.set(OS.b[0].l,OS.b[1].l);run(P_fn,null)}
export const rewindStart=(sp=14)=>{C.rew=1;C.rp=0;C.rs=sp;C.rdone=false};export const rewindStop=()=>{C.rew=0;full=0};
// an old laptop should still be able to play the tape
export const quality=l=>{sc.samples=l>1?0:2;sc.dispose()};
export const resetExposure=()=>{first=1};
export const clearRing=()=>{full=0};
// show the machine everything there is, once, before anybody is watching. nothing may stop to think when it matters
export async function warm(tick,draw){const L=[];scene.traverse(o=>{L.push([o,o.visible,o.frustumCulled,o.count]);o.visible=true;o.frustumCulled=false;if(o.isInstancedMesh&&!o.count)o.count=1});ren.setRenderTarget(sc);ren.compile(scene,cam);ren.setRenderTarget(null);const P=ren.info.programs,t0=performance.now();
 for(;;){let n=0;for(const p of P)if(p.isReady())n++;tick(n/Math.max(1,P.length));if(n>=P.length||performance.now()-t0>45000)break;await new Promise(r=>setTimeout(r,40))}
 const nr=C.norec;C.norec=false;/* the shadows are built one way straight after the lamp has been drawn, and another way when it has not */for(let i=0;i<3;i++){draw(i);render(.016);await new Promise(r=>setTimeout(r,0))}
 /* and differently again for people and for things, painted or plain, whichever happens to come first */for(const j of[1,0])for(const[sk,mp]of[[0,1],[1,1],[0,0],[1,0]]){for(const[o]of L)if(o.isMesh)o.visible=!!o.castShadow&&!!o.isSkinnedMesh===!!sk&&!!o.material.map===!!mp;draw(j);render(.016)}C.norec=nr;full=0;for(const[o,v,f,c]of L){o.visible=v;o.frustumCulled=f;if(o.isInstancedMesh)o.count=c}first=1;tick(1)}
