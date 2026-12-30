"use strict";

// A bend between the undercroft's north passage and the gallery's west door.
const twinBlades = (() => {
  const entry={x:375,y:796,dir:"up"}, fromGallery={x:1490,y:463,dir:"left"};
  const atlas=new Image();
  atlas.src="./assets/characters/twin-blades-painted.webp";
  // The same frames at half size: only the light that seeps out of the bones.
  const soul=new Image();
  soul.src="./assets/characters/twin-blades-soul.webp";
  const exposure=5, strikeRadius=82;
  const appearTime=.4, ambushWindup=1, warning=appearTime+ambushWindup;
  const WINDUP=.72;
  // A sidestepped guard may turn on his heel and use the other blade at once.
  const SECOND=.55, SECOND_WINDUP=.46;
  // Once one guard has committed, a partner may follow him in from another side.
  const STAGGER=.42;
  const HP=10;
  // Ragged step: short rushes with a sideways weave, broken by dead stops.
  const RUSH=250, LIT_RUSH=185, CREEP=30;
  // Shadow slip: a guard on his feet slides out of the way of an ordinary arrow.
  // Light, fire and charged arrows are too fast for him, and so is the next arrow.
  const SLIP_TIME=.15, SLIP_LENGTH=78, SLIP_REST=1;
  let nightMap;
  // Bake the cold light onto the stone once, in world space. The live flames
  // and their flicker are drawn separately by the crypt renderer.
  function moonless(map,lights) {
    if(nightMap) return nightMap;
    nightMap=document.createElement("canvas");
    nightMap.width=HOME_MAP_W; nightMap.height=HOME_MAP_H;
    const g=nightMap.getContext("2d");
    g.fillStyle="#151f34";
    g.fillRect(0,0,HOME_MAP_W,HOME_MAP_H);
    const pool=(x,y,w,h,center,edge)=>{
      g.save();
      g.translate(x,y);g.scale(w,h);
      const gradient=g.createRadialGradient(0,0,0,0,0,1);
      gradient.addColorStop(0,center);
      gradient.addColorStop(.46,edge);
      gradient.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle=gradient;g.fillRect(-1,-1,2,2);
      g.restore();
    };
    g.globalCompositeOperation="lighter";
    for(const [x,y] of lights) {
      pool(x,y-9,144,168,"#68cfff","#164983");
      const side=x<130?1:x>1520?-1:0;
      pool(x+side*66,y+(y<200?114:y>750?-57:47),180,side?86:124,"#154575","#092449");
    }
    // A trace of reflected blue picks out the crossed blades in the recesses.
    for(const x of [427,840,1246]) pool(x,112,112,134,"#0d2440","#08152a");
    // Extinguish the amber candle clusters painted into the original map.
    g.globalCompositeOperation="source-over";
    for(const x of [268,506,764,921,1176,1414]) pool(x,184,79,78,"#080d19","#0c162e");
    for(const x of [274,470,879,1203,1460]) pool(x,783,81,73,"#080d19","#0c162e");
    g.globalCompositeOperation="multiply";
    g.drawImage(map,0,0,HOME_MAP_W,HOME_MAP_H);
    return nightMap;
  }
  let stepIn, awake, lastJumper, attackGap, intro=1;
  function zoom() {
    return state.twinBladesCleared ? 1 : lerp(.785,1,intro*intro*(3-2*intro));
  }
  function frameRoom() {
    const z=zoom();
    camera.x=clamp(player.x-VIEW_W*.46/z,0,HOME_MAP_W-VIEW_W/z);
    camera.y=clamp(player.y-VIEW_H*.54/z,0,HOME_MAP_H-VIEW_H/z);
  }
  function walkable(x,y) {
    return (x>=123 && x<=1521 && y>=246 && y<=747)
      || (x>=324 && x<=433 && y>=733 && y<=925)
      || (x>=1500 && x<=1645 && y>=408 && y<=521);
  }
  const shrines=[427,840,1246], offsets=[.24,0,.48];
  // One stereo cue with stone stops at 1.09, 1.33 and 1.57 seconds.
  const tombSound=new Audio("./assets/audio/doors/three-tombs.mp3");
  tombSound.preload="auto";
  const opening=()=>state.combatCinematic==="bladeTombs";
  let elapsed=0;
  let previewPending=false;
  function waitForPreview() {
    previewPending=opening();
  }
  function startPreview() {
    if(!previewPending) return false;
    previewPending=false;
    if(cryptMusic.paused) tryPlayCryptMusic();
    return true;
  }
  const sounds=new Set();
  function cue(clip,gain) {
    if (!state.sfxVolume) return;
    const sound=playSfx(clip,gain);
    sounds.add(sound);
    sound.addEventListener("ended",()=>sounds.delete(sound),{once:true});
  }
  function pauseTombs(paused) {
    for(const sound of sounds) {
      if(paused) sound.pause();
      else if(!sound.ended) sound.play().catch(()=>{});
    }
  }
  function resetTombs() {
    previewPending=false;
    for(const sound of sounds) {sound.pause();activeSfx.delete(sound);}
    sounds.clear();
    elapsed=0;
    if(opening()) state.combatCinematic=null;
  }
  function endTombs() {
    resetTombs();
    for(const e of zombies) {
      e.y=302;
      e.stateTime=0;
    }
  }
  function smooth(x) {
    const v=clamp(x,0,1);
    return v*v*(3-2*v);
  }
  function advanceTombs(dt) {
    if(previewPending || !imageReady(atlas) || !imageReady(locationImages.twinBlades)) return;
    const previous=elapsed;
    elapsed+=dt;
    if(previous<.55 && elapsed>=.55) cue(tombSound,.46);
    for(const e of zombies) {
      const t=elapsed-.55-offsets[e.slot];
      // Step out of the recess, over the stone lip, then down onto the tiles.
      e.y=175+42*smooth((t-1.05)/.46)+85*smooth((t-1.51)/1.02);
      for(const beat of [1.51,1.87,2.19,2.5]) {
        if(t-dt<beat && t>=beat) cue(footstepBanks.stone.clips[(e.slot+Math.round(beat*10))%4],.16);
      }
    }
    if(elapsed>=4.25) endTombs();
  }
  // Each painted relief is its own portcullis. Clip the slab and the standing
  // guard to the same arch until he crosses the sill.
  const arch=new Path2D("M-50 182 L-51 85 Q-49 51 0 29 Q49 51 51 85 L50 182 Z");
  function drawTombs() {
    if(!imageReady(locationImages.twinBlades)) return;
    const map=moonless(locationImages.twinBlades,spiritLights.twinBlades);
    for(const [i,x] of shrines.entries()) {
      const t=opening()?elapsed-.55-offsets[i]:10;
      if(t<0) continue;
      const travel=smooth(t/1.09);
      ctx.save();
      ctx.translate(x-Math.round(camera.x),-Math.round(camera.y));
      ctx.save();
      ctx.clip(arch);
      ctx.fillStyle="#010207";ctx.fillRect(-53,25,106,160);
      const glow=getSpiritGlow(false);
      ctx.globalAlpha=.18+.33*Math.sin(Math.PI*travel);
      ctx.drawImage(glow,-66,86,132,144);
      ctx.globalAlpha=1;
      ctx.strokeStyle="#0a1724";ctx.lineWidth=7;ctx.stroke(arch);
      ctx.fillStyle="#101a26";ctx.fillRect(-50,179,100,3);
      if(t<1.05) drawEmerging(zombies[i],t);
      if(travel<1) {
        const dy=156*travel;
        ctx.save();
        ctx.translate(0,dy);
        ctx.clip(arch);
        ctx.drawImage(map,x-52,26,104,158,-52,26,104,158);
        ctx.strokeStyle="rgba(90,158,182,.48)";ctx.lineWidth=2;ctx.stroke(arch);
        ctx.restore();
      }
      ctx.restore();
      if(t<1.78) {
        for(let j=0;j<26;j++) {
          const a=(t-(j*17%26)*.037)/.77;
          if(a<0 || a>1) continue;
          const side=j%2?1:-1;
          const px=side*(43+17*a*Math.sin(j*3.2));
          const py=180+45*a*a-9*a-5*Math.sin(j);
          ctx.globalAlpha=.32*Math.sin(Math.PI*a);
          ctx.drawImage(glow,px-13,py-9,26,18);
          ctx.fillStyle="#9cb2b8";ctx.fillRect(px,py,2,2);
        }
      }
      ctx.restore();
    }
  }
  function drawEmerging(e,t) {
    if(t<.28 || !imageReady(atlas)) return;
    let cycle,frame;
    if(t<1.05) {
      cycle=cycles.idle;frame=Math.floor(t*5);
    } else if(t<2.53) {
      cycle=cycles.run;frame=Math.floor((e.y-175)/63*8)%8;
    } else {
      cycle=cycles.draw;frame=Math.round(7*(1-smooth((t-2.53)/.6)));
    }
    const index=cycle*40+frame;
    ctx.save();
    ctx.globalAlpha=smooth((t-.28)/.48);
    if(t>1.05) {
      ctx.fillStyle="rgba(0,0,8,.55)";
      ctx.beginPath();ctx.ellipse(0,e.y,21,5,0,0,Math.PI*2);ctx.fill();
    }
    const light=.27+.67*smooth((t-.45)/1.15);
    ctx.filter="saturate(.95) brightness("+light+") contrast(1.1)";
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(atlas,index%24*160,Math.floor(index/24)*160,160,160,
      -68,e.y-114,136,136);
    ctx.restore();
  }
  function spawn() {
    stepIn=4; awake=false; lastJumper=-1; attackGap=0; intro=0;
    startCombatCinematic("bladeTombs");
    return shrines.map((x,i)=>createZombie(x,175,0,{
      kind:"daggerWraith",state:"watch",hp:HP,maxHp:HP,hitRadius:37,
      facing:1,heading:0,gait:0,moving:false,delay:.16*i,exposed:0,cooldown:0,slot:i
    }));
  }
  function pose(e,stateName) {
    e.state=stateName;
    e.stateTime=0;
  }
  // Quantize the travel vector, keeping a small dead band between octants.
  function turn(e,x,y,lock=false) {
    const direction=Math.atan2(x,y)*4/Math.PI;
    const delta=((direction-e.heading+12)%8)-4;
    if(lock || Math.abs(delta)>.61) e.heading=(Math.round(direction)+8)%8;
    e.facing=e.heading>4?-1:1;
  }
  function light(e) {
    turn(e,player.x-e.x,player.y-e.y,true);
    if(e.state==="ambush") {
      showLevelMessage(t("twinBladesInterrupt"),1.25);
      attackGap=Math.max(.7,warning-e.stateTime);
    } else if(state.levelMessage===t("twinBladesShield")) state.levelMessageTime=0;
    e.exposed=exposure;
    pose(e,"reel");
    e.cooldown=.85;
    playRandomSfx(castleMagicRingSounds,.5);
  }
  function slipAway(e,dt) {
    e.slipRest=Math.max(0,(e.slipRest||0)-dt);
    if(e.slip>0) {
      const step=Math.min(dt,e.slip)*SLIP_LENGTH/SLIP_TIME;
      moveZombie(e,e.slipDX*step,e.slipDY*step);
      e.slip-=dt;
      e.moving=true;
      e.gait=(e.gait+dt*2.2)%1;
      return true;
    }
    if(e.slipRest>0) return false;
    for(const arrow of arrows) {
      if(arrow.life<=0 || arrow.type!=="normal") continue;
      const speed=Math.hypot(arrow.vx,arrow.vy)||1, ux=arrow.vx/speed, uy=arrow.vy/speed;
      const rx=e.x-arrow.x, ry=e.y-40-arrow.y;
      const ahead=(rx*ux+ry*uy)/speed, miss=rx*uy-ry*ux;
      if(ahead<.03 || ahead>.24 || Math.abs(miss)>46) continue;
      // Prefer the side the arrow leaves free, unless a wall or a partner is there.
      const first=miss>=0?1:-1;
      for(const side of [first,-first]) {
        const dx=uy*side, dy=-ux*side, x=e.x+dx*SLIP_LENGTH, y=e.y+dy*SLIP_LENGTH;
        if(!walkable(x,y) || y<250 || zombies.some(z=>z!==e && z.hp>0 && Math.hypot(z.x-x,z.y-y)<62)) continue;
        Object.assign(e,{slip:SLIP_TIME,slipRest:SLIP_REST,slipDX:dx,slipDY:dy,slipX:e.x,slipY:e.y,slipAt:0});
        playRandomSfx(greatswordWhooshSounds,.16);
        return true;
      }
    }
    return false;
  }
  function aimCut(e,dx,dy,d,time) {
    turn(e,dx,dy,true);
    e.dirX=dx/d;e.dirY=dy/d;e.remaining=Math.max(0,d-48);e.struck=false;e.wind=time;
    pose(e,"windup");
  }
  function occupied(e) {
    return ["windup","cut","vanish","ambush","finish"].includes(e.state);
  }
  function behind(attacker) {
    // Body direction, rather than the mouse position, defines Miriel's back.
    const side=player.facing<0?-1:1;
    const [dx,dy]=({up:[0,-1],down:[0,1],left:[-1,0],right:[side,0],
      upRight:[side,-1],downRight:[side,1]})[player.dir]||[0,-1];
    const rear=Math.atan2(-dy,-dx);
    let fallback=null;
    for(const r of [112,84,64]) for(const turn of [0,.56,-.56,1.08,-1.08,1.4,-1.4]){
      const x=player.x+r*Math.cos(rear+turn),y=player.y+r*Math.sin(rear+turn);
      if(!walkable(x,y) || x>=1530 || y>=834) continue;
      fallback ||= {x,y};
      if(!zombies.some(z=>z!==attacker && z.hp>0 && Math.hypot(z.x-x,z.y-y)<82)) return {x,y};
    }
    return fallback;
  }
  function coordinate(dt) {
    const alive=zombies.filter(e=>e.kind==="daggerWraith" && e.hp>0);
    if(!alive.length) return;
    if(!awake) {
      if(player.y>752 && !arrows.length && !alive.some(e=>e.state!=="watch")) return;
      awake=true;
    }
    intro=Math.min(1,intro+dt/1.55);
    // The closest guard pins the front. His partners take opposite sides,
    // angling past the target, and close the gap if backed against a wall.
    const dist=e=>Math.hypot(player.x-e.x,player.y-e.y);
    alive.sort((a,b)=>dist(a)-dist(b));
    const lead=alive[0];
    const axis=Math.atan2(lead.y-player.y,lead.x-player.x);
    for(const e of alive) {
      const cross=(e.y-player.y)*Math.cos(axis)-(e.x-player.x)*Math.sin(axis);
      e.side=cross>=0?1:-1;
    }
    if(alive.length===3 && alive[1].side===alive[2].side) alive[2].side*=-1;
    for(const e of alive) {
      const a=axis+(e===lead?0:e.side*2.15);
      const offset=e===lead?0:Math.min(129,dist(e)*.65);
      e.goalX=clamp(player.x+offset*Math.cos(a),142,1505);
      e.goalY=clamp(player.y+offset*Math.sin(a),264,735);
    }
    attackGap-=dt;
    stepIn-=dt;
    if(stepIn>0 || alive.some(occupied)) return;
    const ready=alive.filter(e=>e.state==="walk" && e.exposed<=0);
    const attacker=ready.filter(e=>e.slot!==lastJumper).at(-1)||ready.at(-1);
    if(!attacker || !behind(attacker)) return;
    lastJumper=attacker.slot;
    stepIn=7+Math.random()*3;
    pose(attacker,"vanish");
    playRandomSfx(magicShieldSounds,.42);
  }
  function update(e,dt) {
    e.exposed=Math.max(0,e.exposed-dt);
    e.cooldown=Math.max(0,e.cooldown-dt);
    if(e.slipAt!=null && (e.slipAt+=dt)>.4) e.slipAt=null;
    const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy)||1;
    if(e.state==="watch") {
      if(!awake || (e.delay-=dt)>0) return;
      pose(e,"draw");
    }
    if(e.state==="draw" && e.stateTime<.48) return;
    if(e.state==="vanish") {
      if(e.stateTime<.28) return;
      const spot=behind(e);
      if(!spot){pose(e,"walk");stepIn=1;return;}
      e.x=spot.x;e.y=spot.y;
      e.markX=player.x;e.markY=player.y;
      turn(e,e.markX-e.x,e.markY-e.y,true);
      pose(e,"ambush");
      showLevelMessage(t("twinBladesDodge"),warning);
      playRandomSfx(castleMagicRingSounds,.61);
      return;
    }
    if(e.state==="ambush") {
      if(e.stateTime>=warning) {
        attackGap=.85;
        // Lunge at the original mark, even if Miriel has since moved.
        e.leapX=e.x;e.leapY=e.y;
        e.x=lerp(e.x,e.markX,.7);e.y=lerp(e.y,e.markY,.7);
        if(Math.hypot(player.x-e.markX,player.y-e.markY)<=strikeRadius) damagePlayerFromEnemy(1,.95);
        playRandomSfx(greatswordWhooshSounds,.57);
        pose(e,"finish");
      }
      return;
    }
    if(e.state==="finish") {
      if(e.stateTime>.26){pose(e,"recover");e.cooldown=1.8;}
      return;
    }
    if(e.state==="reel" && e.stateTime<.55) return;
    if(e.state==="windup") {
      if(e.stateTime>=e.wind) {
        pose(e,"cut");
        playRandomSfx(greatswordWhooshSounds,.34);
      }
      return;
    }
    if(e.state==="cut") {
      // Commit to the marked direction so a sidestep avoids both blades.
      const step=Math.min(565*dt,e.remaining);
      moveZombie(e,e.dirX*step,e.dirY*step);
      e.remaining-=step;
      if(!e.struck && Math.hypot(player.x-e.x,player.y-e.y)<58) {
        damagePlayerFromEnemy(1,.95);
        e.struck=true;
      }
      if(e.stateTime>.29) {
        if(!e.struck && !e.second && !e.exposed && d<230 && Math.random()<SECOND) {
          e.second=true;
          aimCut(e,dx,dy,d,SECOND_WINDUP);
        } else {pose(e,"recover"); e.cooldown=1.35;attackGap=.5;}
      }
      return;
    }
    if(e.state==="recover" && e.stateTime<.76) return;
    if(slipAway(e,dt)) return;
    if(d<172 && attackGap<=0 && e.cooldown<=0 && !zombies.some(z=>z!==e && occupied(z) && !(z.state==="windup" && z.stateTime>STAGGER))) {
      e.second=false;
      aimCut(e,dx,dy,d,WINDUP);
      return;
    }
    let vx=(e.goalX??player.x)-e.x,vy=(e.goalY??player.y)-e.y;
    const length=Math.max(16,Math.hypot(vx,vy));
    vx/=length;vy/=length;
    if((e.beat=(e.beat||0)-dt)<=0) {
      e.rush=!e.rush;
      e.beat=e.rush ? .24+Math.random()*.2 : .12+Math.random()*.16;
      if(e.rush) e.weave=Math.random()<.75 ? -(e.weave||1) : (e.weave||1);
    }
    if(d>125) {const w=.85*(e.weave||1);[vx,vy]=[vx-vy*w,vy+vx*w];}
    if(d<90) {vx=-.65*dx/d;vy=-.65*dy/d;}
    else if(d<102 && (attackGap>0 || e.cooldown>0)) vx=vy=0;
    // Keep silhouettes separate so the player can aim at one revealed soul.
    for(const other of zombies) {
      if(other===e || other.state==="dying") continue;
      const ox=e.x-other.x,oy=e.y-other.y,dist=Math.hypot(ox,oy)||1;
      if(dist<114) {
        const push=(114-dist)/38;
        vx+=ox/dist*push;vy+=oy/dist*push;
      }
    }
    if(e.state!=="walk") pose(e,"walk");
    const speed=(e.rush?(e.exposed?LIT_RUSH:RUSH):CREEP)*dt/Math.max(1,Math.hypot(vx,vy));
    const x=e.x,y=e.y;
    moveZombie(e,vx*speed,vy*speed);
    const mx=e.x-x,my=e.y-y,travel=Math.hypot(mx,my);
    e.walkDistance+=travel;
    e.moving=travel>dt*9;
    const back=e.moving && mx*dx+my*dy<-.55*travel*d;
    if(e.moving) {
      turn(e,back?-mx:mx,back?-my:my);
      e.gait=(e.gait+(back?-1:1)*travel/54+1)%1;
    } else turn(e,dx,dy);
  }

  // Layout from tools/build-twin-blades-art.cjs. Five views per cycle plus three
  // mirrored directions. Every sprite shares the same ground pivot.
  const cycles={watch:0,draw:1,idle:2,run:3,windup:4,slash:5,recover:6,
    vanish:7,appear:8,poised:9,reel:10,fall:11};
  function frameIndex(e) {
    const t=e.stateTime;
    let name=e.state,phase=0;
    switch(name) {
      case "watch": phase=(t/2.4+e.slot*.15)%1; break;
      case "draw": phase=t/.48; break;
      case "walk": name=e.moving?"run":"idle";phase=e.moving?e.gait:t%1; break;
      case "ambush":
        if(t<appearTime) {name="appear";phase=t/appearTime;}
        else {name="windup";phase=bladeProgress(e)/.6;}
        break;
      case "windup": phase=bladeProgress(e)/.6; break; // raised early, then held
      case "cut": name="slash";phase=t/.29; break;
      case "recover": phase=t/.62; break;
      case "vanish": phase=t/.28; break;
      case "finish": name="slash";phase=t/.26; break;
      case "reel": phase=t/.55; break;
      case "dying": name="fall";phase=t/.8; break;
      default: name="idle";
    }
    return (cycles[name]*5+Math.min(e.heading,8-e.heading))*8+clamp(Math.floor(phase*8),0,7);
  }
  function draw(e,time) {
    if(!imageReady(atlas)) return;
    if(opening()) {
      const t=elapsed-.55-offsets[e.slot];
      if(t>=1.05) {
        ctx.save();
        ctx.translate(e.x-Math.round(camera.x),-Math.round(camera.y));
        drawEmerging(e,t);
        ctx.restore();
      }
      return;
    }
    const dead=e.state==="dying", windup=e.state==="windup";
    const ambush=e.state==="ambush", finish=e.state==="finish";
    const frame=frameIndex(e);
    const sx=frame%24*160,sy=Math.floor(frame/24)*160;
    const x=Math.round(e.x-camera.x),y=Math.round(e.y-camera.y);
    const fade=dead?clamp(1-(e.stateTime-.42)/.95,0,1):
      e.state==="vanish"?clamp(1-e.stateTime/.27,0,1):1;
    if(!fade) return;
    ctx.save();
    ctx.translate(x,y);
    if(e.state==="vanish") {
      ctx.save();
      const a=1-fade;
      ctx.globalCompositeOperation="lighter";
      ctx.globalAlpha=a*.85;
      ctx.drawImage(getSpiritGlow(true),-70,-115,140,140);
      ctx.restore();
    }
    ctx.globalAlpha=.52*fade;
    drawPixelEllipse(-25,-4,50,12,"#050812");
    ctx.scale(e.facing,1);
    const lit=e.exposed>0;
    if(e.slipAt!=null) {
      // He leaves his shadow behind, stretched along the slide.
      const dx=(e.slipX-e.x)*e.facing,dy=e.slipY-e.y,a=1-e.slipAt/.4;
      ctx.save();
      ctx.filter="brightness(.35) saturate(.4)";
      for(let i=3;i>=1;i--) {
        ctx.globalAlpha=.5*a*(1-(3-i)*.22);
        ctx.drawImage(atlas,sx,sy,160,160,-68+dx*i/3,-114+dy*i/3,136,136);
      }
      ctx.restore();
    }
    if(finish) {
      const travel=1-Math.pow(1-clamp(e.stateTime/.115,0,1),2);
      const dx=(e.leapX-e.x)*e.facing,dy=e.leapY-e.y;
      ctx.translate(dx*(1-travel),dy*(1-travel));
      ctx.save();
      ctx.globalCompositeOperation="lighter";
      for(let i=1;i<=3;i++) {
        ctx.globalAlpha=.25*(1-e.stateTime/.27)*(1-i*.17);
        ctx.drawImage(atlas,sx,sy,160,160,-68+dx*travel*i/3,-114+dy*travel*i/3,136,136);
      }
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha=fade;
    if(e.hit>0||e.blockFlash>0) ctx.filter=e.hit>0?"brightness(1.8)":"grayscale(1) brightness(1.35)";
    else if(!lit && !dead) ctx.filter="saturate(.95) brightness(.94) contrast(1.1)";
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(atlas,sx,sy,160,160,-68,-114,136,136);
    ctx.restore();
    if(lit||dead) soulLight(e,time,sx,sy,fade,dead);
    if(windup || (ambush && e.stateTime>=appearTime)) glint(e);
    if(lit&&!dead) {
      ctx.scale(e.facing,1);
      ctx.fillStyle="#081422";ctx.fillRect(-25,-117,50,6);
      ctx.fillStyle="#82f6ff";ctx.fillRect(-24,-116,48*e.exposed/exposure,4);
    }
    ctx.restore();
  }

  function soulLight(e,time,sx,sy,fade,dead) {
    if(!imageReady(soul)) return;
    // It breathes slowly, stutters when the exposure runs out and flares on death.
    const age=exposure-e.exposed;
    let power=.8+.12*Math.sin(time*3.1+e.id)+.05*Math.sin(time*7.7+e.id*2);
    if(dead) power=1.25*Math.max(0,1-e.stateTime/1.1);
    else {
      power+=.55*Math.max(0,1-age/.3);
      if(e.exposed<1) power*=.45+.4*(Math.sin(time*26)>-.2);
    }
    ctx.save();
    ctx.globalCompositeOperation="lighter";
    ctx.imageSmoothingEnabled=true;
    for(let p=power;p>0;p--) {
      ctx.globalAlpha=Math.min(1,p)*(dead?1:fade);
      ctx.drawImage(soul,sx/2,sy/2,80,80,-68,-114,136,136);
    }
    // Thin breaths of light slip out between the ribs and fade above the hood.
    for(let i=0;i<6;i++) {
      const cycle=time*(dead?1.5:.62)+i*.37+e.id*.21, u=cycle%1;
      const x=(Math.sin(i*2.4+Math.floor(cycle)*1.7)*8)+4*Math.sin(u*5+i), y=-34-(i%3)*11-u*(dead?74:36);
      ctx.globalAlpha=clamp(power,0,1)*.3*Math.sin(Math.PI*u);
      ctx.fillStyle="#7fd8ff";
      ctx.beginPath();ctx.ellipse(x,y,.9+.5*u,4-2*u,.25*Math.sin(u*6+i),0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  // Each row is one windup frame: hilt and tip of both blades, in atlas pixels.
  const steel=[[53,102,48,115,107,102,112,116],[53,100,48,114,107,100,112,114],[54,95,51,109,106,96,109,110],[58,87,65,100,102,88,95,101],[60,72,74,66,100,73,86,67],[52,56,59,42,108,57,101,43],[52,50,60,34,108,51,100,35],[52,48,61,31,108,49,99,32],[75,105,84,119,115,95,132,106],[75,103,85,116,115,93,132,104],[75,97,88,107,114,87,130,96],[76,87,92,90,112,79,126,83],[75,76,93,68,110,66,123,58],[72,66,88,53,104,51,100,37],[65,54,71,34,103,46,99,32],[65,52,71,32,103,45,98,30],[100,103,118,114,103,88,121,96],[100,101,119,111,103,86,122,93],[99,95,119,101,102,81,122,85],[98,86,118,84,101,72,122,73],[94,75,110,63,89,53,85,36],[89,66,99,50,87,48,84,33],[85,56,89,37,86,43,83,28],[85,54,89,35,85,41,82,26],[113,97,130,103,80,87,93,93],[113,95,129,100,79,85,94,89],[112,89,128,91,79,78,94,80],[110,80,124,74,78,70,94,66],[105,70,110,56,69,52,63,32],[101,63,99,45,67,46,62,27],[101,53,107,35,66,42,61,24],[101,51,106,33,66,41,61,23],[109,92,122,100,51,91,38,99],[110,90,123,97,50,89,37,96],[111,82,126,81,49,81,34,80],[103,71,97,57,57,70,63,56],[101,65,92,52,59,64,68,51],[103,52,112,34,57,51,48,33],[103,47,113,29,57,46,47,28],[103,46,113,27,57,45,47,26]];
  function bladeProgress(e) {
    return clamp(e.state==="ambush" ? (e.stateTime-appearTime)/ambushWindup : e.stateTime/e.wind,0,1);
  }
  function glint(e) {
    const u=bladeProgress(e), shine=clamp((u-.12)/.42,0,1);
    const view=Math.min(e.heading,8-e.heading);
    const row=steel[view*8+(frameIndex(e)&7)], z=136/160;
    ctx.save();
    ctx.globalCompositeOperation="lighter";
    ctx.lineCap="round";
    for(let i=0;i<8;i+=4) {
      const [ax,ay,bx,by]=row.slice(i,i+4).map((v,k)=>v*z-(k%2?114:68));
      // Cold light climbs the steel, then burns at the tip until the dash.
      const run=clamp((u-.3)/.42,0,1);
      const x=lerp(ax,bx,run),y=lerp(ay,by,run);
      ctx.strokeStyle="#9fdcff";
      ctx.globalAlpha=.5*shine;ctx.lineWidth=5;
      ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(x,y);ctx.stroke();
      ctx.strokeStyle="#f2fbff";
      ctx.globalAlpha=.9*shine;ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(x,y);ctx.stroke();
      const size=(5+9*run)*shine*(e.state==="ambush"?.55:1);
      const halo=ctx.createRadialGradient(x,y,0,x,y,size*1.45+.1);
      halo.addColorStop(0,"rgba(170,226,255,.75)");halo.addColorStop(1,"rgba(70,140,255,0)");
      ctx.globalAlpha=shine;ctx.fillStyle=halo;
      ctx.beginPath();ctx.arc(x,y,size*1.45+.1,0,Math.PI*2);ctx.fill();
      ctx.lineWidth=1.4;
      ctx.beginPath();
      ctx.moveTo(x-size,y);ctx.lineTo(x+size,y);
      ctx.moveTo(x,y-size*1.25);ctx.lineTo(x,y+size*1.25);
      ctx.stroke();
    }
    ctx.restore();
  }

  function gate() {
    if(state.twinBladesCleared || camera.x+VIEW_W/zoom()<1540) return;
    ctx.save();
    ctx.translate(1596-Math.round(camera.x),472-Math.round(camera.y));
    // A closed iron grille leaves the sconces as the only permanent lights.
    for(let i=0;i<5;i++){
      const x=12+i*10, top=-64-Math.sin(i*Math.PI/4)*24;
      ctx.fillStyle="#03070e";ctx.fillRect(x,top,6,115-top);
      ctx.fillStyle="#20324a";ctx.fillRect(x,top,1,115-top);
    }
    ctx.fillStyle="#0a111e";ctx.fillRect(9,-15,51,7);ctx.fillRect(9,47,51,7);
    ctx.restore();
  }
  return {entry,fromGallery,walkable,spawn,coordinate,update,light,draw,gate,zoom,frameRoom,moonless,
    opening,drawTombs,advanceTombs,resetTombs,pauseTombs,endTombs,
    waitForPreview,startPreview,previewPending:()=>previewPending};
})();
