import{VALVE_POSITIONS}from'../config.js';
export class Autoclave{
 constructor(){this.valves=[0,0,0];this.selected=0}
 rotate(i){this.valves[i]=(this.valves[i]+1)%4;this.selected=i}
 calculate(){return this.valves[0]+2*this.valves[1]+3*this.valves[2]}
 reset(){this.valves=[0,0,0]}
 draw(c){c.save();c.strokeStyle='#547b73';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(190,205);c.lineTo(480,315);c.lineTo(770,205);c.moveTo(480,315);c.lineTo(480,440);c.stroke();c.fillStyle='#183b3b';c.strokeStyle='#8ce0bd';c.lineWidth=4;c.beginPath();c.roundRect(390,245,180,140,18);c.fill();c.stroke();c.fillStyle='#d7f4e8';c.font='bold 14px monospace';c.textAlign='center';c.fillText('AUTOCLAVE',480,286);c.fillStyle='#f4c978';c.font='bold 28px monospace';c.fillText(String(this.calculate()),480,330);
 VALVE_POSITIONS.forEach((p,i)=>{c.save();c.translate(p.x,p.y);c.rotate(this.valves[i]*Math.PI/2);c.fillStyle=i===this.selected?'#f4c978':'#274e4a';c.strokeStyle='#b8e7d3';c.lineWidth=4;c.beginPath();c.arc(0,0,28,0,Math.PI*2);c.fill();c.stroke();c.strokeStyle='#e8f6ef';c.lineWidth=5;c.beginPath();c.moveTo(-19,0);c.lineTo(19,0);c.moveTo(0,-19);c.lineTo(0,19);c.stroke();c.restore();c.fillStyle='#b7d2c8';c.font='12px monospace';c.fillText(`VALVE ${i+1} · ${this.valves[i]}`,p.x,p.y+49)});c.restore()}
}
