// somebody has left the door open
import {C,cam,PI,R,cl,mix,ease,hyp} from './vhs.js';
import {O} from './world.js';import {play,loop,silence,scare,voice,dur} from './audio.js';
import {P,clk,wait,until,go,each,over,item,act,say,sub,cue,hud,touch,hint} from './game.js';
import {FP} from './fp.js';import {W} from './cell.js';
import * as RU from './run.js';import {rush,bendOver,crack,lampsUp} from './sprint.js';
const DR=[3.2,1.1,0],N=8,wrap=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
const room=on=>{W.far=on;RU.lampsOff();if(on)RU.place(3.2,2.30);else{RU.nobody();RU.place();O.hall.visible=false}};
// 0: you got it shut. or what happened instead
export async function shutDoor(SP){W.hold=1;W.nodig=1;W.story=[''];act.held=false;FP.sw=0;silence(1.3);W.fanK=9;W.fanW=0;W.lampK=9;W.lampW=.20;play('cutoff',{g:.6});cue('EVERYTHING STOPS');await wait(1.9);
 play('bolts',{g:.9,at:[2.9,1.1,0],room:'cell',r:.8});await wait(1.5);room(1);play('creak',{g:.9,at:DR,room:'cell',r:.75});W.doorK=1.2;W.doorW=.95;W.corrW=0;W.doorSolid=0;cue('THE DOOR IS OPEN');loop('L_hall',.34,{t:1.5});await wait(2.0);
 // it is a long way off, and it is her voice
 voice('w09',{at:[3.2,1.5,-8],room:'*',ref:2.4,g:1.7,lp:3200});sub("It's me.",1.8);await wait(1.3);W.story=['SHUT THE DOOR',DR];
 let on=0;item('shut',{p:[3.2,1.1,.05],r:.6,d:2.0,pri:.6,l:'SHUT THE DOOR',when:()=>P.mode==='walk'&&!P.busy,on:()=>{on=1}});const t0=clk.t;let called=0;
 while(!on&&clk.t-t0<19){await wait(.1);if(P.mode==='walk'&&hyp(P.x-3.2,P.z-.7)<.62)on=1;if(clk.t-t0>9&&!called){called=1;voice('p01',{at:[3.2,1.5,-6],room:'*',ref:2.4,g:1.7,lp:3200});sub("Hey, Bug. It's me.",2.2)}}item('shut');W.story=[''];
 if(!on){/* so she came to see why */W.lampK=30;W.lampW=0;silence(.5);await wait(.5);for(let i=0;i<13;i++){play('hs'+(R()*4|0),{g:1.3,at:[3.2+.3*(i%2?1:-1),.1,-12+i*.95],room:'*',ref:2.4});await wait(.115)}room(0);loop('L_hall',0,{t:.05});W.doorW=.95;W.doorSolid=1;return'in'}
 // ---- the length of it
 P.busy=1;P.lookK=0;FP.vis=false;{const x0=P.x,z0=P.z,h0=P.h,y0=P.yaw,p0=P.pitch,d=wrap(0-y0);await over(.7,k=>{const e=ease(k);P.x=mix(x0,3.2,e);P.z=mix(z0,1.02,e);P.h=mix(h0,1.50,e);P.yaw=y0+d*e;P.pitch=mix(p0,-.012,e);P.fov=mix(64,48,e)})}
 const w=RU.st.w;RU.girlStand();let zm=40,n=0,shut=0,jam=0,lp=-1;each('zm',dt=>{if(!RU.st.run)P.fov=mix(P.fov,zm,1-Math.exp(-dt*3))});await lampsUp(5);await wait(.45);await lampsUp(4);await wait(.80);
 // it is heavy
 let tx=touch.on?'TAP  PUSH IT SHUT':'CLICK  PUSH IT SHUT';const push=()=>{if(shut||clk.t-lp<.14)return true;lp=clk.t;const fr=RU.st.run;/* it sticks. it always did */if(n<3||fr)n++;else jam=1;W.doorK=15;W.doorW=n<=3?.95-.075*n-(n===3&&jam?.01*R():0):.725*(1-(n-3)/(N-3));P.shake=Math.max(P.shake,.28);play('dpush'+(n%2),{g:.8,at:DR,room:'*',ref:1.2,r:.92+.03*n+.06*R()});if(jam===1&&n===3){jam=2;tx='IT IS STUCK. KEEP PUSHING.'}if(n>=N){shut=1;W.doorK=34;W.doorW=0;play('dshut',{g:1.7,at:DR,room:'*',ref:1.4});P.shake=.5;each('psh');P.prompt='';W.story=['']}return true};
 act.click=push;const k0=act.key;act.key=c=>['KeyE','Enter','Space'].includes(c)?push():false;each('psh',dt=>{P.prompt=tx;/* it does not want to */if(n>3)W.doorW=Math.min(.95,W.doorW+dt*.05)});W.story=['SHUT THE DOOR',DR];
 crack(0);w.nz=.95;w.nx=.1;await wait(.34);crack(2);w.nz=.5;w.ny=1.6;await wait(.28);crack(4);w.ny=3.10;w.nz=.10;await wait(.42);zm=34;await lampsUp(3);go(lampsUp(2,1,0));await bendOver(.62);await wait(.22);
 const r=await rush({keep:1,gap:.05,stop:()=>shut,wall:2.55,on:[[.27,-.24,-.42],[.172,.006,-.250]],fall:'fallb'});
 each('psh');each('zm');P.prompt='';act.click=null;act.key=k0;W.story=[''];loop('L_hall',0,{t:.05});
 if(r!=='shut'){room(0);W.doorW=.95;W.doorSolid=1;return'rush'}
 // ---- three times. and then she stops
 W.lampK=6;W.lampW=.09;W.gap=1.1;C.exMax=3;const hit=(g,k)=>{scare('h_door',{g,len:.5,back:.3,j:.06});/* the lamp jumps when she hits it. so does the door */W.door=k*1.35;W.doorK=8;W.doorW=0;W.lamp=.75+.55*g;W.corr=1;P.shake=Math.max(P.shake,g)};room(0);W.door=0;hit(1,.13);const z1=P.z,f1=P.fov;loop('L_breathP',.5,{t:.05,rate:1.15});await over(.30,k=>{const e=ease(k);P.z=mix(z1,2.05,e);P.h=mix(1.5,.95,e);P.pitch=mix(P.pitch,-.055,.3);P.yaw=mix(P.yaw,0,.3);P.fov=mix(f1,64,e)});await wait(.28);hit(.85,.10);await wait(.44);hit(.75,.08);await wait(.36);hit(.9,.12);W.doorSolid=1;silence(1.5,['L_breathP']);await wait(1.9);loop('L_breathP',.16,{t:2,rate:.85});
 /* you can see where it is standing */let fs=0;each('gp',()=>{O.gapU.a.value=-.15+fs;O.gapU.b.value=.13+fs});play('bolts',{g:.9,at:[2.9,1.1,0],room:'cell'});await wait(1.3);play('scr0',{g:1.2,at:[3.2,1.0,-.06],room:'*',ref:.9,r:.8});await wait(1.9);
 // as if nothing had happened
 voice('w11',{at:[3.2,1.42,-.10],room:'*',ref:.9,g:1.7,lp:2600});sub('Okay?',1.5);await wait(2.3);sub("She didn't knock. Amy would have knocked.",3.6);await wait(1.1);go(over(.5,k=>{fs=.9*k}).then(()=>each('gp')));for(let i=0;i<12;i++){play('ft'+(R()*3|0),{g:.9*(1-i/16),at:[3.2,.05,-.6-i*1.0],room:'*',ref:1.6,r:1.1,lp:2200});await wait(.13)}await wait(1.3);
 {const h1=P.h;await over(.8,k=>{P.h=mix(h1,1.6,ease(k))})}P.H=1.6;loop('L_breathP',0,{t:2});P.fov=64;FP.vis=true;P.lookK=undefined;P.busy=0;C.exMax=9;W.lampK=1.5;W.lampW=.3;play('click',{g:.3});go(say('u14',SP));await wait(1.0);W.nodig=0;W.hold=0;W.story=null;return 0}
