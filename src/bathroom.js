"use strict";

// Kept separate from the story outfit and the saved quest flags.
const bath = (() => {
  const words = {
    bathName: ["Bath chamber","Ванная","Ванна кімната"],
    privyName: ["Privy","Уборная","Вбиральня"],
    bathEnter: ["Enter the bath chamber","Войти в ванную","Увійти до ванної"],
    bathPrivy: ["Enter the privy","Войти в уборную","Увійти до вбиральні"],
    bathBack: ["Return to the bath chamber","Вернуться в ванную","Повернутися до ванної"],
    bathDress: ["Get dressed first.","Сначала оденьтесь.","Спочатку вдягніться."],
    bathWait: ["Wait for the water.","Подождите, пока вода остановится.","Зачекайте, поки вода зупиниться."],
    bathBench: ["Swimsuit on the towel bench","Купальник на скамейке с полотенцами","Купальник на лавці з рушниками"],
    change: ["Change into swimsuit","Переодеться в купальник","Перевдягнутися в купальник"],
    dress: ["Get dressed","Одеться","Одягнутися"],
    fill: ["Fill the bath","Набрать ванну","Набрати ванну"],
    foam: ["Add bubbles","Добавить пену","Додати піну"],
    bathe: ["Take a bath","Принять ванну","Прийняти ванну"],
    together: ["Invite Katarina to join","Позвать Катарину в ванну","Покликати Катаріну до ванни"],
    playBath: ["Play with Katarina","Поиграть с Катариной","Погратися з Катаріною"],
    leave: ["Get out","Вылезти из ванны","Вилізти з ванни"],
    drain: ["Drain the bath","Слить воду","Спустити воду"],
    filling: ["Filling…","Ванна наполняется…","Ванна наповнюється…"],
    foaming: ["Bubbles rising…","Поднимается пена…","Підіймається піна…"],
    draining: ["Draining…","Вода уходит…","Вода стікає…"],
    bathLakeOn: ["Lake swimsuits unlocked","Купальники с озера включены","Купальники з озера увімкнено"],
    bathLakeOff: ["Standard swimsuits restored","Обычные купальники возвращены","Звичайні купальники повернено"],
  };
  for (const [key, labels] of Object.entries(words)) {
    ["en","ru","uk"].forEach((lang,i) => { window.i18n[lang][key] = labels[i]; });
  }
  const door = new Image(), swim = new Image(), faces = new Image();
  door.src = "./assets/bathroom/door.webp";
  swim.src = "./assets/bathroom/swim-home.webp?v=skeleton-4";
  faces.src = "./assets/bathroom/faces.webp";
  const secretSwim = new Image();
  let secretMode = false;
  function loadSecretArt() {
    if (!secretSwim.src) secretSwim.src = "./assets/bathroom/secret-swim-home.webp?v=skeleton-4";
  }
  try {
    if (window.localStorage && localStorage.getItem("bladesong2_lake_mode") === "1") {
      secretMode = true;
      loadSecretArt();
    }
  } catch {}
  function setSecretMode(enabled, notify = false) {
    secretMode = Boolean(enabled);
    if (secretMode) loadSecretArt();
    try {
      if (window.localStorage) localStorage.setItem("bladesong2_lake_mode", secretMode ? "1" : "0");
    } catch {}
    if (notify) {
      if (secretMode && typeof achievements !== "undefined") achievements.unlock("lakeCode");
      tick(secretMode ? 660 : 420);
      setTimeout(() => tick(secretMode ? 880 : 310), 110);
      if (typeof state !== "undefined" && state.screen === "home" && typeof showHomeMessage === "function") {
        showHomeMessage(secretMode ? "bathLakeOn" : "bathLakeOff");
      }
    }
  }
  const secretSeq = ["KeyL", "KeyA", "KeyK", "KeyE"];
  let secretPos = 0;
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("keydown", (event) => {
      if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.code === secretSeq[secretPos]) {
        secretPos++;
        if (secretPos === secretSeq.length) {
          secretPos = 0;
          setSecretMode(!secretMode, true);
        }
      } else {
        secretPos = event.code === secretSeq[0] ? 1 : 0;
      }
    });
  }
  const activeSwim = () => (secretMode && imageReady(secretSwim) ? secretSwim : swim);
  const water = window.Audio ? {
    filling: new window.Audio("./assets/audio/bath-fill.mp3"),
    draining: new window.Audio("./assets/audio/bath-drain.mp3?v=2"),
  } : {};
  let playingWater;
  const durations = { filling: 6, foaming: 2, draining: 4 };
  const next = { filling: "filled", foaming: "foamed", draining: "empty" };
  const inside = id => id === "bathroom" || id === "privy";
  let phase, elapsed, time, pair, bubbles, sound, loop, lastSound;
  const api = {
    inside, walkable, reset, update, syncSound, interaction, handleKey, activate, allowExit,
    drawRoom, drawDoor, drawPlayer, drawHud, setSecretMode,
    get seated() { return phase === "bathing"; },
    get phase() { return phase; },
    get secretMode() { return secretMode; },
  };
  function reset() {
    stopLoop();
    phase = "empty";
    elapsed = time = 0;
    api.choice = 0;
    pair = bubbles = api.swimsuit = false;
  }
  function walkable(id,x,y) {
    if (id === "privy") return x >= 730 && x <= 940 && y >= 491 && y <= 626;
    return x >= 413 && x <= 1276 && y >= 419 && y <= 727
      && !(x > 562 && x < 721 && y < 462)
      && !(x >= 710 && x < 1183 && y < 515)
      && !(x < 643 && y > 605) && !(x > 1190 && y > 546 && y < 691);
  }
  function actions() {
    if (api.seated) return pair ? ["leave","playBath"] : ["leave"];
    if (player.x >= 466 && player.x < 637 && player.y >= 555) return [api.swimsuit ? "dress" : "change"];
    if (player.x < 731 || player.x > 1170 || player.y > 606 || durations[phase]) return [];
    if (phase === "empty") return ["fill"];
    if (phase === "filled") return state.gameCompleted ? ["foam","playBath","drain"] : ["foam","drain"];
    if (!api.swimsuit) return ["change","drain"];
    return state.gameCompleted ? ["bathe","together","playBath","dress","drain"] : ["bathe","dress","drain"];
  }
  function interaction() {
    const items = actions();
    const action = items[api.choice] || items[0];
    return action ? {kind:"bath", action, x:player.x, y:player.y, label:t(action), distance:0} : null;
  }
  function handleKey(event) {
    if (event.repeat && event.code === "KeyF") return true;
    if (state.homeLocation !== "bathroom") return false;
    if (event.code === "KeyQ" || event.code === "KeyE") {
      const n = actions().length;
      if (n) api.choice = (api.choice + n + (event.code === "KeyQ" ? -1 : 1)) % n;
      return true;
    }
    return false;
  }
  function allowExit(exit) {
    if (api.seated) return false;
    if (exit.target === "hall" && api.swimsuit) {
      showHomeMessage("bathDress"); return false;
    }
    if (durations[phase]) { showHomeMessage("bathWait"); return false; }
    state.homeMessageTime = 0;
    return true;
  }
  function activate(action) {
    if (!actions().includes(action)) return;
    api.choice = 0;
    state.homeMessageTime = 0;
    if (action === "playBath") {
      api.swimsuit = true;
      controls.left = controls.right = controls.up = controls.down = false;
      tick(420);
      bathToys.start(bubbles, tick);
      return;
    }
    if (action === "change" || action === "dress") {
      api.swimsuit = action === "change";
      player.idleClock = 0;
      player.dir = "down";
      return;
    }
    elapsed = 0;
    if (action === "fill") { phase = "filling"; }
    if (action === "foam") { phase = "foaming"; bubbles = true; tick(940); }
    if (action === "drain") { phase = "draining"; }
    if (action === "bathe" || action === "together" || action === "leave") {
      pair = action === "together";
      phase = action === "leave" ? "foamed" : "bathing";
      controls.left = controls.right = controls.up = controls.down = false;
      Object.assign(player,{x:944,y:550,dir:"down",moveClock:0,idleClock:0});
      state.sceneFade = .62;
      tick(420);
    }
    syncSound();
  }
  function update(dt) {
    elapsed += dt;
    time += dt;
    if (controls.left || controls.right || controls.up || controls.down) api.choice = 0;
    if (elapsed >= durations[phase]) {
      phase = next[phase];
      if (phase === "empty") bubbles = false;
      elapsed = 0;
      syncSound();
    }
  }

  // Interface cues and the foam/bathing ambience.
  function tick(hz) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio || !state.sfxVolume) return;
    sound ??= new Audio();
    if (sound.state === "suspended") sound.resume();
    const now = sound.currentTime, osc = sound.createOscillator(), gain = sound.createGain();
    osc.frequency.setValueAtTime(hz,now);
    osc.frequency.exponentialRampToValueAtTime(hz*.52,now+.14);
    gain.gain.setValueAtTime(.11*state.sfxVolume,now);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.18);
    osc.connect(gain).connect(sound.destination);
    osc.start(); osc.stop(now+.2);
  }
  function stopLoop() {
    if (playingWater) { playingWater.pause(); playingWater = null; }
    if (loop) { loop.source.stop(); loop.source.disconnect(); loop = null; }
    lastSound = null;
  }
  function syncSound() {
    const active = state.screen === "home" && state.homeLocation === "bathroom" &&
      !state.paused && !document.hidden && (durations[phase] || api.seated);
    if (!active || !state.sfxVolume) { stopLoop(); return; }
    const clip = water[phase];
    if (clip && !clip.error) {
      clip.volume = state.sfxVolume;
      // Resume at the water level shown after a pause or mute.
      if (playingWater !== clip) {
        stopLoop();
        playingWater = clip;
        clip.currentTime = elapsed;
        clip.play().catch(() => {});
      }
      return;
    }
    if (!sound) return;
    if (lastSound !== phase) {
      stopLoop();
      const source = sound.createBufferSource(), filter = sound.createBiquadFilter(), gain = sound.createGain();
      const buffer = sound.createBuffer(1,sound.sampleRate*2,sound.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
      source.buffer = buffer;
      source.loop = true;
      filter.type = "bandpass";
      filter.frequency.value = phase === "draining" ? 360 : phase === "filling" ? 1450 : 780;
      source.connect(filter).connect(gain).connect(sound.destination);
      source.start();
      loop = {source,gain,filter};
      lastSound = phase;
    }
    const ripple = .74 + .18*Math.sin(time*4) + .08*Math.cos(time*13);
    loop.gain.gain.value = state.sfxVolume * ripple * (api.seated ? .075 : .37);
    if (phase === "draining") loop.filter.frequency.value = 220 + 260*ripple;
  }

  function drawDoor() {
    if (imageReady(door)) ctx.drawImage(door,1527-Math.round(camera.x),468-Math.round(camera.y));
  }
  // The mirror reverses depth, not the screen's horizontal axis.
  const opposite = { up:"down", down:"up", walk_up:"walk_down", walk_down:"walk_up", upRight:"downRight", downRight:"upRight" };
  function drawReflection() {
    const offset = player.x - (209 + 579 * .75);
    const distance = player.y - 462;
    if (api.seated || Math.abs(offset) > 100 || distance < 0 || distance >= 158) return;
    const fade = Math.min(1,(158-distance)/70);
    const scale = 1.14 - distance * .002;
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = .72 * fade;
    ctx.translate(579 + offset * .98, 138 + distance * .16);
    ctx.scale(scale,scale);
    ctx.translate(0,150);
    if (api.swimsuit && imageReady(activeSwim())) {
      drawSwimPose(true);
    } else {
      const sprites = state.homeMirielOutfit === "combat" ? miriel : homeMiriel;
      if (sprites) {
        // Follow the actual displayed frame, including automatic idle turns.
        const pose = currentHomeFrame(sprites, player, time);
        let reflected = pose;
        for (const [from,to] of Object.entries(opposite)) {
          const index = sprites[from]?.findIndex(frame => frame.image === pose.image) ?? -1;
          if (index >= 0 || sprites.blink?.[from]?.image === pose.image) {
            reflected = index < 0 ? sprites.blink[to] || sprites[to][0] : sprites[to][index];
            break;
          }
        }
        if (sprites.idleUp?.[0].image === pose.image) {
          const blink = player.idleClock % 4.25;
          reflected = sprites.standing[blink > 3.27 && blink < 3.42 ? 1 : 0];
        }
        if ([sprites.standing, sprites.stretch, sprites.hair, sprites.bow].some(
          frames => frames?.some(frame => frame.image === pose.image))) reflected = sprites.up[0];
        drawSpriteFrame(reflected,0,0,currentHomePlayerScale(),pose.flip);
      }
    }
    ctx.restore();
  }
  function drawRoom(id) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0,0,VIEW_W,VIEW_H);
    const bg = locationImages[id];
    if (!imageReady(bg)) return;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.translate(-camera.x,-camera.y);
    if (id === "privy") {
      ctx.drawImage(bg,606,240,460,460);
    } else {
      ctx.translate(209,118);
      ctx.scale(.75,.75);
      ctx.drawImage(bg,0,0);
      const heat = .35 + .13*Math.sin(time*1.7);
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = heat;
      ctx.drawImage(getLanternGlow(),914,383,132,128);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(579,177,45,53,0,0,Math.PI*2);
      ctx.clip();
      drawReflection();
      ctx.globalAlpha = .13;
      ctx.translate(575+8*Math.sin(time*.48),175);
      ctx.rotate(.7);
      ctx.fillStyle = "#fff4ca";
      ctx.fillRect(-5,-84,9,168);
      ctx.fillRect(10,-84,2,168);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      if (phase !== "empty") drawWater();
    }
    ctx.restore();
  }
  function oval(x,y,w,h,color) {
    ctx.beginPath();
    ctx.ellipse(x,y,w,h,0,0,Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function drawWater() {
    const amount = phase === "filling" ? elapsed/6 : phase === "draining" ? 1-elapsed/4 : 1;
    const back = 316 - 64*amount;
    const edge = 790 - 58*amount;
    const width = 1960 - 2*edge;
    const h = 380-back;
    const foam = !bubbles ? 0 : phase === "foaming" ? elapsed/2 : Math.min(1,amount*1.6);
    ctx.save();
    // The chamfered front lip occludes the water at every fill level.
    ctx.beginPath();
    ctx.moveTo(731,245);
    ctx.lineTo(1231,245);
    ctx.lineTo(1231,328);
    ctx.lineTo(1225,340);
    ctx.lineTo(1200,357);
    ctx.lineTo(1161,376);
    ctx.lineTo(809,376);
    ctx.lineTo(769,359);
    ctx.lineTo(744,344);
    ctx.lineTo(732,331);
    ctx.closePath();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(830,back);
    ctx.lineTo(1130,back);
    ctx.quadraticCurveTo(1960-edge,back,1960-edge,back+h*.59);
    ctx.quadraticCurveTo(1956-edge,377,1150,377);
    ctx.lineTo(811,377);
    ctx.quadraticCurveTo(edge+5,370,edge,back+h*.60);
    ctx.quadraticCurveTo(edge+4,back,830,back);
    ctx.clip();
    const depth = Math.min(1, amount * 3);
    // Refract the actual stone and drain. Sampling the image directly works on file:// too.
    if (foam < 1) {
      ctx.globalAlpha = .73 * depth;
      for (let y = Math.ceil(back); y < 377; y += 2) {
        const fade = Math.min(1, (377-y)/10, (y-back)/10);
        const dx = (2.1*Math.sin(.29*y-time*2.3) + 1.6*Math.sin(.13*y+time*1.6))*fade;
        const dy = (1.1*Math.sin(.18*y+time*2.1) + 4*amount)*fade;
        ctx.drawImage(locationImages.bathroom, edge+dx,y-dy,width,2, edge,y,width,2);
      }
    }
    const water = ctx.createLinearGradient(0,back,0,377);
    water.addColorStop(0,"rgba(18,65,70,.59)");
    water.addColorStop(.48,"rgba(53,169,173,.45)");
    water.addColorStop(.85,"rgba(46,154,157,.35)");
    water.addColorStop(1,"rgba(14,68,73,.55)");
    ctx.globalAlpha = depth;
    ctx.fillStyle = water;
    ctx.fillRect(edge,back,width,h);
    // Broken window reflections gather on the sunlit side of the bath.
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i=0;i<112 && foam<1;i++) {
      const u = time*1.6 + i*1.71;
      const x = 749+(i*97)%465 + Math.sin(u)*6;
      const y = back+(i*47%101)*h/101 + Math.cos(u*.74)*1.4;
      const crest = Math.max(0,Math.sin(u)+.65*Math.cos(x*.06+y*.16-time)-.34);
      ctx.globalAlpha = (.036+.26*crest*crest)*depth*(1-foam);
      oval(x,y,3+i%14,.55+crest*.6,x>1080?"#ffe2a1":"#bafcff");
    }
    // Discrete sunlit pixel sparkles on open water (concentrated near the right window).
    if (foam < .85) {
      for (let i=0;i<18;i++) {
        const sp = Math.sin(time*(1.3+(i%5)*.28)+i*2.37);
        if (sp <= .58) continue;
        const gx = 780 + ((i*137)%410);
        const gy = back + 8 + ((i*67)%Math.max(12, Math.floor(h-16)));
        ctx.globalAlpha = Math.pow((sp-.58)/.42, 2) * .72 * depth * (1-foam);
        ctx.fillStyle = gx > 1020 ? "#fff6cc" : "#e2ffff";
        const sz = i%3===0 ? 2.6 : 1.7;
        ctx.fillRect(Math.round(gx), Math.round(gy), sz, sz);
      }
    }
    ctx.restore();
    // Calm breathing waterline foam collar hugging the tub's back & side stone walls.
    if (foam < .95) {
      ctx.save();
      ctx.lineCap = "round";
      const rimFade = depth * (1 - foam * .75);
      const waveAmp = phase === "filling" ? 2.2 : 1.1;
      for (const layer of [0, 1]) {
        const inset = layer === 0 ? 3 : 10;
        ctx.beginPath();
        for (let step=0;step<=28;step++) {
          const u = step / 28;
          const rx = (edge + 26 + inset) + u * (width - 52 - inset * 2);
          const ry = back + inset * .65 + Math.sin(u * 16 - time * (2.2 - layer * .5) + layer * 1.4) * waveAmp;
          if (step === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = layer === 0 ? "#e2ffff" : "#9fe8eb";
        ctx.globalAlpha = (layer === 0 ? .36 : .18) * rimFade;
        ctx.lineWidth = layer === 0 ? 2.2 : 1.3;
        ctx.stroke();
      }
      // Subtle curved foam wisps along left & right walls
      for (const side of [-1, 1]) {
        const sx = side < 0 ? edge + 14 : 1960 - edge - 14;
        ctx.beginPath();
        for (let step=0;step<=10;step++) {
          const u = step / 10;
          const px = sx - side * (Math.sin(u * 6 - time * 2.1 + side) * 1.6 + u * 8);
          const py = back + 8 + u * (h - 14);
          if (step === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = "#d8fcfb";
        ctx.globalAlpha = .26 * rimFade;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }
    if (phase === "filling") {
      const impactY = back + h * .54;
      // Aerated foam nest right where the faucet stream hits the rising water.
      ctx.save();
      for (let j=0;j<10;j++) {
        const ang = (j/10)*Math.PI*2 + time*1.8;
        const rad = 7 + (j%3)*5 + Math.sin(time*5.2 + j*1.7)*2.2;
        const fx = 980 + Math.cos(ang)*rad*1.55;
        const fy = impactY + Math.sin(ang)*rad*.42;
        ctx.globalAlpha = (.38 + .22*Math.sin(time*6+j)) * depth;
        oval(fx, fy, 4.5 + (j%3)*2.4, 2.1 + (j%2)*1.1, j%2 ? "#e8ffff" : "#b8f4f6");
      }
      ctx.globalAlpha = .58 * depth;
      oval(980, impactY, 17 + Math.sin(time*7)*2.5, 5.5 + Math.cos(time*6)*.9, "#ecffff");
      // Concentric broken ripples radiating out across the tub
      for (let i=0;i<6;i++) {
        const a = (time*1.35 + i/6) % 1;
        const env = Math.sin(Math.min(1, a*6)*Math.PI*.5) * Math.pow(1 - a, 1.15);
        ctx.globalAlpha = .68 * env;
        ctx.beginPath();
        ctx.ellipse(980, impactY, 10 + 135*a, 3.5 + 34*a, 0, 0, Math.PI*2);
        ctx.strokeStyle = a < .35 ? "#e6ffff" : "#a8edf0";
        ctx.lineWidth = Math.max(.9, 2.4 - a*1.4);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (foam) {
      ctx.globalAlpha = foam*.76;
      ctx.fillStyle = "#a2cbd5";
      ctx.fillRect(edge,back,width,h);
      for (let i=0;i<250;i++) {
        const x = 735 + (i*89)%498 + 6*Math.sin(i*71);
        const y = back + i/250*h + Math.sin(time*1.6+i)*2;
        const r = 6 + i*13%16;
        ctx.globalAlpha = foam*(.62+.18*Math.cos(i*51));
        oval(x,y,r,r*.71,"#90b2c8");
        oval(x,y-3,r*.95,r*.68,i%3?"#d1e2e8":"#edf6f7");
        oval(x-3,y-6,r*.34,r*.18,"#ffffff");
      }
      const rim = ctx.createLinearGradient(0,back,0,378);
      rim.addColorStop(0,"#30374880");
      rim.addColorStop(.24,"#30374800");
      rim.addColorStop(.78,"#30374800");
      rim.addColorStop(1,"#18334288");
      ctx.globalAlpha = foam;
      ctx.fillStyle = rim;
      ctx.fillRect(edge,back,width,h);
    }
    ctx.restore();
    if (phase === "filling") {
      const end = back+h*.54;
      ctx.save();
      ctx.lineCap="round";
      // Soft translucent water column core
      const colGrad = ctx.createLinearGradient(970, 241, 991, 241);
      colGrad.addColorStop(0, "rgba(120, 215, 222, 0.35)");
      colGrad.addColorStop(.5, "rgba(220, 253, 255, 0.72)");
      colGrad.addColorStop(1, "rgba(120, 215, 222, 0.35)");
      ctx.fillStyle = colGrad;
      ctx.beginPath();
      ctx.moveTo(973, 241);
      ctx.quadraticCurveTo(970, 256, 970 + Math.sin(time*7)*1.2, end);
      ctx.lineTo(990 + Math.cos(time*6.4)*1.2, end);
      ctx.quadraticCurveTo(990, 256, 987, 241);
      ctx.closePath();
      ctx.fill();
      // Animated falling water threads & bright vertical glints
      for (let i=0;i<9;i++) {
        const p = time*9+i;
        ctx.strokeStyle = i%3 ? "#8ce3e9b8" : "#f2ffffde";
        ctx.lineWidth = i%3 ? 3.2 : 1.7;
        ctx.beginPath();
        ctx.moveTo(972+i*2,241);
        ctx.quadraticCurveTo(970+i*2,254,969+i*2.6+Math.sin(p)*1.8,end);
        ctx.stroke();
      }
      // Fast falling bright streaks along the stream
      for (let i=0;i<10;i++) {
        const u = (time*(2.1 + (i%3)*.35) + i*.618) % 1;
        const sx = 974 + (i*5)%13 + Math.sin(u*6+i)*1.1;
        const sy = 242 + u * (end - 246);
        ctx.globalAlpha = .72 * Math.sin(u * Math.PI);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx, Math.min(end, sy + 7 + u*8));
        ctx.stroke();
      }
      // Ballistic spray droplets arcing from the impact point
      for (let i=0;i<16;i++) {
        const a = (time*(2.2 + (i%4)*.28) + i*.31) % 1;
        const spread = ((i % 9) - 4) * 11.5;
        const peak = 26 + (i % 5) * 11;
        ctx.globalAlpha = .82 * Math.sin(a * Math.PI);
        const r = 1.3 + (i % 3) * .55;
        oval(980 + spread * a, end - peak * 4 * a * (1 - a), r, r, i%2 ? "#e8ffff" : "#bdf6fa");
      }
      ctx.restore();
    }
    if (api.seated && imageReady(faces)) {
      if (pair) { portrait(0,938); portrait(1,1024); }
      else portrait(0,980);
    }
    ctx.save();
    for (let i=0;i<8;i++) {
      const a = (time*.24+i*.37)%1;
      ctx.globalAlpha = amount*.075*Math.sin(a*Math.PI);
      const x = 833+i*44+11*Math.sin(a*6+i), y = back+38-a*100;
      const mist = ctx.createRadialGradient(x,y,0,x,y,18+26*a);
      mist.addColorStop(0,"#e2ffff");
      mist.addColorStop(1,"rgba(226,255,255,0)");
      ctx.fillStyle = mist;
      ctx.fillRect(x-44,y-44,88,88);
    }
    ctx.restore();
  }
  function portrait(row,x) {
    const w = faces.naturalWidth/4, h = faces.naturalHeight/2;
    const blink = (time+row*.7)%4.8 > 4.58 || (time+row*.4)%16 > 14;
    const turn = pair ? time%12 < 9 : time%14 > 11;
    const frame = Number(blink) + (turn ? 2 : 0);
    ctx.drawImage(faces,w*frame,h*row,w,h,x-60,245+Math.sin(time*1.4+row)*2,120,120);
  }
  // The first six rows hold complete walking frames. The last two contain
  // the same resting, blinking, turning and stretching poses as the home set.
  const swimRows = {right:0, left:1, down:2, up:3, downRight:4, upRight:5};
  function drawPlayer(silhouetteOnly = false) {
    if (api.seated || !imageReady(activeSwim())) return;
    ctx.save();
    ctx.translate(Math.round(player.x-camera.x),Math.round(player.y-camera.y));
    if (!silhouetteOnly) oval(0,-2,24,6,"#07100a55");
    drawSwimPose(false);
    ctx.restore();
  }
  function drawSwimPose(reflection) {
    const walking = controls.left || controls.right || controls.up || controls.down;
    const left = player.dir === "left" || player.facing < 0;
    let dir = player.dir;
    let index, flip = false;
    if (walking) {
      if (dir === "right" && left) dir = "left";
      if (reflection) dir = opposite[dir] || dir;
      flip = (dir === "upRight" || dir === "downRight") && left;
      const step = Math.floor(player.moveClock * player.walkFps * 8 / player.walkCycle.length) % 8;
      index = (swimRows[dir] ?? 2) * 8 + step;
    } else {
      const idle = player.idleClock, elapsed = idle - HOME_FACE_CAMERA_DELAY;
      const turn = elapsed >= 0 ? idleTurnFrame(homeMiriel,player,elapsed) : null;
      if (turn) {
        dir = ["right","downRight","upRight"].find(key => homeMiriel[key][0].image === turn.image) || "down";
      } else if (elapsed >= 0) dir = "down";
      if (reflection) dir = opposite[dir] || dir;
      if (dir === "down") {
        const edge = Math.min(elapsed % 16,3.6-elapsed % 16);
        if (reflection) index = idle % 4.25 > 3.27 && idle % 4.25 < 3.42 ? 53 : 52;
        else if (elapsed >= 0 && edge >= 0) {
          const pose = Math.min(5,Math.floor(Math.max(0,edge-.36)/.145));
          index = pose ? 56+pose : 52;
        } else {
          index = 52;
          const t = elapsed < 0 ? idle : elapsed % 16 - 3.6;
          for (const [start,pose] of homeStandingKeys) {
            if (t < start) break;
            index = 52+pose;
          }
        }
      } else {
        index = ({right:48,left:48,up:49,downRight:50,upRight:51})[dir] ?? 52;
        flip = dir !== "up" && left;
      }
    }
    const scale = currentHomePlayerScale();
    ctx.scale(flip ? -scale : scale,scale);
    ctx.drawImage(activeSwim(),(index%8)*192,Math.floor(index/8)*240,192,240,-96,-234,192,240);
  }
  function drawHud() {
    const id = state.homeLocation;
    const item = nearestHomeInteraction();
    const options = id === "bathroom" ? actions() : [];
    if (item) {
      const label = item.label;
      const extra = options.length > 1;
      const width = extra ? 500 : 370;
      const x = (VIEW_W-width)/2;
      drawGlassPanel(x,655,width,45,.82);
      drawPixelText("F",x+27,684,20,"#ffe38d","center");
      drawPixelText(label,x+50,683,16,"#fff0bd");
      if (extra) drawPixelText("Q ‹ "+(options.indexOf(item.action)+1)+"/"+options.length+" › E",x+width-18,683,15,"#9ee0cf","right");
    }
    if (state.homeMessageTime > 0) drawHudNotice(state.homeMessage,state.homeMessageTime,38,490);
    else if (durations[phase]) drawPixelText(t(phase),640,57,16,"#fff0bd","center");
    else if (id === "bathroom" && phase === "foamed" && !api.swimsuit)
      drawPixelText(t("bathBench"),640,57,16,"#fff0bd","center");
  }
  reset();
  return api;
})();
