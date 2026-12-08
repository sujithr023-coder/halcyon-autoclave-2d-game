export const W=960,H=600,PLAYER_SPEED=220;
export const VALVE_POSITIONS=[{x:190,y:205},{x:770,y:205},{x:480,y:440}];
export const LEVELS=[
 {name:'SHELTERED COVE',subtitle:'Calibration pool',hazards:false,time:42},
 {name:'TIDELINE GALLERY',subtitle:'Gentle current',hazards:false,time:40},
 {name:'BRINE ARCHES',subtitle:'First eddy crossing',hazards:true,time:39},
 {name:'MOONGLASS BASIN',subtitle:'Twin current channels',hazards:true,time:37},
 {name:'SALTWIND CHAMBER',subtitle:'Cross-current pressure',hazards:true,time:36},
 {name:'DROWNED FOUNDRY',subtitle:'Narrow safe window',hazards:true,time:35},
 {name:'PEARL-SHALE VAULT',subtitle:'Rapid tide rotation',hazards:true,time:34},
 {name:'ABYSSAL KILN',subtitle:'High-pressure cycle',hazards:true,time:33},
 {name:'LUNAR BREAKWATER',subtitle:'Eddy convergence',hazards:true,time:32},
 {name:'HALCYON CORE',subtitle:'Final sterilization sequence',hazards:true,time:31}
];
// 20 phases: two distinct pressure puzzles per level.
const targets=[2,4,3,5,1,6,4,2,5,3,6,1,3,5,2,6,4,1,5,6];
export const PHASES=targets.map((target,i)=>({
 id:i+1,levelIndex:Math.floor(i/2),target,
 requiredState:i%2===0?'HIGH FRICTION':'ZERO FRICTION',
 limit:LEVELS[Math.floor(i/2)].time-(i%2)*2,
 hazardSpeed:45+Math.floor(i/2)*13+(i%2)*8
}));
