"use strict";

// Depth runs from Katarina (0) to Miriel (1). Project after simulating each pass.
const bathToys = (() => {
  const labels = {
    ru: ["Кораблик","Уточка","Флэки","Передачи","Рекорд","Выйти","Пауза","Продолжить",
      "Выбери игрушку  ·  1  2  3","Щелчок или пробел — Катарина подаст",
      "Подведи руки под игрушку  ·  Щелчок или пробел — толкнуть","Толкай!","Ещё раз?  ·  Щелчок или пробел","Мышь или A / D","Загрузка…"],
    uk: ["Кораблик","Качечка","Флекі","Передачі","Рекорд","Вийти","Пауза","Продовжити",
      "Обери іграшку  ·  1  2  3","Клацни або натисни пробіл — Катаріна подасть",
      "Підведи руки під іграшку  ·  Клацни або натисни пробіл","Штовхай!","Ще раз?  ·  Клацни або натисни пробіл","Миша або A / D","Завантаження…"],
    en: ["Sailboat","Duck","Flecky","Returns","Best","Exit","Pause","Resume",
      "Choose a toy  ·  1  2  3","Click or press Space for Katarina to serve",
      "Line up your hands  ·  Click or press Space to push","Push!","Again?  ·  Click or press Space","Mouse or A / D","Loading…"],
  };
  const art = {};
  const keys = new Set();
  const sprites = [[66,0,606,704],[805,96,545,570],[1435,120,692,551]];
  const toys = [{speed:.43},{speed:.48},{speed:.52}];
  let s, play;
  function start(foam, sound) {
    if (!art.view) {
      for (const name of ["view","hands","katarina","toys"]) art[name] = new Image();
      art.view.src = "./assets/bathroom/view.webp";
      art.hands.src = "./assets/bathroom/hands.webp";
      art.katarina.src = "./assets/bathroom/katarina.webp";
      art.toys.src = "./assets/bathroom/toys.webp";
    }
    keys.clear();
    play = sound;
    s = {foam,clock:0,age:0,phase:"choose",toy:1,returns:0,best:0,paused:false,
      x:0,z:0,vx:0,hand:0,kat:0,push:0,laugh:0,reach:0,yaw:0,spin:0,rings:[]};
    state.screen = "bathToys";
    state.sceneFade = 0;
  }
  function ready() { return Object.values(art).every(imageReady); }
  function exit() {
    keys.clear();
    state.screen = "home";
    state.sceneFade = .48;
    player.idleClock = player.moveClock = 0;
    s = null;
  }
  function pause() { keys.clear(); s.paused = true; }
  function choose(i) {
    if (s.paused || !ready()) return;
    Object.assign(s,{toy:i,phase:"ready",age:0,x:0,z:0,returns:0,laugh:0,reach:0,push:0,yaw:0,spin:0});
    play([380,790,1470][i]);
  }
  function ring(x,z) { s.rings.push({x,z,age:0}); }
  function serve() {
    if (s.phase !== "returning") { s.x = 0; s.returns = 0; }
    s.phase = "incoming";
    s.reach = .36;
    s.z = s.age = 0;
    const sign = Math.abs(s.x) > .28 ? -Math.sign(s.x) : (Math.random()<.5 ? 1 : -1);
    s.vx = (sign * (.24 + Math.random()*.63) - s.x) * toys[s.toy].speed;
    s.spin = (Math.sign(s.vx) || sign) * (2.2 + Math.random() * 1.8);
    ring(s.x,0);
    play(325);
  }
  function reachable() {
    return s.phase === "incoming" && s.z >= .72 && Math.abs(s.x-s.hand)<.24;
  }
  function push() {
    if (!ready()) return;
    if (s.paused) { s.paused = false; return; }
    if (s.phase === "choose") return;
    if (s.phase === "ready" || s.phase === "miss") return serve();
    if (s.phase !== "incoming" || s.push > .12) return;
    s.push = .27;
    if (!reachable()) return;
    s.returns++;
    s.best = Math.max(s.best,s.returns);
    s.phase = "outgoing";
    s.age = 0;
    // Offset contact steers the toy. A glancing push banks off the side.
    s.vx = (s.x-s.hand)*3.8 - s.x*.32;
    s.speed = .53 + .2 * Math.min(1,(s.z-.72)/.28);
    s.spin = clamp(s.spin * .35 + (s.x - s.hand) * 16 + (Math.sign(s.vx) || 1) * 2.4, -9, 9);
    ring(s.x,s.z);
    play([430,890,1540][s.toy]);
  }
  function move(x) { if (!s.paused) s.hand = clamp((x-640)/478,-1,1); }
  function click(x,y) {
    if (y < 78 && x >= 1100) return exit();
    if (y < 78 && x >= 940) return s.paused ? push() : pause();
    if (s.paused) return push();
    if (s.phase === "choose") {
      if (y>=458 && y<=634 && x>=325 && x<955) choose(Math.floor((x-325)/210));
      return;
    }
    if (x<226 && y<86) { s.phase="choose"; return; }
    move(x);
    push();
  }
  function key(code) {
    if (code === "Escape") return exit();
    if (code === "KeyP") return s.paused ? push() : pause();
    if (code === "Space" || code === "Enter" || code === "KeyF") return push();
    if (/^(Digit|Numpad)[123]$/.test(code)) return choose(Number(code.slice(-1))-1);
    if (!s.paused) keys.add(code);
  }
  function update(dt) {
    if (s.paused || !ready()) return;
    s.clock += dt;
    s.age += dt;
    for (const name of ["push","reach","laugh"]) s[name] = Math.max(0,s[name]-dt);
    for (const r of s.rings) r.age += dt;
    while (s.rings[0]?.age > .85) s.rings.shift();
    const direction = Number(keys.has("KeyD") || keys.has("ArrowRight"))
      - Number(keys.has("KeyA") || keys.has("ArrowLeft"));
    s.hand = clamp(s.hand+direction*dt*1.65,-1,1);
    const approaching = s.phase === "outgoing" || s.phase === "returning";
    s.kat += ((approaching ? s.x : 0)-s.kat)*Math.min(1,dt*5);
    s.yaw += s.spin * dt;
    s.spin *= Math.pow(.42, dt);
    if (s.phase === "returning" && s.age>.52) return serve();
    if (s.phase !== "incoming" && s.phase !== "outgoing") return;
    s.x += s.vx*dt;
    if (Math.abs(s.x)>.95) {
      s.x = Math.sign(s.x)*.95;
      s.vx *= -.81;
      s.spin = clamp(-s.spin * .7 + Math.sign(s.vx) * 3.4, -9, 9);
      ring(s.x,s.z);
    }
    if (s.phase === "incoming") {
      s.z += dt*toys[s.toy].speed;
      if (s.z>1.06) {
        s.phase = "miss"; s.laugh = 1.35; s.age = 0;
        ring(s.x,1);
      }
    } else {
      s.z -= dt*s.speed;
      if (s.z<=0) {
        s.z = 0; s.phase = "returning"; s.age = 0;
        if (s.returns%3===0) s.laugh = .45;
        ring(s.x,0);
      }
    }
  }
  function project(x,z) {
    return [640+x*(157+321*z),435+z*(98+94*z)];
  }
  function toy(i,x,y,size) {
    const [sx,sy,w,h] = sprites[i];
    ctx.drawImage(art.toys,sx,sy,w,h,x-size/2,y-size*h/w,size,size*h/w);
  }
  function ripple(x,y,r,alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#c6ffff";
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.ellipse(x,y,r,r*.19,0,0,2*Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  function water() {
    ctx.drawImage(art.view,0,0,1280,720);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(415,395); ctx.lineTo(865,395); ctx.lineTo(1280,575);
    ctx.lineTo(1280,720); ctx.lineTo(0,720); ctx.lineTo(0,575); ctx.closePath(); ctx.clip();
    ctx.globalAlpha = .69;
    for (let y=395;y<720;y+=3) {
      const wave = Math.sin(y*.135+s.clock*2.2) + .57*Math.sin(.08*y-s.clock*2.9);
      ctx.drawImage(art.view,8,y*941/720,1656,3*941/720,-6+wave*4,y,1292,3);
    }
    ctx.globalAlpha = 1;
    if (s.foam) {
      for (let i=0;i<160;i++) {
        const side = i%2 ? 1 : -1;
        const k = [.13,.53,.93][i%3] + .1*Math.sin(i*2.7);
        const x = 640+side*(214+350*k+9*Math.sin(i)) + Math.sin(s.clock+i)*3;
        const y = 404+156*k + 6*Math.cos(i);
        const r = 1.5+(i*13%7)*(.4+k*.55);
        ctx.fillStyle = "#b5faff55";
        ctx.strokeStyle = "#e9ffffa0";
        ctx.lineWidth = .8;
        ctx.beginPath();
        ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fff5cfce";
        ctx.fillRect(x-r*.55,y-r*.62,r*.45,r*.34);
      }
    }
    ctx.restore();
  }
  function draw() {
    const w = labels[state.lang] || labels.en;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    if (!ready()) {
      drawPixelText(w[14],640,360,18,"#fff","center");
      ctx.restore(); return;
    }
    water();
    const kx = 640 + 155*s.kat;
    const pose = s.reach>0 ? 2 : s.laugh>0 ? 3 : s.clock%4.4>4.26 ? 1 : 0;
    const ky = 444+Math.sin(s.clock*2.3)*2;
    ctx.drawImage(art.katarina,pose%2?614:95,pose>=2?646:8,500,615,kx-136,ky-334,272,334);
    // Cover the sprite cutoff with a moving strip of the same water.
    ctx.save();
    for (const offset of [0,6]) {
      ctx.beginPath();
      ctx.moveTo(kx-120,ky+5);
      for (let j=-120;j<=120;j+=4) {
        ctx.lineTo(kx+j,ky-26+offset+3*Math.sin(s.clock*2+j*.09)-j*j*.0005);
      }
      ctx.lineTo(kx+120,ky+5);
      ctx.clip();
      ctx.globalAlpha = offset ? 1 : .56;
      ctx.drawImage(art.view,0,0,1280,720);
    }
    ctx.restore();
    ripple(kx,ky-24,110+5*Math.sin(s.clock),.44);
    for (const r of s.rings) {
      const [x,y] = project(r.x,r.z);
      ripple(x,y,(26+83*r.age)*(1+r.z*.65),.74*(1-r.age/.85));
    }
    const panel = (x,y,width,height,text,size=16) => {
      drawGlassPanel(x,y,width,height,.8);
      drawPixelText(text,x+width/2,y+height/2+size*.34,size,"#ffefbd","center");
    };
    if (s.phase === "choose") {
      panel(448,19,384,47,w[8],18);
      for (let i=0;i<3;i++) {
        const x=430+i*210;
        drawGlassPanel(x-96,458,192,176,.78);
        toy(i,x,584,101);
        drawPixelText((i+1)+"  "+w[i],x,615,18,"#fff1b6","center");
      }
    } else {
      const [x,y] = project(s.x,s.z);
      const size = (s.toy===0?78:72)*(1+s.z*.87);
      const yawAngle = s.yaw + (s.phase === "ready" ? .25 * Math.sin(s.clock * 1.4) : 0);
      const cosYaw = Math.cos(yawAngle);
      const turnX = (cosYaw >= 0 ? 1 : -1) * (.28 + .72 * Math.abs(cosYaw));
      const tilt = .065 * Math.sin(s.clock * 3.2) + .09 * Math.sin(yawAngle) + .05 * s.vx;
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(turnX,-.32);
      ctx.globalAlpha = .21;
      toy(s.toy,0,1,size);
      ctx.restore();
      ripple(x,y,size*.56,.68);
      ctx.save();
      ctx.translate(x,y+Math.sin(s.clock*4)*2);
      ctx.rotate(tilt);
      ctx.scale(turnX,1);
      toy(s.toy,0,4,size);
      ctx.restore();
      ctx.drawImage(art.hands,640+s.hand*478-161,543-55*Math.sin(Math.PI*s.push/.27),322,322);
      panel(20,18,198,54,"‹  "+w[s.toy]+"   1–3");
      panel(239,18,310,54,w[3]+"  "+s.returns+"     "+w[4]+"  "+s.best);
      const hint = s.phase==="ready" ? w[9] : s.phase==="miss" ? w[12] : reachable() ? w[11] : "";
      if (hint) panel(640-(reachable()?86:263),68,reachable()?172:526,40,hint);
      if (s.phase==="ready") {
        panel(323,475,634,44,w[10]);
        panel(534,523,212,36,w[13],14);
      }
    }
    panel(942,18,150,50,s.paused?w[7]:w[6]);
    panel(1105,18,154,50,w[5]+"  Esc");
    if (s.paused) panel(485,324,310,66,w[6]+"  ·  P",22);
    ctx.restore();
  }
  return {start,draw,update,key,move,click,pause,release:code=>keys.delete(code),get game(){return s;}};
})();
