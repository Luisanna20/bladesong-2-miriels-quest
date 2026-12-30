"use strict";

const bogArchers=(()=>{
  function sprite(path){
    const image=new Image();
    image.src="./assets/"+path+".webp";
    return image;
  }
  const atlas=sprite("characters/bog-archer"), arrow=sprite("effects/bog-arrow");
  const veil=sprite("effects/bog-water-veil"), steam=sprite("effects/bog-steam");
  // The water is a thin skin grown from each painted frame, so it follows every pose.
  const skins=new Map();
  let film,flow;
  function layer(size=160){
    const c=document.createElement("canvas");
    c.width=c.height=size;
    return c.getContext("2d");
  }
  function around(g,image,r,steps){
    for(let i=0;i<steps;i++){
      const a=i*Math.PI*2/steps;
      g.drawImage(image,r*Math.cos(a),r*Math.sin(a));
    }
  }
  function skin(n){
    let s=skins.get(n);
    if(s)return s;
    const body=layer(),core=layer(),shape=layer(),edge=layer();
    body.drawImage(atlas,n%20*160,Math.floor(n/20)*160,160,160,0,0,160,160);
    // Shrink first: the bow, the string and the reeds are too thin to hold any water.
    core.drawImage(body.canvas,0,0);
    core.globalCompositeOperation="destination-in";
    around(core,body.canvas,3.6,12);
    around(shape,core.canvas,2.8,10);
    around(shape,core.canvas,5,18);
    edge.drawImage(shape.canvas,0,0);
    edge.globalCompositeOperation="destination-out";
    edge.drawImage(shape.canvas,1.7,1.9);
    edge.globalCompositeOperation="source-in";
    edge.fillStyle="#c4f7ff";edge.fillRect(0,0,160,160);
    // Water gathers along the outline and stays clear over the middle of the body.
    const band=layer();
    band.drawImage(shape.canvas,0,0);
    band.globalCompositeOperation="destination-out";
    band.globalAlpha=.3;
    for(const r of [0,1.5,3])around(band,core.canvas,r,r?8:1);
    s={shape:shape.canvas,edge:edge.canvas,band:band.canvas};
    skins.set(n,s);
    return s;
  }
  function makeFlow(){
    const g=layer();
    g.lineCap="round";
    for(let i=0;i<54;i++){
      const x=(i*61.8)%160,y=(i*97.3)%160,len=9+i*7%23,sway=2+i%3;
      g.strokeStyle=i%4?"#3fbfdd":"#d4faff";
      g.globalAlpha=.2+i%5*.1;g.lineWidth=.9+i%3*.45;
      for(const up of [0,-160]){
        g.beginPath();g.moveTo(x,y+up);
        g.bezierCurveTo(x+sway,y+up+len*.35,x-sway,y+up+len*.7,x+1,y+up+len);
        g.stroke();
      }
    }
    return g.canvas;
  }
  function wetSprite(n,e,time){
    const s=skin(n),power=e.hpCap/5,row=Math.floor(n/20)*160,col=n%20*160;
    film??=layer();flow??=makeFlow();
    const g=film;
    g.globalCompositeOperation="source-over";g.globalAlpha=1;
    g.clearRect(0,0,160,160);
    g.globalAlpha=.4;g.drawImage(s.shape,0,0);
    g.globalAlpha=.62;g.drawImage(s.band,0,0);
    g.globalCompositeOperation="source-in";
    const water=g.createLinearGradient(0,25,0,150);
    water.addColorStop(0,"rgba(14,146,184,.9)");
    water.addColorStop(1,"rgba(2,82,126,.98)");
    g.fillStyle=water;g.fillRect(0,0,160,160);
    // Two sheets of streaks run down the body at different speeds.
    g.globalCompositeOperation="source-atop";
    for(const [speed,shift,alpha] of [[34,0,1],[58,71,.8]]){
      const y=(time*speed+e.id*37)%160;
      g.globalAlpha=alpha;
      for(const up of [0,-160])for(const side of [0,-160])g.drawImage(flow,shift+side,y+up);
    }
    g.globalCompositeOperation="source-over";
    g.globalAlpha=.62;g.drawImage(s.edge,0,0);
    // The body wavers slightly, as if seen through moving water.
    const k=136/160;
    for(let y=0;y<160;y+=4){
      const dx=.9*power*Math.sin(y*.11+time*4.2+e.id);
      ctx.drawImage(atlas,col,row+y,160,4,-68+dx,-114+y*k,136,4*k+.3);
    }
    ctx.globalAlpha=.42+.58*power;
    ctx.drawImage(g.canvas,-68,-114,136,136);
    if(e.blockFlash>0){
      ctx.globalCompositeOperation="lighter";
      ctx.globalAlpha=Math.min(.7,e.blockFlash*3);
      ctx.drawImage(g.canvas,-68,-114,136,136);
    }
  }
  // Water torn off by the blow flies on past him.
  function spray(e){
    const {dx,dy,age}=e.shove,u=age/.45,side=e.heading>4?-1:1;
    ctx.save();
    for(let i=0;i<22;i++){
      const a=(i*2.4)%1.9-.95,speed=46+i*37%74,reach=speed*u*(1.6-.6*u);
      const vx=dx*Math.cos(a)-dy*Math.sin(a),vy=dy*Math.cos(a)+dx*Math.sin(a);
      ctx.globalAlpha=.9*(1-u);
      ctx.fillStyle=i%3?"#7fdcf0":"#e2fcff";
      const r=1+i%3*.7;
      ctx.fillRect(side*vx*reach+(i*13)%17-8,-50+vy*reach*.7+(i*19)%29-14+38*u*u,2*r,2*r);
    }
    ctx.restore();
  }
  function drips(e,time){
    const power=e.hpCap/5,count=2+Math.round(5*power);
    ctx.save();
    ctx.globalAlpha=.12+.16*power;
    drawPixelEllipse(-20,-2,40,7,"#2b8ea6");
    ctx.fillStyle="#a8eefa";
    for(let i=0;i<count;i++){
      const u=(time*(1.05+i%3*.17)+i*.39+e.id*.23)%1;
      ctx.globalAlpha=.85*(1-u*u*u);
      ctx.fillRect(-21+(i*17+e.id*5)%42,-46+(i*13)%22+u*u*34,2,3+Math.round(u*2));
    }
    ctx.restore();
  }
  const hiss=new Audio("./assets/audio/ambience/bog-steam.mp3");
  const gulp=new Audio("./assets/audio/ambience/bog-gulp.mp3");
  const spots=[...[320,480,640,900,1080,1320].map(x=>({x,y:302,bank:365})),
               ...[278,560,1050,1150,1345].map(x=>({x,y:836,bank:738}))];
  const wide=.785, aimTime=.9;
  let scale=1;
  function zoom(){return state.combatLocation===COMBAT_LOCATION_TUNNEL_FLOODED_ECHO?scale:1;}
  function reset(){
    scale=state.tunnelRoomsCleared[1]?1:wide;
    if(scale<1) frame();
  }
  function frame(){
    const w=VIEW_W/scale,h=VIEW_H/scale, blend=(scale-wide)/(1-wide);
    const x=clamp(player.x-w*.46,0,HOME_MAP_W-w),y=clamp(player.y-h*.54,0,HOME_MAP_H-h);
    camera.x=lerp((HOME_MAP_W-w)/2,x,blend);
    camera.y=lerp((HOME_MAP_H-h)/2,y,blend);
  }
  function tick(dt){
    for(const e of zombies)if(e.shove)slide(e,dt);
    if(state.tunnelRoomsCleared[1])scale=Math.min(1,scale+dt*.23);
  }
  function spawn(){
    return [1,9,4,6].map((pool,i)=>{
      const {x,y}=spots[pool];
      return createZombie(x,y,0,{kind:"bogArcher",roomIndex:1,state:"surfacing",hp:5,maxHp:5,hpCap:5,
        hitRadius:32,canBlock:false,heading:y===302?0:4,pool,delay:i*1.05,wet:true,dry:0,
        shotClock:0,aim:0,release:0,shots:0,patrol:0,steamTime:0,pace:i%2?1:-1});
    });
  }
  function land(e){return ["walk","flee","stunned"].includes(e.state);}
  function exposed(e){return e.kind==="bogArcher" && land(e) && !e.wet;}
  function pose(e,state){
    e.state=state;e.stateTime=0;e.aim=0;e.release=0;
  }
  function strip(e){
    e.wet=false;e.dry=6;e.steamTime=.72;pose(e,"flee");
  }
  // A power shot cannot wound him through the water, but it hurls him back and spoils his aim.
  function stagger(e,a){
    const v=Math.hypot(a.vx,a.vy)||1;
    pose(e,"stunned");
    e.stunTime=2;e.shotClock=Math.max(.3,e.shotClock);
    e.shove={dx:a.vx/v,dy:a.vy/v,age:0};
    e.blockFlash=.23;
    playRandomSfx(volleySplashes,.55);
    feel("medium");
  }
  function slide(e,dt){
    const s=e.shove,far=u=>125*(1-(1-Math.min(1,u))**3);
    const d=far((s.age+dt)/.3)-far(s.age/.3);
    s.age+=dt;
    // He may be pinned against a wall or the curb, but never pushed into the channel.
    const x=clamp(e.x+s.dx*d,215,1455),y=clamp(e.y+s.dy*d,345,758);
    moveZombie(e,x-e.x,0);moveZombie(e,0,y-e.y);
    if(s.age>.45)e.shove=null;
  }
  function absorb(e,a){
    if(!e.wet)return false;
    if(a.type==="fire" || a.type==="fireSkill"){
      strip(e);
      for(const other of zombies){
        if(other.kind==="bogArcher" && land(other) && other.wet &&
          Math.hypot(other.x-e.x,other.y-e.y)<=90)strip(other);
      }
      playSfx(hiss,.8);
    }else if(a.type==="power"){
      stagger(e,a);
    }else{
      playSfx(gulp,.61);e.blockFlash=.23;
      if(state.levelMessageTime<=.2)showLevelMessage(t("bogAbsorbed"),2.1);
    }
    return true;
  }
  function heading(dx,dy){return (Math.round(Math.atan2(dx,dy)*4/Math.PI)+8)%8;}
  function shoot(e){
    const x=e.x,y=e.y-(e.state==="wading"?16:54);
    const dx=e.targetX-x,dy=e.targetY-y,d=Math.hypot(dx,dy)||1;
    skeletonArrows.push({bog:true,x,y,vx:400*dx/d,vy:400*dy/d,angle:Math.atan2(dy,dx),life:4.5});
    playSfx(bowShotSound,.46);
    e.aim=0;e.release=.27;e.shotClock=2.8-aimTime;
    e.shots++;
  }
  function aim(e,dt){
    e.shotClock-=dt;
    if(e.aim>0){
      e.aim+=dt;
      if(e.aim>=aimTime)shoot(e);
      return true;
    }
    if(e.release>0){e.release-=dt;return true;}
    if(e.shotClock>0 || zombies.filter(z=>z.kind==="bogArcher" && z.state!=="dying" && z.aim>0).length>=2)return false;
    e.targetX=player.x;e.targetY=player.y-26;
    e.heading=heading(player.x-e.x,player.y-e.y);
    e.aim=dt;
    return true;
  }
  function step(e,dx,dy,speed,dt){
    const d=Math.hypot(dx,dy)||1,m=Math.min(speed*dt,d);
    e.heading=heading(dx,dy);
    if(moveZombie(e,m*dx/d,m*dy/d)){e.walkDistance+=m;e.moving=true;}
    else e.patrol=0;
  }
  function available(e){
    return spots.filter(s=>!zombies.some(z=>z!==e && z.kind==="bogArcher" && (spots[z.pool]===s || z.launch===s)));
  }
  function escape(e,dt){
    e.dry-=dt;
    if(e.dry<=0){pose(e,"walk");e.wet=true;e.shotClock=.3;e.patrol=0;return;}
    if(e.dry>5.3)return;
    const free=available(e);
    const dist=s=>Math.hypot(s.x-e.x,s.bank-e.y);
    const nearest=free.reduce((a,b)=>dist(a)<dist(b)?a:b);
    if(dist(nearest)>7){step(e,nearest.x-e.x,nearest.bank-e.y,105,dt);return;}
    // Reserve both the landing splash and the next surface point during the leap.
    const next=free.filter(s=>s!==nearest);
    e.launch=nearest;
    e.pool=spots.indexOf(next[Math.floor(Math.random()*next.length)]);
    e.startX=e.x;e.startY=e.y;
    pose(e,"dive");
  }
  function update(e,dt){
    const t=e.stateTime,spot=spots[e.pool];
    e.moving=false;
    if(e.state==="stunned"){pose(e,e.wet?"walk":"flee");e.patrol=0;}
    switch(e.state){
      case "dive":{
        const u=Math.min(1,t/.42);
        e.x=lerp(e.startX,e.launch.x,u);e.y=lerp(e.startY,e.launch.y,u);
        if(u===1){
          e.hpCap=Math.max(1,e.hpCap-1);e.hp=e.hpCap;
          playRandomSfx(volleySplashes,.47);
          pose(e,"submerged");
        }
        return;
      }
      case "submerged":
        if(t>=.55){
          e.x=spot.x;e.y=spot.y;e.launch=null;e.delay=0;
          e.heading=e.y===302?0:4;pose(e,"surfacing");
        }
        return;
      case "surfacing":
        if(t>=e.delay+.5){
          playRandomSfx(volleySplashes,.31);
          pose(e,"wading");e.shots=0;e.shotClock=.12;
        }
        return;
      case "wading":
        if(e.shots<2)aim(e,dt);
        else if((e.release-=dt)<=0 && t>=4){
          pose(e,"climb");e.heading=spot.bank>spot.y?0:4;
          playRandomSfx(volleySplashes,.33);
        }
        return;
      case "climb":{
        const u=clamp((t-.26)/.48,0,1);
        e.y=lerp(spot.y,spot.bank,u);e.moving=true;e.walkDistance+=dt*85;
        if(u===1){pose(e,"walk");e.pool=null;e.wet=true;e.shotClock=1.05;e.patrol=0;}
        return;
      }
      case "flee":escape(e,dt);return;
    }
    if(aim(e,dt))return;
    if((e.patrol-=dt)<=0){
      e.pace*=-1;e.patrol=1.25+Math.random();
      const away=Math.hypot(player.x-e.x,player.y-e.y)<230;
      e.tx=clamp(e.x+(away?Math.sign(e.x-player.x):e.pace)*185,240,1430);
      e.ty=clamp(e.y+(away?Math.sign(e.y-player.y)*95:(520-e.y)*.55),361,743);
    }
    step(e,e.tx-e.x,e.ty-e.y,70,dt);
  }
  function ripple(time,splash=0){
    ctx.save();
    for(let j=0;j<3;j++){
      const u=(time*1.6+j/3)%1;
      ctx.globalAlpha=(1-u)*.72;
      ctx.strokeStyle="#bcebea";ctx.lineWidth=1.5;
      ctx.beginPath();ctx.ellipse(0,0,13+u*34,3+u*8,0,0,Math.PI*2);ctx.stroke();
    }
    ctx.fillStyle="#b6eeee";
    for(let j=0;j<24;j++){
      const a=j*2.4;
      ctx.globalAlpha=.35+.27*Math.sin(a+time*8);
      ctx.fillRect(Math.sin(a)*(21+22*splash),Math.cos(a)*5-splash*(7+j%6*5),3,2+4*splash);
    }
    ctx.restore();
  }
  // Where the health bar sits above him, or null while the water hides him.
  function healthTop(e){
    const t=e.stateTime;
    if(land(e))return -101;
    if(e.state==="wading")return t<.24?null:-58;
    if(e.state==="climb")return Math.round(45*clamp(1-t/.26,0,1))-101;
    return null;
  }
  let flightSprite;
  function drawArrow(a){
    if(!flightSprite){
      // Keep the painted arrow itself and give it a hairline rim that brightens to the tip.
      flightSprite=document.createElement("canvas");
      flightSprite.width=232;flightSprite.height=89;
      const g=flightSprite.getContext("2d"),rim=layer(232);
      rim.translate(20,20);around(rim,arrow,3,16);rim.setTransform(1,0,0,1,0,0);
      rim.globalCompositeOperation="source-in";
      const tone=rim.createLinearGradient(20,0,212,0);
      tone.addColorStop(0,"rgba(74,104,38,.45)");
      tone.addColorStop(.6,"rgba(132,178,54,.75)");
      tone.addColorStop(1,"rgba(226,250,140,.95)");
      rim.fillStyle=tone;rim.fillRect(0,0,232,232);
      g.shadowColor="rgba(122,190,40,.75)";g.shadowBlur=13;
      g.drawImage(rim.canvas,0,0);
      g.shadowColor="transparent";
      g.filter="brightness(1.45) saturate(1.2)";
      g.drawImage(arrow,20,20);
    }
    const dx=Math.sin(a.angle),dy=Math.cos(a.angle),clock=4.5-a.life;
    const trail=ctx.createLinearGradient(-84,0,-20,0);
    trail.addColorStop(0,"rgba(120,170,46,0)");
    trail.addColorStop(1,"rgba(142,196,62,.42)");
    ctx.fillStyle=trail;
    ctx.beginPath();ctx.moveTo(-84,0);ctx.lineTo(-20,-3.5);ctx.lineTo(-20,3.5);ctx.fill();
    // Slime falls straight down whichever way the arrow flies.
    for(let i=0;i<5;i++){
      const u=(clock*2.1+i/5)%1,back=-12-u*58-i%2*7,fall=u*u*17;
      ctx.globalAlpha=.9*(1-u);
      ctx.fillStyle=i%2?"#a9cf4e":"#6f9632";
      const r=2.1-u;
      ctx.beginPath();ctx.arc(back+dx*fall,dy*fall,r,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    if(dy<0)ctx.scale(1,-1);
    ctx.drawImage(flightSprite,-37,-14.2,74,28.4);
  }
  function draw(e,time){
    if(!imageReady(atlas))return;
    const t=e.stateTime,dead=e.state==="dying",pool=spots[e.pool];
    ctx.save();ctx.translate(Math.round(e.x-camera.x),Math.round(e.y-camera.y));
    if(e.state==="surfacing" || e.state==="submerged"){
      if(e.state==="submerged")ripple(time,Math.sin(t/.55*Math.PI));
      else if(t>=e.delay)ripple(time);
      ctx.restore();return;
    }
    const water=e.state==="wading", leap=e.state==="dive", climb=e.state==="climb";
    const sink=water?45+45*clamp(1-t/.24,0,1)+2*Math.sin(time*5):
      climb?45*clamp(1-t/.26,0,1):leap?-29*Math.sin(Math.PI*t/.42)+68*clamp((t-.33)/.09,0,1):0;
    if(!water && !climb && !leap){
      ctx.globalAlpha=.5;drawPixelEllipse(-26,-4,52,10,"#061118");ctx.globalAlpha=1;
    }
    ctx.save();
    if(water || climb || (leap && t>.33)){
      ctx.beginPath();ctx.rect(-90,-170,180,170);ctx.clip();
    }
    ctx.translate(0,sink);if(e.heading>4)ctx.scale(-1,1);
    const view=Math.min(e.heading,8-e.heading);
    let act=0,i=Math.floor(time*6)%8;
    if(dead){act=3;i=Math.min(7,Math.floor(t*11));ctx.globalAlpha=clamp((3-t)/1.1,0,1);}
    else if(e.stunTime>0 || (e.state==="flee" && e.dry>5.3)){
      act=2;i=e.stunTime>0?3+Math.round(Math.sin(time*5)):Math.min(7,Math.floor((6-e.dry)*11));
    }else if(e.aim>0 || e.release>0){
      act=4;i=e.aim>0?Math.min(4,Math.floor(e.aim*5/aimTime)):clamp(5+Math.floor((.27-e.release)*11),5,7);
    }else if(e.moving || leap){act=1;i=leap?2:Math.floor(e.walkDistance/7)%8;}
    const n=act*40+view*8+i;
    ctx.save();
    if(e.hit>.12)ctx.filter="brightness(1.8)";
    if(land(e) && e.wet)wetSprite(n,e,time);
    else ctx.drawImage(atlas,n%20*160,Math.floor(n/20)*160,160,160,-68,-114,136,136);
    ctx.restore();
    if(land(e) && e.wet)drips(e,time);
    if(e.shove)spray(e);
    if(e.steamTime>0 && imageReady(steam)){
      const u=1-e.steamTime/.72;
      ctx.globalAlpha=Math.min(1,3*(1-u));
      ctx.drawImage(steam,Math.min(3,Math.floor(u*4))*128,0,128,160,-65,-135-25*u,130,132);
    }
    ctx.restore();
    if(water)ripple(time,Math.max(0,1-t/.35));
    if(climb){ctx.translate(0,pool.y-e.y);ripple(time,Math.max(0,1-t/.6));}
    ctx.restore();
  }
  function drawSlow(x,y,time){
    if(!imageReady(veil))return;
    ctx.save();ctx.globalAlpha=Math.min(1,player.frostSlowTime*4);
    ctx.filter="sepia(1) hue-rotate(34deg) saturate(3) brightness(.72)";
    ctx.drawImage(veil,Math.floor(time*7)%4*128,0,128,160,x-31,y-24,62,32);
    ctx.restore();
  }
  return {spawn,land,healthTop,exposed,absorb,update,draw,arrow,drawArrow,drawSlow,tick,zoom,frame,reset};
})();
