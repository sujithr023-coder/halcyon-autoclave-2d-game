export class Input{
 constructor(canvas){this.keys=new Set();this.pointer={x:0,y:0,clicked:false};
  window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();this.keys.add(e.code);});
  window.addEventListener('keyup',e=>this.keys.delete(e.code));
  const pos=e=>{const r=canvas.getBoundingClientRect();this.pointer.x=(e.clientX-r.left)*canvas.width/r.width;this.pointer.y=(e.clientY-r.top)*canvas.height/r.height;};
  canvas.addEventListener('pointerdown',e=>{pos(e);this.pointer.clicked=true;});
  canvas.addEventListener('pointermove',pos);
  document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();this.keys.add(k);});const up=()=>this.keys.delete(k);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);});
 }
 pressed(k){return this.keys.has(k)}
 consumeClick(){const v=this.pointer.clicked;this.pointer.clicked=false;return v}
}
