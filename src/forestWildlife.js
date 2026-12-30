"use strict";

// All positions are on the original Deep Forest painting. Wildlife never
// participates in the walk mask, combat targeting, or quest interactions.
const forestWildlife = (() => {
  const atlas = new Image();
  atlas.src = "./assets/characters/ambient/forest-wildlife.webp";
  const squirrel = new Image();
  squirrel.src = "./assets/characters/ambient/red-squirrel.webp";
  const hare = {phase:"hidden", x:0, y:0};
  const leaves = [];
  let clock, nextLeaf;
  const trail = [[424,149],[473,188],[539,225],[610,263],[664,298],[718,341],[758,382]];
  const branches = [[274,38,206],[498,66,269],[676,74,307],[907,46,331],
    [1066,133,426],[1262,236,546],[955,433,747],[1186,562,863]];
  const colors = [["#9a652f","#e5ab51"],["#7a7929","#c8b547"],["#7a4824","#d48638"]];
  function drop(index,age=0) {
    const [x,y,floor]=branches[index];
    leaves.push({x:x+Math.random()*80-40,y,floor,age,duration:3+Math.random()*2,
      sway:Math.random()*6, drift:Math.random()*108-54, color:colors[Math.floor(Math.random()*3)]});
  }
  function reset() {
    clock=0;
    nextLeaf=.9;
    leaves.length=0;
    drop(1,1.1);
    drop(4,.5);
    hare.phase="hidden";
  }
  function begin(phase) {
    hare.phase=phase;
    hare.age=0;
  }
  function update(dt) {
    clock+=dt;
    for (let i=leaves.length-1;i>=0;i--) {
      const l=leaves[i];
      l.age+=dt;
      if (l.age>l.duration+2) leaves.splice(i,1);
    }
    nextLeaf-=dt;
    if (nextLeaf<=0) {
      drop(Math.floor(Math.random()*branches.length));
      nextLeaf=1.25+Math.random()*2.4;
    }
    if (hare.phase==="hidden" && player.x>=180 && player.x<572 && player.y<340 && imageReady(atlas)) begin("emerge");
    if (hare.phase==="hidden" || hare.phase==="gone") return;
    hare.age+=dt;
    if (hare.phase==="listen") {
      hare.frame=Math.floor(hare.age*11)%16;
      if (hare.age>2.15 || (hare.age>.46 && Math.hypot(player.x-hare.x,player.y-hare.y)<112)) begin("escape");
      else return;
    }
    const escape=hare.phase==="escape";
    const step=hare.age/(escape ? .218 : .257);
    const n=Math.min(2,Math.floor(step))+(escape?3:0);
    const part=step>=3?1:step%1;
    const u=clamp((part-.075)/.85,0,1);
    const a=trail[n], b=trail[n+1];
    hare.x=lerp(a[0],b[0],u);
    hare.y=lerp(a[1],b[1],u);
    hare.lift=4*u*(1-u)*(escape?16:13);
    hare.frame=Math.round(u*15);
    if (step>=3) {
      begin(escape?"gone":"listen");
      hare.frame=0;
    }
  }
  function sprite(x,y,row,frame,size,face,lift=0) {
    ctx.save();
    ctx.translate(Math.round(x-camera.x),Math.round(y-camera.y));
    ctx.fillStyle="rgba(15,10,4,.45)";
    ctx.beginPath();
    ctx.ellipse(0,0,6-lift*.108,1.8,0,0,Math.PI*2);
    ctx.fill();
    ctx.scale(face,1);
    ctx.drawImage(atlas,frame*128,row*128,128,128,-size/2,-Math.round(size*46/64+lift),size,size);
    ctx.restore();
  }
  function addAnimals(entities) {
    if (imageReady(squirrel)) entities.push({type:"forestSquirrel",y:154});
    if (!imageReady(atlas)) return;
    if (hare.phase!=="hidden" && hare.phase!=="gone") entities.push({type:"forestHare",y:hare.y});
  }
  function drawHare() {
    ctx.save();
    // Ragged edges of the two fern clumps hide the feet first.
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    ctx.beginPath();
    ctx.moveTo(405,201);
    for (let i=0;i<14;i++) ctx.lineTo(405+i*5,201-i*4+(i%2)*7);
    ctx.lineTo(800,120);
    for (let i=0;i<22;i++) ctx.lineTo(800-i*5,331+i*3+(i%2)*9);
    ctx.lineTo(405,390);
    ctx.closePath();
    ctx.clip();
    ctx.translate(Math.round(camera.x),Math.round(camera.y));
    sprite(hare.x,hare.y,hare.phase==="listen"?1:0,hare.frame,46,1,hare.lift);
    ctx.restore();
  }
  function drawSquirrel() {
    const chew=clock%5.6;
    const f=chew<2.5 ? Math.floor(chew*32/2.5)%16 : Math.floor((chew-2.5)*16/3.1);
    const x=Math.round(839-camera.x), y=Math.round(154-camera.y);
    ctx.save();
    ctx.fillStyle="rgba(15,10,4,.48)";
    ctx.beginPath();
    ctx.ellipse(x,y,7,2,.22,0,Math.PI*2);
    ctx.fill();
    ctx.drawImage(squirrel,f*48,0,48,48,x-11,y-24,29,29);
    ctx.restore();
  }
  function drawLeaves() {
    ctx.save();
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    for (const l of leaves) {
      const p=Math.min(1,l.age/l.duration), wave=p*12+l.sway;
      ctx.save();
      ctx.translate(l.x+p*l.drift+19*Math.sin(wave),lerp(l.y,l.floor,p)+4*Math.sin(wave*2));
      ctx.rotate(.9*Math.sin(wave)+.45);
      ctx.scale(1,.23+.77*Math.abs(Math.sin(wave*1.45)));
      ctx.globalAlpha=.89*Math.min(1,l.age*3,(l.duration+2-l.age)*.8);
      ctx.fillStyle=l.color[0];
      ctx.beginPath();
      ctx.moveTo(-5,0);ctx.quadraticCurveTo(-2,-6,5,0);ctx.quadraticCurveTo(1,5,-5,0);ctx.fill();
      ctx.fillStyle=l.color[1];
      ctx.fillRect(-3,-1,7,1);
      ctx.fillRect(-2,-2,4,1);
      ctx.restore();
    }
    ctx.restore();
  }
  return {reset,update,addAnimals,drawHare,drawSquirrel,drawLeaves};
})();
