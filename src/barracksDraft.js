"use strict";

// The draught crosses the barracks from the stairwell to the iron gate. A light stir
// never stops, and gusts with sound come over it. They are quieter during the fight.
const barracksDraft = (() => {
  const sound = new Audio("./assets/audio/ambience/barracks-draft.mp3");
  const FIGHT_GAIN = .3, CALM_GAIN = .69;
  let age = -1.25, active = false, playing = false;
  let gain = CALM_GAIN, cleared = false, soon = false, clock = 0, drift = 0;
  const gust = () => Math.sin(Math.PI*clamp(age/8.8,0,1))**2;
  function reset() {
    sound.pause();
    sound.currentTime = 0;
    age = -1.25;
    active = playing = false;
  }
  function pause() {
    sound.pause();
    playing = false;
  }
  function update(dt) {
    if (state.screen !== "game" || !isDeadBarracksCombat()) {
      if (active) reset();
      return;
    }
    const calm = state.deadBarracksStatus === "cleared";
    if (!active) gain = calm ? CALM_GAIN : FIGHT_GAIN;
    // The first gust answers the victory while the music is dying away.
    else if (calm && !cleared) {
      soon = age >= 0;
      if (!soon) age = Math.max(age,-1.25);
    }
    active = true;
    cleared = calm;
    const victory=state.combatCinematic==="barracksVictory";
    if (state.paused || document.hidden || (state.combatCinematic && !victory) || playerDeath.active) {
      if (playing) pause();
      return;
    }
    clock += dt;
    drift += dt*(.036+.075*gust());
    gain = moveToward(gain,calm ? CALM_GAIN : FIGHT_GAIN,dt*.16);
    sound.volume = state.sfxVolume * gain * (victory && barracksVictory.voice ? .44 : 1);
    if (playing && !sound.paused && sound.currentTime > 0) age = sound.currentTime;
    else age += dt;
    if (age >= 9 || sound.ended) {
      reset();
      active = true;
      age = soon ? -1.5 : -5-Math.random()*8;
      soon = false;
      return;
    }
    if (age >= 0 && !playing && sound.volume > 0) {
      playing = true;
      sound.currentTime = age;
      sound.play().catch(()=>{ /* the silent animation follows the scene clock */ });
    }
  }

  // Alternating flat and edge-on forged links, with cold highlights and a dark bevel.
  let links;
  function forge() {
    const sheet = document.createElement("canvas");
    sheet.width=48; sheet.height=24;
    const g=sheet.getContext("2d");
    for (let i=0;i<3;i++) {
      const x=8+16*i, w=[3.7,1.45,5.5][i], h=i===2?8:6;
      g.beginPath();
      g.ellipse(x,12,w,h,0,0,2*Math.PI);
      g.lineWidth=4; g.strokeStyle="#05060c"; g.stroke();
      const steel=g.createLinearGradient(x-w,7,x+w,17);
      ["#8493ac","#32405a","#111322","#535b70","#161423"].forEach((c,j)=>steel.addColorStop(j/4,c));
      g.strokeStyle=steel; g.lineWidth=2.1; g.stroke();
      g.fillStyle="#adbad4"; g.fillRect(x-w,9,1.2,1.7);
    }
    return sheet;
  }
  function chain(x,y,count,drift,phase) {
    if (!links) links=forge();
    const len=count*9;
    let px=x,py=y;
    for (let i=0;i<=count;i++) {
      const u=(i+1)/count;
      const dx=drift*(1+.38*(u-.5)+.08*Math.sin(phase+u*3))/len;
      const dy=Math.sqrt(1-dx*dx);
      const id=i===count?2:i%2;
      ctx.save();
      ctx.translate(px+dx*4.5,py+dy*4.5);
      ctx.rotate(-Math.asin(dx));
      ctx.drawImage(links,id*16,0,16,24,-8,-12,16,24);
      ctx.restore();
      px+=dx*9; py+=dy*9;
    }
  }

  function web(x,y,sx,sy,wind) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(sx,sy);
    ctx.strokeStyle="#a7b5d0";
    ctx.lineWidth=.86;
    const edges=[[0,89],[13,68],[33,57],[48,44],[69,40],[81,23],[114,0]];
    const hubX=21+wind*4, hubY=18+wind*2;
    ctx.globalAlpha=.37;
    ctx.beginPath();
    for(const [ex,ey] of edges) {
      ctx.moveTo(hubX,hubY);
      ctx.lineTo(ex,ey);
    }
    ctx.moveTo(0,2); ctx.lineTo(hubX,hubY); ctx.lineTo(58,0);
    ctx.moveTo(0,35);ctx.lineTo(hubX,hubY);
    ctx.stroke();
    for (let i=1;i<=6;i++) {
      const r=i/6;
      ctx.globalAlpha=.34-i*.024;
      ctx.beginPath();
      for(let j=1;j<edges.length;j++){
        if ((j*3+i)%11===0) continue;
        const [ax,ay]=edges[j-1], [bx,by]=edges[j];
        ctx.moveTo(lerp(hubX,ax,r),lerp(hubY,ay,r));
        ctx.quadraticCurveTo(lerp(hubX,(ax+bx)/2,r*.85)+wind*3,
          lerp(hubY,(ay+by)/2,r*.88),lerp(hubX,bx,r),lerp(hubY,by,r));
      }
      ctx.stroke();
    }
    ctx.globalAlpha=.29;
    ctx.beginPath();
    ctx.moveTo(114,0); ctx.quadraticCurveTo(93+wind*5,71,0,89);
    ctx.moveTo(48,44);ctx.quadraticCurveTo(43+wind*6,68,51+wind*13,99+wind*3);
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    const t=Math.max(0,age);
    const pulse=gust(), rest=1-pulse;
    const wind=pulse*(.7+.3*Math.sin(6*t))+rest*(.2+.16*Math.sin(clock*1.7));
    const swing=Math.sin(2.58*t-1.2)*pulse+.42*Math.sin(clock*1.9)*rest;
    // The lower rings meet on the main strike, then tap on the rebound.
    const impact=Math.max(0,1-Math.abs(t-4.22)*3.2)+Math.max(0,1-Math.abs(t-5.45)*3.6);
    ctx.save();
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    web(202,67,1,.94,wind);
    web(600,49,-1.15,1,-wind);
    web(1283,51,-.87,.78,-wind);
    web(1431,82,-1.18,1.04,-wind);
    web(209,755,1.12,.92,wind);
    web(1491,749,-1.16,.96,-wind);
    // Foreshorten along each side wall, following the depth of the arch jambs.
    for (const [x,y,side,scale] of [[59,354,1,.93],[176,248,1,.78],
        [1498,204,-1,.79],[1611,344,-1,.97]]) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(side*.57*scale,scale);
      ctx.transform(1,-.45,0,1,0,0);
      chain(-10,0,13,8*swing+5*impact,1);
      chain(10,0,14,8*swing-5*impact,1);
      ctx.restore();
    }
    {
      // Sparse motes picked out by the blue braziers. No opaque fog over the floor.
      const lift=.8+.2*pulse;
      for (let i=0;i<78;i++) {
        const u=(i*.618+drift)%1;
        const x=120+u*1410;
        const y=210+(i*137)%573 - 32*pulse + 8*Math.sin(i+clock*2);
        ctx.globalAlpha=lift*Math.sin(u*Math.PI)*(.28+.19*Math.sin(i*8+clock*4));
        ctx.fillStyle=i%3?"#b2bfd6":"#ede4fa";
        ctx.fillRect(x,y,i%4?1.5:2.7,1.3);
      }
    }
    ctx.restore();
  }
  return {draw,update,pause,reset};
})();
