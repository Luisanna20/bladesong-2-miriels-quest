"use strict";

// The niches are part of the north wall of the Bone Gallery painting.
const boneGallery = (() => {
  const niches=[[169,166],[587,168],[918,165],[1246,159],[1498,166]];
  const fur=new Image();
  fur.src="./assets/characters/ambient/gallery-rat.webp";
  const clatter=new Audio("./assets/audio/ambience/bone-fall.mp3");
  const echo=new Audio("./assets/audio/ambience/bone-echo.mp3");
  const debris=new Map();
  const claimed=new Set();
  let rats=[], nextFall, nextEcho, last, voice;
  function stop() {
    if (voice) {
      voice.pause();
      activeSfx.delete(voice);
      voice=null;
    }
  }
  function reset() {
    stop();
    debris.clear();
    claimed.clear();
    last=-1;
    nextFall=2.2;
    nextEcho=7.7;
    rats=[[524,268,2,185,778],[981,265,6,870,1490],[1264,703,6,185,1490]].map(([x,y,direction,left,right],i)=>({
      x,y,direction,left,right,initialized:true,wait:i===2 ? .6 : 3.1,stride:0,lane:y,
      moving:false,running:false,idleTime:0,idlePose:2,panic:0,
    }));
  }
  function play(clip,gain) {
    if (!state.sfxVolume || document.hidden) return;
    stop();
    voice=playSfx(clip,gain*(state.tunnelRoomsCleared[0]?1:.66));
  }
  function run(r,away,frightened) {
    const length=frightened?200:65+Math.random()*104;
    let sign=away>0?1:-1;
    if (r.x+sign*60<r.left || r.x+sign*60>r.right) sign=-sign;
    const x=clamp(r.x+sign*length,r.left,r.right);
    const y=r.lane+Math.random()*30-14;
    for (let i=1;i<=12;i++) {
      if (!isWalkablePoint(lerp(r.x,x,i/12),lerp(r.y,y,i/12))) {
        r.wait=.35;
        return;
      }
    }
    r.targetX=x; r.targetY=y;
    r.direction=sign>0?2:6;
    r.moving=true; r.running=frightened;
    r.panic=frightened?1.1:0;
  }
  function updateRat(r,dt) {
    r.panic-=dt;
    if (r.panic<=0 && Math.hypot(player.x-r.x,player.y-r.y)<125) run(r,r.x-player.x,true);
    if (!r.moving) {
      r.idleTime+=dt;
      r.wait-=dt;
      if (r.wait<=0) run(r,Math.random()-.5,false);
      return;
    }
    const dx=r.targetX-r.x,dy=r.targetY-r.y;
    const distance=Math.hypot(dx,dy),step=Math.min(distance,(r.running?182:74)*dt);
    if (distance>0) {r.x+=dx*step/distance;r.y+=dy*step/distance;}
    r.stride=(r.stride+step/(r.running?45:30))%1;
    if (step===distance) {
      r.moving=false;r.idleTime=0;r.wait=1.5+Math.random()*3.7;
      r.idlePose=Math.random()<.8?2:3;
    }
  }

  function spill(forcedIndex) {
    // Favour a visible niche close to a rat. Replace its old scatter so
    // abandoned bones never build up into an obstacle or cover combat cues.
    let best=-Infinity,index=forcedIndex??-1;
    for(let i=0;forcedIndex==null && i<niches.length;i++) {
      if(claimed.has(i)) continue;
      const [x]=niches[i];
      if (last===i || x-camera.x<65 || x-camera.x>VIEW_W-65) continue;
      const near=rats.some(r=>Math.hypot(r.x-x,r.y-264)<150);
      const score=(near?1.5:0)+Math.random()-.0005*Math.abs(player.x-x);
      if(score>best){best=score;index=i;}
    }
    if (index<0) return;
    last=index;
    const [x,y]=niches[index];
    const pieces=[0,.09,.21,.39,.56].map((delay,i)=>({
      delay, x:x+Math.random()*37-18, y:y-(i===3?45:0),
      dx:Math.random()*72-36, floor:251+Math.random()*37,
      angle:Math.random()*Math.PI, spin:(i%2?1:-1)*(2+Math.random()*3),
      scale:[1,.7,.85,.9,.6][i], rib:i===1||i===3,
    }));
    debris.set(index,{age:0,pieces});
    nextFall=14+Math.random()*13;
  }
  function collapseRemaining() {
    stop();
    for(let i=0;i<niches.length;i++) {
      if(!claimed.has(i)) spill(i);
    }
    play(clatter,.75);
  }
  function update(dt) {
    if(document.hidden) return;
    for(const r of rats) updateRat(r,dt);
    if(!state.tunnelRoomsCleared[0]) {
      nextFall-=dt;nextEcho-=dt;
      if (nextFall<=0 && camera.y<205 && nextEcho>2) spill();
      if (nextEcho<=0) {
        play(echo,.54);
        nextEcho=16+Math.random()*13;
        nextFall=Math.max(5,nextFall);
      }
    }
    for(const [index,pile] of debris) {
      if (pile.age>2) continue;
      const before=pile.age;
      pile.age+=dt;
      const x=niches[index][0];
      // First transient in the clip is 235 ms in. Contact is at 420 ms.
      if(before<.185 && pile.age>=.185 && !state.tunnelRoomsCleared[0]) {
        play(clatter,.89-.47*clamp(Math.hypot(player.x-x,player.y-265)/1000,0,1));
      }
      if(before<.42 && pile.age>=.42) {
        for(const r of rats) if(Math.hypot(r.x-x,r.y-265)<225) run(r,r.x-x,true);
      }
    }
  }
  const longBone = new Path2D("M-11 -3 L-8 -4 L-6 -2 Q1 0 8 -2 L11 -4 L13 -2 L12 2 L9 3 L6 1 Q-3 2 -8 1 L-10 3 L-12 2 Z");
  const ribBone = new Path2D("M-9 5 Q-13 -6 0 -8 Q10 -8 12 2 Q8 -5 0 -5 Q-8 -4 -6 4 Z");
  function drawBones() {
    ctx.save();
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    for(const {age,pieces} of debris.values()) for(const p of pieces) {
      const t=age-p.delay;
      if(t<0) continue;
      const fall=Math.min(1,t/.42), bounce=clamp((t-.42)/.52,0,1);
      const travel=.7*fall+.3*(1-(1-bounce)**2);
      const x=p.x+p.dx*travel;
      const lift=(p.floor-p.y)*(1-fall*fall)+16*Math.abs(Math.sin(2*Math.PI*bounce))*(1-bounce)**2;
      const y=p.floor-lift;
      ctx.save();
      ctx.fillStyle="rgba(3,8,12,"+(.37*fall)+")";
      ctx.beginPath();ctx.ellipse(x,p.floor+3,10*p.scale,3,0,0,Math.PI*2);ctx.fill();
      ctx.translate(x,y);ctx.scale(p.scale,p.scale*(1-.3*bounce));ctx.rotate(p.angle+travel*p.spin);
      const path=p.rib?ribBone:longBone;
      ctx.strokeStyle="#201c19";ctx.lineWidth=2.3;ctx.stroke(path);
      ctx.fillStyle="#79664b";ctx.fill(path);
      ctx.translate(0,-1);
      ctx.fillStyle="#998668";ctx.fill(path);
      ctx.fillStyle="#d6c394";ctx.fillRect(-9,-2,3,1.5);
      if (!p.rib) ctx.fillRect(-4,-1,10,1);
      ctx.restore();
    }
    ctx.restore();
  }
  function drawRats() {
    for (const rat of rats) {
      ctx.save();
      ctx.translate(Math.round(rat.x-camera.x),Math.round(rat.y-camera.y));
      ctx.scale(1.25,1.25);
      drawAmbientMouse(ctx,fur,rat,{x:rat.x,y:rat.y});
      ctx.restore();
    }
  }
  return {reset,update,stop,drawBones,drawRats,niches,claimed,spill,collapseRemaining};
})();

