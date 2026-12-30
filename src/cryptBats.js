"use strict";

// The crypt doorway is at (774, 188) in the 1672 x 941 painting.
const cryptBats = (() => {
  const voice = "./assets/audio/crypt-en/bats.mp3";
  const wind = new Audio("./assets/audio/ambience/crypt-wind.mp3");
  const howl = new Audio("./assets/audio/ambience/crypt-howl.mp3");
  const wings = new Audio("./assets/audio/ambience/crypt-wings.mp3");
  wind.loop = true;
  wind.volume = 0;
  let age = 0, speaking = false, nextHowl = 1.1, drift = 0, mist;
  const active = () => state.combatCinematic === "cryptBats";
  function reset() {
    for (const sound of [wind, howl, wings]) {
      sound.pause();
      sound.currentTime = 0;
    }
    wind.volume = 0;
    nextHowl = 1.1;
    if (active()) {
      state.combatCinematic = null;
      morningVoice.pause();
    }
    speaking = false;
    age = 0;
  }
  function ambient(dt) {
    if (state.screen !== "game" || !isCryptApproachCombat() || state.paused || document.hidden) {
      for (const sound of [wind, howl, wings]) if (!sound.paused) sound.pause();
      return;
    }
    drift += dt;
    const gain = state.sfxVolume * (active() ? .26 : 1);
    updateLoopingAmbience(wind, gain * .47, dt);
    howl.volume = gain * .42;
    wings.volume = state.sfxVolume * (speaking ? .26 : .85);
    if (!active() && (nextHowl -= dt) <= 0) {
      nextHowl = 24 + Math.random() * 20;
      howl.currentTime = 0;
      howl.play().catch(() => {});
    }
    for (const sound of [howl, wings]) {
      if (sound.paused && sound.currentTime > 0 && !sound.ended) sound.play().catch(() => {});
    }
    if (!outgoingExplorationMusic) {
      const target = state.musicVolume * (active() ? .22 : 1);
      outskirtsMusic.volume = moveToward(outskirtsMusic.volume, target, dt * (active() ? 4 : 1));
    }
  }
  function approach() {
    if (state.cryptBatsSeen || state.combatCinematic || state.sceneFade > 0 ||
        Math.hypot(player.x - 774, player.y - 245) > 252) return;
    startCombatCinematic("cryptBats");
    player.dir = "up";
    player.shootClock = player.powerShotCastTime = 0;
    player.aimTargetX = player.aimTargetY = null;
    age = 0;
    speaking = false;
    wings.currentTime = 0;
    wings.play().catch(() => {});
  }
  function update(dt) {
    age += dt;
    if (!speaking && age >= 1.48) {
      speaking = true;
      playMorningVoice(voice);
    }
    // A blocked or missing voice must never strand the player.
    if (speaking && (morningVoice.ended || (morningVoice.paused && age >= 4.32) || age >= 7)) {
      morningVoice.pause();
      state.cryptBatsSeen = true;
      state.combatCinematic = null;
      speaking = false;
    }
  }
  function drawMist() {
    if (!mist) {
      const mask = document.createElement("canvas");
      mask.width = 418;
      mask.height = 236;
      const c = mask.getContext("2d");
      for (const [x,y,w,h] of [[320,460,505,113],[540,345,340,62],[1060,350,400,85],
          [1330,480,430,115],[930,575,510,64],[380,730,510,120],[1250,790,680,135]]) {
        c.setTransform(w/4,0,0,h/4,x/4,y/4);
        const g = c.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(0,"rgba(255,255,255,.72)");
        g.addColorStop(1,"rgba(255,255,255,0)");
        c.fillStyle = g;
        c.fillRect(-1,-1,2,2);
      }
      mist = createVillageMist(mask,1672,941);
    }
    mist(ctx,camera,VIEW_W,VIEW_H,drift * 1.45);
  }
  function bat(x,y,size,bank,phase) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(bank);
    ctx.scale(size,size);
    const lift = Math.sin(phase), tip = Math.sin(phase - .62);
    ctx.fillStyle = "#090911";
    ctx.strokeStyle = "#84718a";
    ctx.lineWidth = .46;
    for (const side of [-1,1]) {
      ctx.save();
      ctx.scale(side,1);
      ctx.beginPath();
      ctx.moveTo(0,-1);
      ctx.lineTo(5,-3-4*lift);
      ctx.quadraticCurveTo(10,-4-6*lift,14-2*lift*lift,-2-9*tip);
      ctx.quadraticCurveTo(10,-2-4*tip,9,2-4*tip);
      ctx.quadraticCurveTo(6,-1-2*lift,5,3-2*lift);
      ctx.quadraticCurveTo(3,1,0,4);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#372940";
      ctx.beginPath();
      ctx.moveTo(5,-3-4*lift);
      ctx.lineTo(9,2-4*tip);
      ctx.moveTo(5,-3-4*lift);
      ctx.lineTo(5,3-2*lift);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.moveTo(-1.8,-3.8); ctx.lineTo(0,-2); ctx.lineTo(1.8,-3.8);
    ctx.quadraticCurveTo(2.7,1,0,5); ctx.quadraticCurveTo(-2.7,1,-1.8,-3.8);
    ctx.fill();
    ctx.restore();
  }
  function draw() {
    const bar = 52 * Math.min(1,age*4);
    ctx.fillStyle = "rgba(3,4,10,.88)";
    ctx.fillRect(0,0,VIEW_W,bar);
    ctx.fillRect(0,VIEW_H-bar,VIEW_W,bar);
    for (let i=37; i>=0; i--) {
      const u = (age - i*.025) / (1.1 + .28*Math.sin(i*37));
      if (u<0 || u>1) continue;
      const side = i%2 ? 1 : -1, seed = i*17.31;
      const near = i%5 === 0;
      const spread = near ? 235 : 880;
      const x = 774 + 15*Math.sin(seed) + side*(spread*u*u + 110*u*Math.cos(seed));
      const y = 188 + u*(345+185*Math.sin(seed)) - u*u*(near ? -555 : 380+400*Math.cos(i*3.7))
        + 14*Math.sin(u*10+seed);
      bat(x-camera.x,y-camera.y,.44+u*(near ? 1.8+4*u : 1.35+u*(1.65+1.3*Math.cos(seed))),side*(.35-u)+.2*Math.sin(seed+u*9),seed+age*(32+i%11));
    }
    if (speaking) drawWrappedText(t("cryptBatReaction"),VIEW_W/2,VIEW_H-35,950,25,21,"#fff0d3","center");
  }
  return {voice, reset, ambient, approach, update, drawMist, draw, active};
})();
