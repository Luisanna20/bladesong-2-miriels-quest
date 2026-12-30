"use strict";

// Body bounds, floor offset from the rack's foot and helmet roll direction.
const barracksArmor = (() => {
  const racks = [
    [635,106,50,93,12,1],
    [1095,102,50,97,13,-1],
    [240,228,42,77,8,1],
    [70,627,53,83,-4,1],
    [130,742,56,101,-15,1],
    [1591,742,58,100,-27,-1],
  ].map(([x,top,w,h,offset,sign],id)=>({x,top,w,h,sign,ground:top+h+offset,id,age:Infinity}));
  const sound = new Audio("./assets/audio/castle/falling-plate.mp3");
  const stone = new Image();
  stone.src = "./assets/locations/overlays/barracks-bare-stone-v1.webp";
  const fps=20, last=25;
  function reset() {
    for(const r of racks) r.age=Infinity;
  }
  function update(dt) {
    for(const r of racks) if(r.age<last/fps) r.age+=dt;
  }
  function knock(r) {
    state.barracksArmorDown[r.id]=true;
    r.age=0;
    if(state.sfxVolume) playSfx(sound,.8);
    return true;
  }
  function hitShot(shot,dt) {
    // Sweep the projectile segment against the narrower helmet and wider breastplate.
    for(const r of racks) {
      if(state.barracksArmorDown[r.id]) continue;
      for(const [offset,rx,ry] of [[.2,.29,.2],[.52,.55,.29],[.81,.34,.19]]) {
        const x=(shot.x-r.x)/(r.w*rx), y=(shot.y-r.top-r.h*offset)/(r.h*ry);
        const vx=shot.vx*dt/(r.w*rx), vy=shot.vy*dt/(r.h*ry);
        const t=clamp((vx*x+vy*y)/(vx*vx+vy*vy||1),0,1);
        if ((x-vx*t)**2+(y-vy*t)**2<=1) return knock(r);
      }
    }
    return false;
  }
  function strike(knight,dx,dy,reach) {
    for(const r of racks) {
      if(state.barracksArmorDown[r.id]) continue;
      const x=r.x-knight.x, y=r.top+r.h-knight.y, d=Math.hypot(x,y);
      if(d<=reach+18 && x*dx+y*dy>d*.36) knock(r);
    }
  }

  // Cut independent pieces from the painted steel. All frames are cached in
  // small local sheets on first use, without pixel reads (works with file://).
  const parts=[
    // Outline, resting offset, rotation, contact time and helmet roll distance.
    [[[-14,53],[-1,53],[-1,84],[-8,94],[-14,86]],-9,6,1.22,.32,0],
    [[[0,53],[13,52],[14,87],[7,94],[1,85]],9,5,1.76,.36,0],
    [[[-25,44],[-20,23],[-11,26],[-14,48],[-21,68],[-25,69]],-15,-2,-.86,.44,0],
    [[[12,24],[19,17],[25,32],[24,54],[17,49]],15,2,1.05,.47,0],
    [[[-17,28],[-6,26],[0,32],[12,26],[17,39],[13,53],[0,62],[-14,54]],0,-3,.39,.51,0],
    [[[-8,25],[-7,13],[0,0],[7,14],[8,25],[0,30]],12,-3,.51,.65,17],
  ];
  function polygon(g,points) {
    g.beginPath();
    for(const [x,y] of points) g.lineTo(x,y);
    g.closePath();
  }
  function bareRack(g,r) {
    const {x,top,w,h,id}=r;
    // Clean masonry and floor where the armour stood, matched to the painting.
    if(imageReady(stone)) g.drawImage(stone,id*112,0,112,128,x-56,top-10,112,128);
    g.save();
    g.translate(x,top+h-(id===5?14:3));
    g.scale(w/50,h/94);
    if (id>=2) g.transform(id===5?-.8:.8,id===5?-.22:.16,0,.92,0,0);
    g.fillStyle="#05050aba";g.beginPath();g.ellipse(0,0,21,4,0,0,Math.PI*2);g.fill();
    // Quarter braces, iron shoes, worn brass pegs and a split wooden rail.
    for (const side of [-1,1]) {
      g.save(); g.scale(side,1);
      polygon(g,[[1,-32],[1,-43],[15,-56],[20,-55]]);
      g.fillStyle="#271b18"; g.fill();
      g.strokeStyle="#0b0809"; g.stroke();
      g.fillStyle="#1d1615";g.fillRect(9,-5,5,11);
      g.fillStyle="#504039";g.fillRect(10,-5,1,9);
      g.restore();
    }
    for(const [left,y,width,height] of [[-3,-74,6,76],[-20,-57,40,5],[-15,-2,30,5]]) {
      g.fillStyle="#080609";g.fillRect(left-1,y-1,width+2,height+2);
      g.fillStyle="#261917";g.fillRect(left,y,width,height);
      g.fillStyle="#584438";g.fillRect(left,y,width,1);
      g.fillStyle="#41312a";g.fillRect(left,y,1,height);
      for(let i=2;i<width+height-7;i+=7) {
        g.fillStyle=i%2?"#100c10":"#53392b";
        if(width>height) g.fillRect(left+i,y+2,4,1);
        else g.fillRect(left+2,y+i,1,5);
      }
    }
    for(const [sx,sy] of [[-17,-55],[17,-55],[0,-55],[0,-71],[0,-24],[-12,0],[12,0]]) {
      g.fillStyle="#100f14";g.fillRect(sx-3,sy-3,6,7);
      g.fillStyle="#363646";g.fillRect(sx-2,sy-2,4,5);
      g.fillStyle="#84818a";g.fillRect(sx-2,sy-2,3,1);
      g.fillStyle="#b09567";g.fillRect(sx-1,sy,1,1);
    }
    g.restore();
  }
  function makeSheet(map,r) {
    const left=r.x-50, top=r.top-6;
    const w=100,h=r.ground-top+32;
    const sheet=document.createElement("canvas");
    sheet.width=w*6; sheet.height=h*Math.ceil((last+1)/6);
    const g=sheet.getContext("2d");
    for(let f=0;f<=last;f++) {
      const t=f/fps;
      g.save();
      g.translate(f%6*w-left,Math.floor(f/6)*h-top);
      g.beginPath();g.rect(left,top,w,h);g.clip();
      for(const [outline,ox,oy,angle,contact,roll] of parts) {
        const xs=outline.map(p=>p[0]),ys=outline.map(p=>p[1]);
        const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
        const startX=r.x+cx*r.w/50,startY=r.top+cy*r.h/94;
        const u=clamp(t/contact,0,1),fall=u*u;
        const travel=roll*(1-(1-clamp((t-contact)/.55,0,1))**2);
        const endX=r.x+(roll?r.sign*ox:ox),endY=r.ground+oy+Math.sin(r.id*3+cx)*2;
        const x=lerp(startX,endX,fall)+r.sign*travel;
        const y=lerp(startY,endY,fall);
        if(u>.6) {
          g.fillStyle="rgba(0,0,5,"+(.55*(u-.6)/.4)+")";
          g.beginPath();g.ellipse(x,endY+6,15,6,0,0,Math.PI*2);g.fill();
        }
        g.save();
        g.translate(x,y);
        g.scale(lerp(r.w/50,1,u),lerp(r.h/94,.85,u));
        g.rotate((roll?r.sign:1)*angle*(.4*u+.6*fall)+r.sign*travel/11+.22*u*Math.sin(r.id*4+cx));
        g.translate(-cx,-cy);
        polygon(g,outline);
        g.lineWidth=2.5;g.strokeStyle="#06060a";g.stroke();
        g.clip();
        g.drawImage(map,610,106,50,94,-25,0,50,94);
        g.globalCompositeOperation="screen";
        g.globalAlpha=.22+.18*Math.sin(Math.PI*u);
        g.drawImage(map,610,106,50,94,-25,0,50,94);
        g.restore();
      }
      g.restore();
    }
    return {sheet,left,top,w,h};
  }
  function draw(map) {
    ctx.save();
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    for(const r of racks) {
      if(!state.barracksArmorDown[r.id]) continue;
      bareRack(ctx,r);
      const {sheet,left,top,w,h}=r.frames ||= makeSheet(map,r);
      const f=Math.min(last,Math.floor(r.age*fps));
      ctx.drawImage(sheet,f%6*w,Math.floor(f/6)*h,w,h,left,top,w,h);
    }
    ctx.restore();
  }
  return {reset,update,hitShot,strike,draw};
})();
