(function(root){
 "use strict";
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const distances=[12,20,30],gravity=9.81;
 function score(x,y){const r=Math.hypot(x,y);return r>1?0:r<=.15?10:r<=.35?8:r<=.58?6:r<=.8?4:2;}
 function create(){
  const s={phase:"ready",time:0,held:0,aimX:0,aimY:0,distance:12,windEnabled:false,wind:0,shots:[],total:0,flight:null,paused:false};
  function aim(){const amplitude=.012+.055*Math.exp(-s.held*4)+Math.max(0,s.held-1.6)*.06;return {x:s.aimX+Math.sin(s.time*4.7)*amplitude,y:s.aimY+Math.cos(s.time*3.9)*amplitude};}
  function begin(){if(s.phase==="ready"&&!s.paused){s.phase="drawing";s.held=0;}}
  function cancel(){if(s.phase==="drawing"){s.phase="ready";s.held=0;}}
  function release(){
   if(s.phase!=="drawing"||s.paused)return false;
   if(s.held<.12){cancel();return false;}
   const p=clamp(s.held/.9,0,1),speed=12+30*p,T=s.distance/speed,a=aim();
   // Sight calibrated for full draw; weak release drops below the aim point.
   const x=a.x+.5*s.wind*T*T/.65,y=a.y+.5*gravity*s.distance*s.distance*(1/(speed*speed)-1/(42*42))/.65;
   const impactAngle=clamp(
    -x*.16+y*.09+Math.sin((s.shots.length+1)*2.399963)*.16+s.wind*T*.018,
    -.34,.34
   );
   s.flight={x,y,t:0,duration:T,speed,points:score(x,y),impactAngle};s.phase="flight";return true;
  }
  function update(dt){if(s.paused||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,.1);s.time+=dt;if(s.phase==="drawing")s.held=Math.min(5,s.held+dt);
   if(s.phase==="flight"){s.flight.t+=dt;if(s.flight.t>=s.flight.duration){s.shots.push({...s.flight,at:s.time});s.total+=s.flight.points;s.phase=s.shots.length===5?"over":"ready";s.flight=null;s.held=0;}}
   s.wind=s.windEnabled?1.25*Math.sin(s.time*.63)+.55*Math.sin(s.time*1.31):0;
  }
  function reset(distance=s.distance,windEnabled=s.windEnabled){cancel();s.distance=distances.includes(distance)?distance:12;s.windEnabled=!!windEnabled;s.wind=0;s.shots=[];s.total=0;s.flight=null;s.phase="ready";s.held=0;}
  return {state:s,aim,begin,cancel,release,update,reset,move(x,y){if(!s.paused){s.aimX=clamp(x,-2,2);s.aimY=clamp(y,-1.6,1.6);}}};
 }
 const api={create,score,distances};root.Archery=api;if(typeof module!=="undefined")module.exports=api;
})(globalThis);
