import{VALVE_POSITIONS,LEVELS}from'./config.js';
import{Input}from'./input.js';import{AudioFX}from'./audio.js';import{Player}from'./entities/player.js';import{Autoclave}from'./entities/autoclave.js';import{PhaseManager}from'./systems/phaseManager.js';import{circleHit}from'./systems/collision.js';import{drawScene}from'./ui.js';
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d'),input=new Input(canvas),audio=new AudioFX(),player=new Player(),auto=new Autoclave(),manager=new PhaseManager();
let roomState='HIGH FRICTION',hazard={x:150,y:300,vx:1,angle:0},notice='',noticeTime=0,last=performance.now(),spaceLatch=false,enterLatch=false,eLatch=false;
const phase=()=>manager.phase;
function say(t){notice=t;noticeTime=1.5}
function resetCycle(){auto.reset();roomState='HIGH FRICTION';player.x=480;player.y=320;hazard.x=120+(phase().levelIndex%3)*70;hazard.y=280+(phase().levelIndex%2)*65;hazard.vx=phase().levelIndex%2?-1:1}
function restart(){manager.restart();resetCycle();say('Level 1 · Cycle 1')}
function operate(){let best=0,dmin=Infinity;VALVE_POSITIONS.forEach((p,i)=>{const d=Math.hypot(player.x-p.x,player.y-p.y);if(d<dmin){dmin=d;best=i}});if(dmin<88){auto.rotate(best);audio.tone(300+auto.valves[best]*90,.08,'triangle');say(`Valve ${best+1}: ${auto.valves[best]}`)}else say('Move closer to a valve')}
function sterilize(){if(auto.calculate()===phase().target&&roomState===phase().requiredState){audio.tone(620,.15);audio.tone(880,.2);const oldLevel=phase().levelIndex;if(manager.next()){resetCycle();if(phase().levelIndex!==oldLevel)say(`LEVEL ${phase().levelIndex+1} UNLOCKED`);else say(`Cycle ${phase().id} cleared`)}else say('All 10 levels complete!')}else{audio.tone(130,.2,'sawtooth');say(`Not ready · pressure ${auto.calculate()}/${phase().target} · ${phase().requiredState}`)}}
function update(dt){if(noticeTime>0){noticeTime-=dt;if(noticeTime<=0)notice=''}
 if(manager.status!=='playing'){if(input.pressed('Enter')&&!enterLatch)restart();enterLatch=input.pressed('Enter');return}
 manager.time+=dt;if(manager.time>=phase().limit){manager.fail('The safe pressure window closed. Restart the expedition.');return}
 player.update(dt,input,roomState==='HIGH FRICTION');
 if(input.pressed('Digit1'))auto.selected=0;if(input.pressed('Digit2'))auto.selected=1;if(input.pressed('Digit3'))auto.selected=2;
 if(input.pressed('KeyE')&&!eLatch)operate();eLatch=input.pressed('KeyE');
 if(input.pressed('Space')&&!spaceLatch){roomState=roomState==='HIGH FRICTION'?'ZERO FRICTION':'HIGH FRICTION';audio.tone(220,.12);say(roomState)}spaceLatch=input.pressed('Space');
 if(input.pressed('Enter')&&!enterLatch)sterilize();enterLatch=input.pressed('Enter');
 if(input.consumeClick()){const p=input.pointer;let found=-1;VALVE_POSITIONS.forEach((v,i)=>{if(Math.hypot(p.x-v.x,p.y-v.y)<38)found=i});if(found>=0){auto.rotate(found);audio.tone(350,.08,'triangle');say(`Valve ${found+1} rotated`)}else if(p.x>385&&p.x<575&&p.y>245&&p.y<390)sterilize()}
 if(LEVELS[phase().levelIndex].hazards){hazard.x+=hazard.vx*phase().hazardSpeed*dt;hazard.y+=Math.sin(manager.time*1.8+phase().levelIndex)*18*dt;hazard.angle+=dt*(1.1+phase().levelIndex*.12);if(hazard.x<105||hazard.x>855)hazard.vx*=-1;if(circleHit(player,hazard,43)){manager.fail('A moon-tide eddy swept you off the safe route. Restart the expedition.');audio.tone(90,.35,'sawtooth')}}
}
function frame(now){const dt=Math.min(.033,(now-last)/1000);last=now;update(dt);drawScene(ctx,{player,auto,phase:{...phase(),time:manager.time,status:manager.status,message:manager.message},roomState,hazard:LEVELS[phase().levelIndex].hazards?hazard:null,message:notice});requestAnimationFrame(frame)}
document.getElementById('restartBtn').addEventListener('click',restart);document.getElementById('soundBtn').addEventListener('click',e=>{e.currentTarget.textContent=`Sound: ${audio.toggle()?'On':'Off'}`});restart();requestAnimationFrame(frame);
