export class AudioFX{
 constructor(){this.enabled=true;this.ctx=null}
 tone(freq=440,duration=.09,type='sine'){if(!this.enabled)return;try{this.ctx??=new(window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.06,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration)}catch{}}
 toggle(){this.enabled=!this.enabled;return this.enabled}
}
