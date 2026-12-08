import{PHASES}from'../config.js';
export class PhaseManager{
 constructor(){this.index=0;this.time=0;this.status='playing';this.message='Match the pressure and room state.'}
 get phase(){return PHASES[this.index]}
 next(){if(this.index<PHASES.length-1){this.index++;this.time=0;this.status='playing';this.message='New cycle started.';return true}this.status='won';this.message='All 10 levels and 20 cycles completed. The Halcyon Core is stable.';return false}
 fail(m){this.status='lost';this.message=m}
 restart(){this.index=0;this.time=0;this.status='playing';this.message='Match the pressure and room state.'}
}
