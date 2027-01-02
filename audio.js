// everything you hear. the whole game hangs off this file
let SND={},VO={},DUR={};export const fetchSound=tick=>Promise.all([import('./snd.js').then(m=>{SND=m.default;tick?.()}),import('./vo.js').then(m=>{VO=m.default;DUR=m.DUR;tick?.()})]);
export const A={ready:false,full:false,vol:.8,zone:'',lis:{x:0,y:1.6,z:0,fx:0,fy:0,fz:-1},B:{},src:{},door:0,slot:0,hole:0,lid:0,cut:0,keep:[],fear:0,still:false,log:[]};
let AC,NB;const MV=1.5,LV=.72,R=Math.random,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const dec=(o,k,p='')=>{if(A.B[p+k])return Promise.resolve();const b=atob(o[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return AC.decodeAudioData(u.buffer).then(d=>{A.B[p+k]=d}).catch(()=>{})};
export const dur=k=>A.B['v:'+k]?.duration||DUR[k]||1.5;export const sdur=k=>A.B[k]?.duration||1;
const gn=(v,d)=>{const n=AC.createGain();n.gain.value=v;if(d)n.connect(d);return n},bq=(t,f,q,d,g)=>{const n=AC.createBiquadFilter();n.type=t;n.frequency.value=f;if(q)n.Q.value=q;if(g!==undefined)n.gain.value=g;if(d)n.connect(d);return n};
const shaper=(f,d)=>{const w=AC.createWaveShaper(),c=new Float32Array(2049);for(let i=0;i<2049;i++)c[i]=f(i/1024-1);w.curve=c;if(d)w.connect(d);return w};
const room=(t,k,damp)=>{const ir=AC.createBuffer(2,AC.sampleRate*t,AC.sampleRate);for(let ch=0;ch<2;ch++){const b=ir.getChannelData(ch);let y=0;for(let i=0;i<b.length;i++){const q=i/b.length;y+=((R()*2-1)-y)*(damp*(1-q*.7));b[i]=y*(1-q)**k*(i<900?i/900:1)}}const c=AC.createConvolver();c.buffer=ir;return c};
export function start(){if(AC){AC.resume();return A.load}
 try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch{return Promise.resolve()}
 A.ctx=AC;const out=A.out=gn(1,AC.destination);
 // worn tape: the pitch is never quite still
 const sl=bq('lowpass',12500,0,null),dl=AC.createDelay(.1);dl.delayTime.value=.012;const wg=A.wg=gn(.00022,dl.delayTime),fg=gn(.000025,dl.delayTime);const o1=AC.createOscillator();o1.frequency.value=.63;o1.connect(wg);o1.start();const o2=AC.createOscillator();o2.frequency.value=8.3;o2.connect(fg);o2.start();sl.connect(dl);dl.connect(out);
 const cp=AC.createDynamicsCompressor();cp.threshold.value=-15;cp.ratio.value=7;cp.attack.value=.004;cp.release.value=.26;const w2=shaper(x=>{const q=Math.abs(x);return Math.sign(x)*(q<.58?q:.58+.32*Math.tanh((q-.58)/.32))},sl);cp.connect(w2);A.master=gn(A.vol*MV,cp);
 const ws=shaper(x=>Math.tanh(x*1.4)/Math.tanh(1.4)*.97,out);A.loud=gn(A.vol*LV,ws);
 A.amb=gn(1,A.master);A.sfx=gn(1,A.master);A.vo=gn(1,A.master);
 A.rv=room(1.5,3.2,.5);const rg=A.rvG=gn(.55,A.master);A.rv.connect(rg);A.rvIn=gn(1,A.rv);
 // the little speaker over the door, and the one on the shelf
 const box=(hp,lp,pk,dr)=>{const i=gn(1),a=bq('highpass',hp,.8),b=bq('peaking',pk,1.2,null,9),c=bq('lowpass',lp,.9);const d=shaper(x=>Math.tanh(x*dr)/Math.tanh(dr)*.8);i.connect(a);a.connect(b);b.connect(d);d.connect(c);const p=pan();c.connect(p.in);return{in:i,p}};
 NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);{const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}
 A.spk=box(430,3300,1700,3.2);A.spk.p.set(3.2,2.33,0);A.spk.p.room='cell';A.mon=box(520,2700,1400,2.6);A.toy=box(600,3800,2000,2.4);/* held against one ear */{const i=gn(1),q=AC.createStereoPanner?.();if(q){q.pan.value=.62;i.connect(q);q.connect(A.vo)}else i.connect(A.vo);A.tel={in:i}}
 for(const w in A.lazy||{}){A[w].at=A.lazy[w][0];A[w].room=A.lazy[w][1]}
 const first=['L_crt','L_hiss','L_hum','L_deep','L_d1','L_reel','L_rew','blip','key','click','relay','degauss','static','cutoff','vin','vplay','vstop','bf0','bf1','L_breathK','L_breathP','fabric','sting','gst0','gst1','crunch','crk0','crk1','crk2','gasp','slot','slotc','skit0','skit1','veil','paperu','paperd','slap','knk','heart','deb1','bt0','bt1','bt2','bt3','bt4','L_d2','skit2','skit3','dose','bolts','dopen','dshut','bdrop','plank','scr0','L_rain','L_line','abeep','amach','dialt','dtmf','ringb','pick','hang','L_off','hngr','coat','creak','wood','page','toyc','rstop',...Object.keys(SND).filter(k=>/^(j_|h_|kn\d|kw\d|fv|pnd)/.test(k))];
 A.load=Promise.all([...first.map(k=>dec(SND,k)),...Object.keys(VO).filter(k=>/^([sgpt]\d|h0[123]|w0[24]|e1)/.test(k)).map(k=>dec(VO,k,'v:'))]).then(()=>{A.ready=true});
 A.all=A.load.then(async()=>{const l=[...Object.keys(SND).map(k=>[SND,k,'']),...Object.keys(VO).map(k=>[VO,k,'v:'])].filter(([,k,p])=>!A.B[p+k]);for(let i=0;i<l.length;i+=10)await Promise.all(l.slice(i,i+10).map(q=>dec(...q)));A.full=true});
 return A.load}
// ---- where a sound is, and what is in the way. rooms: cell corr tun home obs cav, * = nowhere in particular
function pan(){const p=AC.createPanner();p.panningModel='HRTF';p.refDistance=1.1;p.rolloffFactor=1;p.maxDistance=60;const f=bq('lowpass',16000,0,p);p.connect(A.sfx);const s=gn(.32);p.connect(s);s.connect(A.rvIn);return{in:f,f,p,s,set(x,y,z){if(p.positionX){p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z}else p.setPosition(x,y,z)}}}
const muff=r=>{const z=A.zone;if(!r||r==='*'||r===z)return[16000,1];const k=[z,r].sort().join();
 if(k==='cell,corr'||k==='corr,home'){const o=Math.max(A.door,A.slot*.45);return[500+o*9000,.50+.5*o]}
 if(k==='cell,tun'||k==='home,tun')return[700+A.hole*9000,.45+.5*A.hole];if(k==='home,obs')return[900,.6];return[420,.35]};
export function play(k,o={}){if(o.at&&!isFinite(o.at[0]+o.at[1]+o.at[2])){console.warn('where',k);o={...o,at:null}}
  // g gain, r rate, d delay, o offset, at [x,y,z], room, loud, wet, lp, bus, j jitter
 if(A.log.length<4000)A.log.push([A.now|0,k]);if(!AC||AC.state!=='running'||!A.B[k])return null;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=A.B[k];s.playbackRate.value=(o.r||1)*(1+(R()-.5)*(o.j??.05));g.gain.value=o.g??1;s.connect(g);let d;
 if(o.at){const p=pan(),[fq,am]=muff(o.room);p.set(...o.at);p.f.frequency.value=Math.min(fq,o.lp||16000);g.gain.value*=am;if(o.ref)p.p.refDistance=o.ref;d=p.in;s.onended=()=>setTimeout(()=>p.p.disconnect(),1800);g.pn=p}else d=o.loud?A.loud:o.bus||A.sfx;
 g.connect(d);if(o.wet){const w=gn(o.wet,A.rvIn);g.connect(w)}s.start(AC.currentTime+(o.d||0),o.o||0);return{s,g,p:g.pn,stop(t=.05){try{g.gain.setTargetAtTime(0,AC.currentTime,t);s.stop(AC.currentTime+t*6)}catch{}}}}
// ---- voices. via: 'spk' over the door, 'mon' the baby monitor, 'toy', or a place
let cur=[];export const hush=()=>{for(const c of cur)c?.stop(.02);cur=[]};
const VG=o=>o.via==='spk'?2.3:o.via==='mon'?1.5:o.via==='toy'?1.3:o.via==='tel'?1.05:1;const viaBus=o=>o.via?A[o.via]?.in:o.bus||A.vo;
export function voice(k,o={}){if(!AC)return null;const v=play('v:'+k,{j:0,...o,g:(o.g??1.15)*VG(o),bus:viaBus(o)});cur.push(v);if(cur.length>6)cur.shift();return v}
let NM=null;export const loadNames=()=>NM||(NM=import('./names.js').then(m=>m.default).catch(()=>({})));
// your name, said by something that has only ever seen it written down
export async function prepName(n){const N=await loadNames();A.nk=[];if(!AC)return;const u=n.toUpperCase().replace(/[^A-Z]/g,'');if(N[u]){await dec(N,u,'n:');A.nk=['n:'+u]}else for(const c of(u||'YOU').slice(0,10)){if(N['_'+c]){await dec(N,'_'+c,'n:');A.nk.push('n:_'+c)}}}
export const nameDur=(r=1)=>{let t=0;for(const k of A.nk||[])t+=(A.B[k]?.duration||.5)/r*(k[2]==='_'?.84:1);return t||.6};
export function sayName(o={}){let t=o.d||0;const r=o.r||1;for(const k of A.nk||[]){cur.push(play(k,{j:0,...o,g:(o.g??1.15)*VG(o),bus:viaBus(o),d:t}));t+=(A.B[k]?.duration||.5)/r*(k[2]==='_'?.84:1)}return t-(o.d||0)}
export const numKeys=n=>{n=Math.max(0,Math.min(999,Math.round(n)));const o=[];if(n>=100){o.push('n'+Math.floor(n/100),'nh');n%=100;if(n)o.push('na');else return o}if(n<=20)o.push('n'+n);else{o.push('n'+Math.floor(n/10)*10);if(n%10)o.push('n'+n%10)}return o};
// ---- loops
const D0={};export function loop(k,g,o={}){if(!(g>=0))g=0;const id=o.id||k;let e=A.src[id];if(!e){if(!AC||!A.B[k]){if(g>0&&A.B)(A.pend||={})[id]=[k,g,o];return null}if(g<=0)return null;const s=AC.createBufferSource();s.buffer=A.B[k];s.loop=true;const gg=gn(0),f=bq('lowpass',16000,0);s.connect(f);f.connect(gg);let p=null;if(o.at||o.pos){p=pan();gg.connect(p.in)}else gg.connect(A.amb);s.start(0,R()*Math.min(3,s.buffer.duration));e=A.src[id]={s,g:gg,f,p,want:0,t:.4,k}}
 if(A.pend?.[id])delete A.pend[id];e.want=g;e.t=o.t??.4;if(o.rate!==undefined&&isFinite(o.rate))e.s.playbackRate.setTargetAtTime(o.rate,AC.currentTime,o.rt||.3);const at=o.at||o.pos;if(at&&e.p&&isFinite(at[0]+at[1]+at[2])){e.p.set(...at);e.room=o.room}if(o.lp)e.lp=o.lp;return e}
export const stopLoops=(t=.3,keep=[])=>{for(const k in A.src)if(!keep.includes(k)){A.src[k].want=0;A.src[k].t=t}A.pend={}};
// silence is an instrument too
export const silence=(t,keep=[])=>{A.cut=t;A.keep=keep};
export function duck(t,back=1.4){if(!AC)return;const n=AC.currentTime,g=A.master.gain;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(.0001,n+.02);g.setValueAtTime(.0001,n+t);g.linearRampToValueAtTime(A.vol*MV,n+t+back)}
export const setVol=v=>{A.vol=v;if(AC){A.master.gain.cancelScheduledValues(0);A.master.gain.value=v*MV;A.loud.gain.value=v*LV}};
// the only things allowed to be loud
/* every one of these files starts 35ms late. skip it */
export function scare(k,o={}){A.sc=A.now;duck(o.len||1.2,o.back);hush();return play(k,{loud:1,j:0,g:1,o:.034,...o})}
export const calmFor=s=>A.now-(A.sc??-99)>s;
let sus=0;export const susp=on=>{sus=on;if(AC)on?AC.suspend():AC.resume()};
// browsers put the sound to sleep. wake it up again
export const wake=()=>{if(AC&&!sus&&AC.state!=='running')AC.resume()};
export const wow=(k,t=.4)=>AC&&A.wg.gain.setTargetAtTime(.00022*k,AC.currentTime,t);
export const wet=(k)=>AC&&A.rvG.gain.setTargetAtTime(k,AC.currentTime,.3);
A.now=0;export function tick(dt,L){A.now+=dt;if(!AC||AC.state!=='running')return;if(L)Object.assign(A.lis,L);const q=A.lis,t=AC.currentTime,l=AC.listener;
 if(l.positionX){l.positionX.value=q.x;l.positionY.value=q.y;l.positionZ.value=q.z;l.forwardX.value=q.fx;l.forwardY.value=q.fy;l.forwardZ.value=q.fz;l.upX.value=q.ux||0;l.upY.value=q.uy??1;l.upZ.value=q.uz||0}else{l.setPosition(q.x,q.y,q.z);l.setOrientation(q.fx,q.fy,q.fz,0,1,0)}
 if(A.pend)for(const id in A.pend){const[k,g,o]=A.pend[id];if(A.B[k]){delete A.pend[id];loop(k,g,o)}}
 if(A.cut>0)A.cut-=dt;for(const k in A.src){const e=A.src[k],c=A.cut>0&&!A.keep.includes(k);let g=e.want,f=16000;if(e.p){const m=muff(e.room);g*=m[1];f=m[0]}if(e.lp)f=Math.min(f,e.lp);e.g.gain.setTargetAtTime(c?0:g,t,c?.010:e.t);e.f.frequency.setTargetAtTime(f,t,.10)}
 for(const s of[A.spk,A.mon,A.toy])if(s.at){const m=muff(s.room);s.p.set(...s.at);s.p.f.frequency.value=m[0]}}
export const place=(w,at,room)=>{if(A[w]){A[w].at=at;A[w].room=room}else (A.lazy||={})[w]=[at,room]};
export const ac=()=>AC;
