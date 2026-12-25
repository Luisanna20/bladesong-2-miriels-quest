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
  let secretKatarina = null;
  function getKatarinaArt() {
    if (typeof bath !== "undefined" && bath.secretMode) {
      if (!secretKatarina) {
        secretKatarina = new Image();
        secretKatarina.src = "./assets/bathroom/secret-katarina.webp";
      }
      if (imageReady(secretKatarina)) return secretKatarina;
    }
    return art.katarina;
  }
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
    if (typeof bath !== "undefined" && bath.secretMode && !secretKatarina) {
      secretKatarina = new Image();
      secretKatarina.src = "./assets/bathroom/secret-katarina.webp";
    }
    keys.clear();
    play = sound;
    s = {foam,clock:0,age:0,phase:"choose",toy:1,returns:0,best:0,paused:false,
      x:0,z:0,vx:0,hand:0,kat:0,push:0,laugh:0,reach:0,facing:1,turn:1,bob:0,rings:[],trail:[],sprays:[]};
    state.screen = "bathToys";
    state.sceneFade = 0;
  }
  function ready() { return Object.values(art).every(imageReady); }
  function exit() {
    if (typeof bath !== "undefined" && bath.secretMode && !secretKatarina) {
      secretKatarina = new Image();
      secretKatarina.src = "./assets/bathroom/secret-katarina.webp";
    }
    keys.clear();
    state.screen = "home";
    state.sceneFade = .48;
    player.idleClock = player.moveClock = 0;
    s = null;
  }
  function pause() { keys.clear(); s.paused = true; }
  function choose(i) {
    if (s.paused || !ready()) return;
    Object.assign(s,{toy:i,phase:"ready",age:0,x:0,z:0,returns:0,laugh:0,reach:0,push:0,facing:1,turn:1,bob:0,trail:[],sprays:[]});
    play([380,790,1470][i]);
  }
  function ring(x,z) { s.rings.push({x,z,age:0}); }
  function splash(x,z,count=5,boost=1) {
    for (let i=0;i<count;i++) {
      const a = (i/count)*Math.PI*2 + s.clock*3.7;
      s.sprays.push({
        x, z,
        dx: Math.cos(a)*(14 + (i%3)*9)*boost,
        dy: -(26 + (i%4)*11)*boost,
        age: 0, maxAge: .36 + (i%3)*.09,
      });
    }
    if (s.sprays.length > 24) s.sprays.splice(0, s.sprays.length - 24);
  }
  function serve() {
    if (s.phase !== "returning") { s.x = 0; s.returns = 0; }
    s.phase = "incoming";
    s.reach = .36;
    s.z = s.age = 0;
    const sign = Math.abs(s.x) > .28 ? -Math.sign(s.x) : (Math.random()<.5 ? 1 : -1);
    s.vx = (sign * (.24 + Math.random()*.63) - s.x) * toys[s.toy].speed;
    s.facing = s.vx >= 0 ? 1 : -1;
    s.bob = .35;
    ring(s.x,0);
    splash(s.x,0,4,.85);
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
    if (typeof achievements !== "undefined") achievements.collect("bathToys", ["boat","duck","flaky"][s.toy]);
    s.best = Math.max(s.best,s.returns);
    s.phase = "outgoing";
    s.age = 0;
    // Offset contact steers the toy. A glancing push banks off the side.
    s.vx = (s.x-s.hand)*3.8 - s.x*.32;
    s.speed = .53 + .2 * Math.min(1,(s.z-.72)/.28);
    s.facing = Math.abs(s.vx) > .08 ? (s.vx >= 0 ? 1 : -1) : -s.facing;
    s.bob = .55;
    ring(s.x,s.z);
    splash(s.x,s.z,7,1.15);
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
    for (let i = s.trail.length - 1; i >= 0; i--) {
      s.trail[i].age += dt;
      if (s.trail[i].age > 1.35) s.trail.splice(i, 1);
    }
    for (let i = s.sprays.length - 1; i >= 0; i--) {
      s.sprays[i].age += dt;
      if (s.sprays[i].age >= s.sprays[i].maxAge) s.sprays.splice(i, 1);
    }
    const direction = Number(keys.has("KeyD") || keys.has("ArrowRight"))
      - Number(keys.has("KeyA") || keys.has("ArrowLeft"));
    s.hand = clamp(s.hand+direction*dt*1.65,-1,1);
    const approaching = s.phase === "outgoing" || s.phase === "returning";
    s.kat += ((approaching ? s.x : 0)-s.kat)*Math.min(1,dt*5);
    s.bob = Math.max(0, s.bob - dt * 2.2);
    const turnStep = Math.min(1, dt * 11);
    s.turn += (s.facing - s.turn) * turnStep;
    if (s.phase === "returning" && s.age>.52) return serve();
    if (s.phase !== "incoming" && s.phase !== "outgoing") return;
    s.x += s.vx*dt;
    if (Math.abs(s.x)>.95) {
      s.x = Math.sign(s.x)*.95;
      s.vx *= -.81;
      s.facing = s.vx >= 0 ? 1 : -1;
      s.bob = .45;
      ring(s.x,s.z);
      splash(s.x,s.z,5,.95);
    }
    const prevX = s.x, prevZ = s.z;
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
    const lastPt = s.trail[s.trail.length - 1];
    const distPt = lastPt ? Math.hypot(s.x - lastPt.x, (s.z - lastPt.z) * 1.4) : Infinity;
    if (distPt >= .038) {
      const dx = s.x - prevX, dz = s.z - prevZ;
      const len = Math.hypot(dx, dz) || 1;
      s.trail.push({ x: s.x, z: clamp(s.z, 0, 1), nx: -dz / len, nz: dx / len, age: 0 });
      if (s.trail.length > 36) s.trail.shift();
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
    // Calm lapping foam rim hugging the left & right marble tub walls + discrete sunlit sparkles.
    ctx.save();
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? 415 : 865;
      const x1 = side < 0 ? 0 : 1280;
      const y0 = 395, y1 = 575;
      for (const layer of [0, 1]) {
        ctx.beginPath();
        const inset = layer === 0 ? 5 : 15;
        for (let step = 0; step <= 24; step++) {
          const u = step / 24;
          const bx = x0 + (x1 - x0) * u - side * inset * (0.6 + 0.7 * u);
          const by = y0 + (y1 - y0) * u + Math.sin(u * 14 - s.clock * (2.1 - layer * 0.5) + side) * (1.8 + layer * 1.2);
          if (step === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
        }
        ctx.strokeStyle = layer === 0 ? "#e6ffff" : "#a8eef0";
        ctx.globalAlpha = layer === 0 ? .30 : .15;
        ctx.lineWidth = layer === 0 ? 2.1 : 1.3;
        ctx.stroke();
      }
    }
    for (let i = 0; i < 20; i++) {
      const sp = Math.sin(s.clock * (1.25 + (i % 5) * 0.25) + i * 2.13);
      if (sp <= 0.62) continue;
      const u = ((i * 73) % 100) / 100;
      const v = ((i * 41) % 100) / 100;
      const [gx, gy] = project((u - 0.5) * 1.65, 0.08 + v * 0.85);
      ctx.globalAlpha = Math.pow((sp - 0.62) / 0.38, 2) * 0.68;
      ctx.fillStyle = i % 2 ? "#fff9d8" : "#e2ffff";
      const sz = i % 3 === 0 ? 2.5 : 1.6;
      ctx.fillRect(Math.round(gx), Math.round(gy), sz, sz);
    }
    ctx.restore();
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
    const katArt = getKatarinaArt();
    ctx.drawImage(katArt,pose%2?614:95,pose>=2?646:8,500,615,kx-136,ky-334,272,334);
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
    // Curved sailed-path double-arm wake behind the gliding toy (bends naturally on bank bounces).
    if (s.trail && s.trail.length >= 2) {
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < s.trail.length - 1; i++) {
        const p0 = s.trail[i], p1 = s.trail[i + 1];
        if (Math.hypot(p1.x - p0.x, p1.z - p0.z) > .35) continue;
        const u0 = p0.age / 1.35, u1 = p1.age / 1.35, uMid = (u0 + u1) * .5;
        if (uMid >= 1) continue;
        const env = Math.sin(Math.min(1, uMid * 5.5) * Math.PI * .5) * Math.pow(1 - uMid, 1.25);
        if (env < .02) continue;
        const [x0, y0] = project(p0.x, p0.z);
        const [x1, y1] = project(p1.x, p1.z);
        const sc0 = 1 + p0.z * .85, sc1 = 1 + p1.z * .85;

        // Soft center wash
        ctx.globalAlpha = env * .16;
        ctx.strokeStyle = "#9cf2f2";
        ctx.lineWidth = (6 + uMid * 14) * sc1;
        ctx.beginPath(); ctx.moveTo(x0, y0 + 2); ctx.lineTo(x1, y1 + 2); ctx.stroke();

        // Twin curved foam arms spreading outward in screen space
        const w0 = (14 + Math.pow(u0, .8) * 44) * sc0;
        const w1 = (14 + Math.pow(u1, .8) * 44) * sc1;
        for (const side of [-1, 1]) {
          const brk = .70 + .30 * Math.sin(s.clock * 5 - uMid * 11 + side * 1.6);
          ctx.globalAlpha = env * .58 * brk;
          ctx.strokeStyle = uMid < .42 ? "#ecffff" : "#b8f4f4";
          ctx.lineWidth = Math.max(1.1, (2.6 - uMid * 1.3) * sc1);
          ctx.beginPath();
          ctx.moveTo(x0 + p0.nx * side * w0, y0 + 2 + p0.nz * side * w0 * .28);
          ctx.lineTo(x1 + p1.nx * side * w1, y1 + 2 + p1.nz * side * w1 * .28);
          ctx.stroke();
        }
      }
      ctx.restore();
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
      const absTurn = Math.abs(s.turn);
      const turnSign = s.turn >= 0 ? 1 : -1;
      // Keep bulky 3D silhouette during quick turn (never paper-thin) + gentle squash-and-stretch bob
      const scaleX = turnSign * (.64 + .36 * absTurn);
      const bobWave = Math.sin(s.clock * 4.2) * 2.2 + Math.sin(s.bob * Math.PI * 2) * s.bob * 5;
      const scaleY = 1 + (1 - absTurn) * .08 - Math.sin(s.clock * 4.2) * .018;
      const tilt = .085 * Math.sin(s.clock * 3.1) + .09 * s.vx + (1 - absTurn) * .07 * turnSign;
      const toyY = y + bobWave + 4;

      // Soft contact shadow on water surface (shifted slightly left away from sunlit right window)
      ctx.save();
      const shadowGrad = ctx.createRadialGradient(x - size * .06, y + 3, size * .08, x - size * .06, y + 3, size * .56);
      shadowGrad.addColorStop(0, "rgba(4, 24, 30, 0.42)");
      shadowGrad.addColorStop(0.65, "rgba(6, 36, 44, 0.18)");
      shadowGrad.addColorStop(1, "rgba(6, 36, 44, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(x - size * .06, y + 3, size * .56, size * .16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Water reflection
      ctx.save();
      ctx.translate(x, y + 2);
      ctx.scale(scaleX, -.30);
      ctx.globalAlpha = .20;
      toy(s.toy, 0, 1, size);
      ctx.restore();

      // Ripple ring under toy
      ripple(x, y + 1, size * (.54 + .04 * Math.sin(s.clock * 3.6)), .68);

      // Toy body clipped slightly at the waterline so it sits IN the water with volume
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - size, y - size * 1.5, size * 2, size * 1.5 + 3);
      ctx.clip();
      ctx.translate(x, toyY);
      ctx.rotate(tilt);
      ctx.scale(scaleX, scaleY);
      toy(s.toy, 0, 5, size);
      // Warm rim highlight on the sunlit window side (right) for subtle 3D rounding
      const hlGrad = ctx.createRadialGradient(size * .22 * turnSign, -size * .48, size * .04, size * .16 * turnSign, -size * .42, size * .42);
      hlGrad.addColorStop(0, "rgba(255, 248, 210, 0.24)");
      hlGrad.addColorStop(1, "rgba(255, 248, 210, 0)");
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = hlGrad;
      ctx.beginPath();
      ctx.ellipse(size * .14 * turnSign, -size * .42, size * .34, size * .28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Subtle bright foam waterline hugging the base of the floating toy
      ctx.save();
      ctx.globalAlpha = .52;
      ctx.strokeStyle = "#e6ffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(x, y + 2, size * .40 * Math.abs(scaleX), size * .09, 0, .15 * Math.PI, .85 * Math.PI);
      ctx.stroke();
      ctx.restore();
      // Ballistic pixel spray droplets from pushes and side-wall banks
      if (s.sprays && s.sprays.length) {
        ctx.save();
        for (const sp of s.sprays) {
          const [sx, sy] = project(sp.x, sp.z);
          const p = sp.age / sp.maxAge;
          const sc = 1 + sp.z * .75;
          const px = sx + sp.dx * sp.age * sc;
          const py = sy + (sp.dy * sp.age + 95 * sp.age * sp.age) * sc;
          ctx.globalAlpha = Math.sin(p * Math.PI) * .82;
          ctx.fillStyle = "#ecffff";
          const sz = (1.8 + (1 - p) * 1.4) * sc;
          ctx.fillRect(Math.round(px), Math.round(py), sz, sz);
        }
        ctx.restore();
      }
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
