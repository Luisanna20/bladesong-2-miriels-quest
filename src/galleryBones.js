"use strict";

// A spirit keeps its enemy ID through the flight and rise, including on piercing hits.
const galleryBones=(()=>{
  const atlas=new Image(), rise=new Audio("./assets/audio/ambience/bone-rise.mp3");
  atlas.src="./assets/characters/gallery-bones.webp";
  rise.preload="auto";
  // He hurls his own club. Until it comes back he walks with an empty hand.
  const empty=new Image(), club=new Image();
  empty.src="./assets/characters/gallery-bones-empty.webp";
  club.src="./assets/effects/gallery-thrown-bone.webp";
  const ground=265, wind=.62, buildTime=1.1, shrink=.22, fallTime=.72;
  const HP=8, THROW_WIND=.6, THROW_NEAR=150, THROW_FAR=680, OUT_TIME=.8, BACK_SPEED=560, CURVE=74, CLUB_RADIUS=36;
  const flying=[];
  const track={x:0,y:0,vx:0,vy:0};
  function reset() {
    flying.length=0;
    Object.assign(track,{x:player.x,y:player.y,vx:0,vy:0});
  }
  // Distance along the throw and the sideways bow at a moment u of the outward flight.
  function path(u,reach,bow) {
    return [reach*(1-(1-u)**1.8),CURVE*Math.sin(Math.PI*u)*bow];
  }
  function hurl(e) {
    // Aim a little ahead of a running target. The path bows sideways like a
    // boomerang, so turn the throw until the bow itself passes through that point.
    e.throws=(e.throws||0)+1;
    const bow=e.throws%2?1:-1, lead=.42;
    const tx=player.x+track.vx*lead, ty=player.y+track.vy*lead;
    const d=Math.hypot(tx-e.x,ty-e.y)||1, reach=Math.min(660,d+95);
    let u=0;
    while(u<1 && Math.hypot(...path(u,reach,bow))<d) u+=.02;
    const [far,side]=path(Math.min(1,u),reach,bow);
    const angle=Math.atan2(ty-e.y,tx-e.x)-Math.atan2(side,far);
    e.club=false;
    flying.push({owner:e,age:0,back:false,x:e.x,y:e.y,ox:e.x,oy:e.y,dx:Math.cos(angle),dy:Math.sin(angle),reach,
      bow,vx:0,vy:0,spin:Math.random()*6,hit:false,trail:[]});
    playRandomSfx(greatswordWhooshSounds,.42);
  }
  function tick(dt) {
    const k=Math.min(1,dt*7);
    track.vx+=((player.x-track.x)/Math.max(dt,.001)-track.vx)*k;
    track.vy+=((player.y-track.y)/Math.max(dt,.001)-track.vy)*k;
    const v=Math.hypot(track.vx,track.vy);
    if(v>PLAYER_SPEED) {track.vx*=PLAYER_SPEED/v;track.vy*=PLAYER_SPEED/v;}
    track.x=player.x;track.y=player.y;
    for(let i=flying.length-1;i>=0;i--) {
      const b=flying[i], e=b.owner, x=b.x, y=b.y;
      b.age+=dt;b.spin+=dt*17*b.bow;
      if(b.drop!=null) {
        // Its owner fell: the magic lets go and the club clatters down.
        b.drop+=dt;
        if(b.drop>1.6) flying.splice(i,1);
        continue;
      }
      if(e.hp<=0 || e.state==="dying") {b.drop=0;playImpact("bone",.4);continue;}
      if(!b.back) {
        const u=Math.min(1,b.age/OUT_TIME), [far,side]=path(u,b.reach,b.bow);
        b.x=clamp(b.ox+b.dx*far-b.dy*side,40,HOME_MAP_W-40);
        b.y=clamp(b.oy+b.dy*far+b.dx*side,220,790);
        if(u>=1) {b.back=true;b.hit=false;b.speed=90;playRandomSfx(greatswordWhooshSounds,.2);}
      } else {
        // The return bends to the other side and picks up speed on the way home.
        b.speed=Math.min(BACK_SPEED,b.speed+dt*980);
        const hx=e.x-b.x, hy=e.y-b.y, h=Math.hypot(hx,hy)||1, bend=Math.min(.62,h/620)*b.bow;
        const step=Math.min(h,b.speed*dt), nx=hx/h+hy/h*bend, ny=hy/h-hx/h*bend, n=Math.hypot(nx,ny);
        b.x+=nx/n*step;b.y+=ny/n*step;
        if(h<30) {
          flying.splice(i,1);
          e.club=true;
          e.throwCooldown=1.5+Math.random()*1.3;
          playImpact("bone",.3);
          continue;
        }
      }
      b.vx=(b.x-x)/Math.max(dt,.001);b.vy=(b.y-y)/Math.max(dt,.001);
      b.trail.push([b.x,b.y,b.spin]);if(b.trail.length>5) b.trail.shift();
      if(!b.hit && Math.hypot(player.x-b.x,player.y-b.y)<CLUB_RADIUS) {
        b.hit=true;
        damagePlayerFromEnemy(1,.95);
      }
    }
  }
  function falling(){
    return zombies.some(e=>e.kind==="galleryBone" && e.state==="dying" && e.stateTime<fallTime);
  }
  function pose(e,state) {e.state=state;e.stateTime=0;}
  function possess(e) {
    let best=Infinity,slot=-1;
    boneGallery.niches.forEach(([x,y],i)=>{
      const d=Math.hypot(x-e.x,y-(e.y-54));
      if(!boneGallery.claimed.has(i) && d<best){best=d;slot=i;}
    });
    if(slot<0) return false;
    boneGallery.claimed.add(slot);
    Object.assign(e,{kind:"galleryBone",slot,originX:e.x,originY:e.y-54,flight:best/260,
      heading:0,hp:HP,maxHp:HP,club:true,throwCooldown:.35,throws:0,hitRadius:34,hit:0,stunTime:0,slowTime:0,walkDistance:0});
    pose(e,"boneFlight");
    return true;
  }
  function face(e,dx,dy,d) {
    e.dirX=dx/d;e.dirY=dy/d;
    e.heading=(Math.round(Math.atan2(dx,dy)*4/Math.PI)+8)%8;
  }
  function update(e,dt) {
    const t=e.stateTime;
    if(e.state==="boneFlight"){
      const [x,y]=boneGallery.niches[e.slot];
      const u=clamp((t-shrink)/Math.max(.001,e.flight),0,1);
      e.x=lerp(e.originX,x,u);e.y=lerp(e.originY,y,u)+54;
      if(u>=1){
        e.y=ground;
        pose(e,"boneRise");
        boneGallery.spill(e.slot);
        if(state.sfxVolume) playSfx(rise,.83);
      }
      return;
    }
    if(e.state==="boneRise"){
      if(t>=buildTime) pose(e,"walk");
      return;
    }
    const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy)||1;
    e.throwCooldown=Math.max(0,e.throwCooldown-dt);
    if(e.state==="throw"){
      // He keeps turning after her until the last moment.
      if(t<THROW_WIND*.75) face(e,dx,dy,d);
      if(t>=THROW_WIND){hurl(e);pose(e,"hurl");}
      return;
    }
    if(e.state==="hurl"){
      if(t>=.42) pose(e,"walk");
      return;
    }
    if(e.state==="windup"){
      if(t<wind*.6) face(e,dx,dy,d);
      if(t>=wind){
        pose(e,"slash");
        playRandomSfx(greatswordWhooshSounds,.36);
      }
      return;
    }
    if(e.state==="slash"){
      // The long arm carries him a step into the blow.
      if(t<.16) moveZombie(e,e.dirX*330*dt,e.dirY*330*dt);
      if(!e.actionHit && t>=.12){
        e.actionHit=true;
        if(d<=104 && dx*e.dirX+dy*e.dirY>=.18*d) damagePlayerFromEnemy(1,.95);
      }
      if(t>=.34) pose(e,"recover");
      return;
    }
    if(e.state==="recover" || e.state==="reel"){
      if(t>=(e.state==="reel"?.28:.75)) pose(e,"walk");
      return;
    }
    face(e,dx,dy,d);
    if(e.club && d<=112){e.actionHit=false;pose(e,"windup");return;}
    if(e.club && e.throwCooldown<=0 && d>=THROW_NEAR && d<=THROW_FAR && flying.length<2 &&
      !zombies.some(z=>z!==e && z.kind==="galleryBone" && z.state==="throw")) {pose(e,"throw");return;}
    // A limping gait: heavy lurches forward with a drag between them. Unarmed he hurries.
    const step=(e.club?82:104)*(1+.62*Math.sin(e.walkDistance*.11+e.slot))*dt;
    const x=e.x,y=e.y;
    if(!moveZombie(e,e.dirX*step,e.dirY*step)){
      if(!moveZombie(e,e.dirX*step,0)) moveZombie(e,0,e.dirY*step);
    }
    e.walkDistance+=Math.hypot(e.x-x,e.y-y);
  }
  function frame(action,view,i,x,y,scale=1,bare=false){
    const row=bare?[3,5,6].indexOf(action):-1, sheet=row>=0&&imageReady(empty)?empty:atlas;
    if(!imageReady(sheet))return;
    const n=(sheet===empty?row:action)*40+view*8+i;
    ctx.drawImage(sheet,n%24*160,Math.floor(n/24)*160,160,160,x-68*scale,y-114*scale,136*scale,136*scale);
  }
  function drawNiches(){
    boneGallery.niches.forEach(([x,y],i)=>{
      const empty=state.tunnelRoomsCleared[0] || boneGallery.claimed.has(i) &&
        !zombies.some(e=>e.kind==="galleryBone" && e.slot===i && e.state==="boneFlight");
      ctx.save();
      ctx.translate(Math.round(x-camera.x),Math.round(y-camera.y));
      if(empty){
        const shade=ctx.createRadialGradient(0,0,5,0,0,58);
        shade.addColorStop(0,"rgba(2,6,10,.88)");shade.addColorStop(1,"rgba(2,6,10,0)");
        ctx.scale(1,.38);ctx.fillStyle=shade;ctx.fillRect(-58,-58,116,116);
      }else{
        ctx.globalAlpha=.7;frame(11,0,7,0,8,.92);
      }
      ctx.restore();
    });
  }
  function draw(e,time){
    const t=e.stateTime;
    ctx.save();
    ctx.translate(Math.round(e.x-camera.x),Math.round(e.y-camera.y));
    if(e.state==="boneFlight"){
      const u=clamp(t/shrink,0,1);
      ctx.translate(0,-54);
      if(u<1 && imageReady(arenaImages.wanderingSpirit)){
        ctx.save();ctx.globalAlpha=.8*(1-u);ctx.scale(1-u,1-u);
        ctx.translate(0,54);drawSpectralBody(e,arenaImages.wanderingSpirit,96,132,12);ctx.restore();
      }
      ctx.globalAlpha=u;ctx.globalCompositeOperation="lighter";
      const r=21+3*Math.sin(time*17);
      ctx.drawImage(getSpiritGlow(false),-r,-r,2*r,2*r);
      ctx.fillStyle="#e2ffff";ctx.beginPath();ctx.arc(0,0,3.4,0,2*Math.PI);ctx.fill();
    }else{
      const view=Math.min(e.heading,8-e.heading);
      if(e.heading>4)ctx.scale(-1,1);
      const phase=duration=>Math.min(7,Math.floor(t*8/duration));
      let action=3,i=Math.floor(e.walkDistance/8)%8,y=0;
      switch(e.state){
        case "boneRise":
          action=11;i=7-phase(buildTime);
          y=(boneGallery.niches[e.slot][1]+8-ground)*(1-Math.min(1,t/.34)**2);
          break;
        case "windup":action=4;i=phase(wind*.86);break;
        case "throw":action=4;i=phase(THROW_WIND*.8);break;
        case "hurl":action=5;i=Math.min(7,2+Math.floor(t*6/.42));break;
        case "slash":action=5;i=phase(.34);break;
        case "recover":action=6;i=phase(.75);break;
        case "reel":action=10;i=phase(.28);break;
        case "dying":action=11;i=phase(fallTime);break;
      }
      ctx.globalAlpha=.45;drawPixelEllipse(-25,-3,50,9,"#020711");
      ctx.globalAlpha=e.state==="dying"?clamp((3-t)/1.5,0,1):1;
      if(e.hit>.12)ctx.filter="brightness(1.55)";
      frame(action,view,i,0,y,1,e.club===false);
    }
    ctx.restore();
  }
  function drawThrown(){
    if(!imageReady(club)) return;
    for(const b of flying) {
      const fall=b.drop==null?0:Math.min(1,b.drop/.34), fade=b.drop==null?1:clamp((1.6-b.drop)/.6,0,1);
      const height=46*(1-fall*fall), w=54, h=24;
      ctx.save();
      ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
      ctx.fillStyle="rgba(2,7,12,"+(.42*fade)+")";
      ctx.beginPath();ctx.ellipse(b.x,b.y,19,6,0,0,Math.PI*2);ctx.fill();
      if(!fall) for(const [i,[x,y,spin]] of b.trail.entries()) {
        ctx.save();ctx.translate(x,y-height);ctx.rotate(spin);
        ctx.globalAlpha=.07*(i+1);ctx.drawImage(club,-w/2,-h/2,w,h);ctx.restore();
      }
      ctx.translate(b.x,b.y-height);
      if(!fall) {
        // The same cold light that burns in his eyes calls the bone back.
        ctx.globalCompositeOperation="lighter";ctx.globalAlpha=b.back?.42:.24;
        ctx.drawImage(getSpiritGlow(false),-30,-30,60,60);
        ctx.globalCompositeOperation="source-over";
      }
      ctx.globalAlpha=fade;ctx.rotate(b.spin);
      ctx.drawImage(club,-w/2,-h/2,w,h);
      ctx.restore();
    }
  }
  return {possess,update,draw,drawNiches,falling,reset,tick,drawThrown,thrown:()=>flying};
})();
