"use strict";

// Lid centers, dimensions, horizontal skew, and walkable landing points.
// Entries are ordered in groups of three for successive wrong answers.
const cryptGraves = (() => {
  const graves = [
    [195,411,53,81,-33,312,423], [1468,377,51,77,33,1350,400], [807,805,157,49,0,811,713],
    [238,313,54,78,-37,342,340], [1414,278,51,69,30,1340,359], [493,846,152,44,-4,496,741],
    [145,535,55,112,-41,265,547], [1451,814,66,68,19,1425,707], [1159,846,153,43,5,1156,740],
    [350,828,80,78,-13,364,718], [1548,798,61,77,26,1460,681], [1332,830,135,66,10,1310,729],
    [141,772,75,96,-34],
  ].map(([x,y,w,h,skew,landX,landY]) => ({x,y,w,h,skew,landX,landY}));
  const traveler = graves.at(-1);
  const scrape = new Audio("./assets/audio/doors/crypt-lid.mp3");
  const atlas = new Image();
  atlas.src = "./assets/effects/crypt-graves.webp";
  const crops = [[51,0,129,289],[241,0,147,283],[420,0,225,285],[655,13,209,273]];
  let inspected, next;
  // One archer per coffin. Those who fell leave theirs empty even if Miriel walks out
  // and returns; the survivors lie down again. Only a new chapter or a loaded save fills them all.
  function reset(refill = false) {
    inspected = null;
    next = 0;
    for (const g of graves) {
      g.spent = !refill && (g.spent || (!!g.guard && g.guard.hp <= 0));
      g.open = 0;
      g.guard = null;
    }
  }
  reset(true);

  function distance(g) {
    return Math.hypot(player.x - g.x, player.y - g.y);
  }
  function interaction() {
    let grave, best = 134;
    for (const g of graves) {
      const d = distance(g);
      if (d < best) { best = d; grave = g; }
    }
    if (!grave || grave.guard?.state === "spawning") return null;
    const reading = grave === traveler && inspected === traveler;
    const key = reading ? "cryptReadTraveler" : inspected === grave ? "cryptCloseGrave" : "cryptOpenGrave";
    return {kind:"cryptGrave", grave, x:grave.x, y:grave.y, label:t(key), distance:best};
  }
  function activate(g) {
    if (g === traveler && inspected === g) {
      if (g.open === 1) startCombatCinematic("travelerNote");
      return;
    }
    inspected = inspected === g ? null : g;
  }
  function update(dt) {
    if (inspected && distance(inspected) > 144) inspected = null;
    for (const g of graves) {
      const rising = g.guard?.state === "spawning" && g.guard.stateTime >= 0;
      const opening = rising || inspected === g;
      if (state.sfxVolume && ((opening && !g.open) || (!opening && g.open === 1))) {
        playSfx(scrape, g.guard?.state === "spawning" ? .23 : .36);
      }
      g.open = clamp(g.open + dt * (opening ? 2.05 : -1.75), 0, 1);
    }
  }
  function wake() {
    // Three guards per mistake while there are any left. Returns how many rise.
    const count = graves.length - 1;
    let spawned = 0;
    for (let i = 0; i < count && spawned < 3; i++) {
      const g = graves[next];
      next = (next + 1) % count;
      if (g.guard || g.spent) continue;
      const guard = createSkeletonArcher(g.x, g.y);
      guard.state = "spawning";
      guard.stateTime = -0.22 * spawned++;
      guard.grave = g;
      g.guard = guard;
      setZombieDirection(guard, g.landX - g.x, g.landY - g.y);
      zombies.push(guard);
    }
    return spawned;
  }
  function ease(p) {
    p = clamp(p, 0, 1);
    return p * p * (3 - 2 * p);
  }
  function climb(guard) {
    const g = guard.grave;
    const step = ease((guard.stateTime - 1.02) / 0.72);
    guard.x = lerp(g.x, g.landX, step);
    guard.y = lerp(g.y, g.landY, step);
    guard.walkDistance = step * 54;
    if (step === 1) {
      guard.state = "walk";
      guard.stateTime = 0;
      guard.grave = null;
    }
  }
  function drawClimb(guard, frame, x, y) {
    const rise = ease((guard.stateTime - .42) / .65);
    if (!rise) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x-100, y-200, 200, 210);
    ctx.clip();
    ctx.globalAlpha = Math.min(1, rise * 3);
    const lift = Math.sin(Math.PI * ease((guard.stateTime - 1.02) / .72)) * 12;
    drawSpriteFrame(frame, x, y + (1-rise)*frame.anchorY*guard.scale - lift, guard.scale, frame.flip);
    ctx.restore();
  }

  // Everyone here is about as tall as the standing archer; lengths are in map pixels.
  // Depth is foreshortened like the floor, and nobody is squeezed to fit a coffin.
  const GROUND = .8, RIM = 6;
  const lengths = [90, 78, 80, 78];
  const tinted = new Map();
  // Bodies are painted after the room has been darkened, so they carry its shade with them.
  function shaded(id) {
    let tile = tinted.get(id);
    if (!tile) {
      const [sx,sy,sw,sh] = crops[id];
      tile = document.createElement("canvas");
      // Halved once with good filtering: a direct reduction makes the thin bones shimmer.
      tile.width = Math.round(sw/2);
      tile.height = Math.round(sh/2);
      const c = tile.getContext("2d");
      c.imageSmoothingQuality = "high";
      c.drawImage(atlas,sx,sy,sw,sh,0,0,tile.width,tile.height);
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = `rgba(4,4,12,${id > 1 ? .4 : .24})`;
      c.fillRect(0,0,tile.width,tile.height);
      tinted.set(id,tile);
    }
    return tile;
  }
  function body(id, scale, opacity = 1) {
    const [,,sw,sh] = crops[id], h = lengths[id]*scale, w = h*sw/sh;
    ctx.globalAlpha = opacity;
    ctx.shadowColor = "rgba(0,0,0,.85)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(shaded(id), -w/2, -h/2, w, h);
    ctx.shadowColor = "transparent";
    ctx.globalAlpha = 1;
  }
  // The painted stone edge stays in place; only the hollow inside it is drawn.
  function drawHollow(w, h) {
    const x = -w/2+RIM, y = -h/2+RIM, iw = w-2*RIM, ih = h-2*RIM;
    const wall = Math.min(9, ih*.15);
    const floor = ctx.createLinearGradient(0,y,0,y+ih);
    floor.addColorStop(0,"#0c0908");
    floor.addColorStop(1,"#1d1612");
    ctx.fillStyle = floor;
    ctx.fillRect(x,y,iw,ih);
    // Far wall faces the viewer, the side walls only catch a little light.
    const stone = ctx.createLinearGradient(0,y,0,y+wall);
    stone.addColorStop(0,"#3b3229");
    stone.addColorStop(1,"#1b1512");
    ctx.fillStyle = stone;
    ctx.fillRect(x,y,iw,wall);
    ctx.fillStyle = "rgba(8,6,6,.7)";
    for (let k = x+13; k < x+iw-4; k += 17) ctx.fillRect(Math.round(k),y+1,1,wall-1);
    ctx.fillStyle = "rgba(66,55,44,.55)";
    ctx.fillRect(x,y,2,ih);
    ctx.fillRect(x+iw-2,y,2,ih);
    ctx.fillStyle = "rgba(0,0,0,.6)";
    ctx.fillRect(x-1,y-1,iw+2,1);
    return {x, y, iw, ih, wall};
  }
  // A worn burial sheet, with frayed ends that never move.
  function drawSheet(w, h, seed) {
    ctx.fillStyle = "rgba(58,42,34,.42)";
    ctx.beginPath();
    ctx.moveTo(-w/2,-h/2);
    ctx.lineTo(w/2,-h/2+1);
    for (let i = 0; i <= 7; i++) ctx.lineTo(w/2-w*i/7, h/2-(i%2 ? 4 : 0)-(seed*(i+3)%5)*.7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(16,11,10,.35)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  function drawGrave(g, time) {
    const {x,y,w,h,skew} = g;
    const slide = ease(g.open);
    const horizontal = w > h * 1.5;
    ctx.save();
    ctx.translate(x,y);
    ctx.transform(1,0,skew/h,1,0,0);
    const hollow = drawHollow(w, h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(hollow.x,hollow.y,hollow.iw,hollow.ih);
    ctx.clip();
    if (!g.spent && (!g.guard || (g.guard.state === "spawning" && g.guard.stateTime < .65))) {
      const id = g === traveler ? 1 : 0;
      const [,,sw,sh] = crops[id];
      const room = hollow.ih - hollow.wall - (horizontal ? 0 : 3);
      // Length and width of the body as they fall across the opening.
      const long = lengths[id]*(horizontal ? 1 : GROUND), wide = lengths[id]*sw/sh*(horizontal ? GROUND : 1);
      const scale = Math.min(1, (horizontal ? hollow.iw-8 : room)/long, (horizontal ? room : hollow.iw-3)/wide);
      ctx.save();
      ctx.translate(0,hollow.wall/2);
      ctx.scale(1,GROUND);
      if (horizontal) ctx.rotate(x < 900 ? -Math.PI/2 : Math.PI/2);
      drawSheet(lengths[id]*scale*.4, lengths[id]*scale*.94, x);
      const opacity = g.guard ? 1-ease((g.guard.stateTime-.42)/.23) : 1;
      body(id, scale, opacity);
      if (g === traveler) {
        const u = lengths[id]*scale;
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = .3 + .18*Math.sin(time*3);
        ctx.shadowColor = "#ffc04c";
        ctx.shadowBlur = 8;
        ctx.fillStyle = "#ffe8ae";
        ctx.fillRect(-u*.035,-u*.25,u*.13,u*.12);
      }
      ctx.restore();
    }
    // The far end lies deeper in the shade of the stone.
    const shade = ctx.createLinearGradient(0,hollow.y+hollow.wall,0,hollow.y+hollow.wall+hollow.ih*.45);
    shade.addColorStop(0,"rgba(3,2,6,.5)");
    shade.addColorStop(1,"rgba(3,2,6,0)");
    ctx.fillStyle = shade;
    ctx.fillRect(hollow.x,hollow.y+hollow.wall,hollow.iw,hollow.ih);
    ctx.restore();
    ctx.restore();

    // Slide the relief already painted on the map. Clip in world coordinates
    // so the carved figure, chips and candlelight match exactly when shut.
    ctx.save();
    // An open lid still rests its edge on the coffin.
    if (y > 700) ctx.translate(skew*.78*slide, (h-RIM)*slide);
    else ctx.translate(Math.sign(x-836)*(w-RIM)*slide, -3*slide);
    ctx.beginPath();
    ctx.moveTo(x-w/2-skew/2,y-h/2);
    ctx.lineTo(x+w/2-skew/2,y-h/2);
    ctx.lineTo(x+w/2+skew/2,y+h/2);
    ctx.lineTo(x-w/2+skew/2,y+h/2);
    ctx.closePath();
    ctx.shadowColor = "#000";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = "#100e0e";
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.clip();
    const left = Math.floor(x-(w+Math.abs(skew))/2)-1, top = Math.floor(y-h/2)-1;
    const dw = w+Math.abs(skew)+2;
    ctx.drawImage(locationImages.cryptBrazier,left,top,dw,h+2,left,top,dw,h+2);
    // Match the shade of the room, or the lid would brighten the moment it moves.
    ctx.fillStyle = `rgba(0, 2, 10, ${cryptDarkness.cryptBrazier})`;
    ctx.fillRect(left,top,dw,h+2);
    ctx.restore();
  }
  function draw(time) {
    if (!imageReady(atlas) || !imageReady(locationImages.cryptBrazier)) return;
    ctx.save();
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    ctx.imageSmoothingEnabled = true;
    for (const [id,x,y,rotation] of [[2,525,388,-1.18],[3,1038,642,1.1],[2,1276,493,2.35]]) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(1,GROUND);
      ctx.rotate(rotation);
      body(id, 1);
      ctx.restore();
    }
    for (const g of graves) if (g.open > 0) drawGrave(g, time);
    ctx.restore();
  }
  return {reset, interaction, activate, update, wake, climb, drawClimb, draw};
})();
