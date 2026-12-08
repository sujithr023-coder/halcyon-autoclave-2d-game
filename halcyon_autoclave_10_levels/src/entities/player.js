import{PLAYER_SPEED,W,H}from'../config.js';
export class Player{
 constructor(){this.x=480;this.y=320;this.r=14}
 update(dt,input,slow){let dx=(input.pressed('ArrowRight')||input.pressed('KeyD')?1:0)-(input.pressed('ArrowLeft')||input.pressed('KeyA')?1:0),dy=(input.pressed('ArrowDown')||input.pressed('KeyS')?1:0)-(input.pressed('ArrowUp')||input.pressed('KeyW')?1:0),n=Math.hypot(dx,dy)||1,s=PLAYER_SPEED*(slow?.72:1);this.x=Math.max(54,Math.min(W-54,this.x+dx/n*s*dt));this.y=Math.max(115,Math.min(H-55,this.y+dy/n*s*dt))}
 draw(c){c.save();c.translate(this.x,this.y);c.shadowColor='#8ce0bd';c.shadowBlur=18;c.fillStyle='#8ce0bd';c.beginPath();c.arc(0,0,this.r,0,Math.PI*2);c.fill();c.shadowBlur=0;c.fillStyle='#12302b';c.beginPath();c.arc(4,-3,3,0,Math.PI*2);c.fill();c.restore()}
}
