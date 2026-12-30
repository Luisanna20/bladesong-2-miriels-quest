// Coordinates follow the unscaled 1672 x 941 village painting.
const villageCrows = (() => {
  const roofs = [
    [[534,623],[629,505],[413,456],[270,582]],
    [[708,143],[901,163],[839,290],[648,248]],
    [[1153,489],[1206,578],[1401,658],[1442,565]],
  ];
  const cry = new Audio("./assets/audio/ambience/village-crow.mp3");
  const birds = [];
  let voice, quiet = 0;
  const ease = t => t*t*(3-2*t);
  function stop() {
    if (voice) {
      voice.pause();
      activeSfx.delete(voice);
      voice = null;
    }
  }
  function fly(b, roof, perch) {
    b.roof = roof;
    b.perch = perch;
    b.fromX = b.x; b.fromY = b.y;
    [b.tx,b.ty] = roofs[roof][perch];
    b.face = Math.sign(b.tx-b.x) || 1;
    b.duration = .9 + Math.hypot(b.tx-b.x,b.ty-b.y)/214;
    b.flight = 0;
    b.call = Infinity;
  }
  function enter() {
    quiet = 0;
    for (const [x,y,delay] of [[1030,686,.7],[-42,706,2.1]]) {
      const b = {x,y,delay,age:0,beak:0};
      fly(b,0,birds.length);
      birds.push(b);
    }
  }
  function update(dt, outside, active) {
    if (!outside) { stop(); birds.length = 0; return; }
    if (!active) { stop(); return; }
    if (!birds.length) enter();
    quiet -= dt;
    for (const b of birds) {
      b.delay -= dt;
      if (b.delay > 0) continue;
      b.age += dt;
      b.beak = Math.max(0,b.beak-dt);
      if (b.flight < 1) {
        b.flight = Math.min(1,b.flight+dt/b.duration);
        const u = b.flight, s = .47*u+.53*ease(u);
        b.x = lerp(b.fromX,b.tx,s);
        b.y = lerp(b.fromY,b.ty,s) - Math.sin(Math.PI*u)*(b.fromY>660 ? 49 : 87);
        if (u === 1) {
          b.rest = 7 + Math.random()*13;
          b.call = .55 + Math.random()*.9;
        }
      } else if ((b.rest -= dt) <= 0) {
        const other = birds.find(a=>a!==b);
        const roof = (b.roof+1+Math.floor(Math.random()*2))%3;
        let perch = Math.floor(Math.random()*roofs[roof].length);
        if (other.roof===roof && other.perch===perch) perch=(perch+1)%roofs[roof].length;
        fly(b,roof,perch);
      }
      b.call -= dt;
      if (b.call <= 0) {
        b.call = Infinity;
        if (quiet > 0 || villageOwl.awake) continue;
        quiet = 10 + Math.random()*9;
        b.beak = .53;
        const distance = Math.hypot(player.x-b.x*villageV2.scale,player.y-b.y*villageV2.scale);
        const gain = .54 * Math.max(.1,1-distance/1750);
        if (state.sfxVolume) {
          voice = playSfx(cry,gain);
          voice.preservesPitch = false;
          voice.playbackRate = .81+Math.random()*.17;
        }
      }
    }
  }

  function shape(color,path) {
    ctx.fillStyle=color;
    ctx.fill(path);
  }
  const tail = new Path2D("M-3 -2 L-17 0 L-16 3 L-14 4 L-4 3 Z");
  const folded = new Path2D("M5 -2 Q0 -7 -5 -3 L-13 2 L-7 2 L-9 3 Q3 5 5 -2");
  const mantle = new Path2D("M4 -2 Q-1 -6 -10 1 L-4 -1 L-6 1 Q2 0 4 -2");
  const beak = new Path2D("M2 -1 Q6 -2 9 1 L2 1 Z");
  const wing = new Path2D("M3 0 Q6 -7 2 -13 L-4 -23 L-4 -18 L-9 -23 L-7 -17 L-13 -21 L-10 -15 L-16 -17 L-12 -12 L-17 -13 Q-11 -5 -3 -1 Z");
  const coverts = new Path2D("M3 -2 Q5 -9 1 -13 L-3 -17 L-1 -12 L-6 -16 L-4 -11 L-10 -14 L-5 -8 L-10 -10 Q-5 -3 3 -2");
  const feet = new Path2D("M-2 2 L-3 7 L0 7 M2 2 L2 7 L5 7");
  function flap(stroke, far, spread) {
    ctx.save();
    ctx.translate(1,-2);
    ctx.scale(1,spread);
    ctx.transform(far ? .73 : 1,0,far ? -.46 : .23,(far ? .62 : .82)*stroke+(far ? .44 : -.35),0,0);
    shape(far?"#0c111d":"#05070e",wing);
    shape(far?"#1a2432":"#263245",coverts);
    ctx.restore();
  }
  function drawBird(b) {
    const u=b.flight, flying=u<1;
    const open = Math.min(1,u*8,(1-u)*9);
    const glide = ease(Math.max(0,Math.min(1,(u-.31)*12,(.66-u)*12)));
    const stroke = Math.sin(b.age*23)*(1-glide);
    const bob = flying ? Math.cos(b.age*23)*(1-glide)*open : .32*Math.sin(b.age*4);
    const calling = Math.sin(Math.PI*b.beak/.53);
    ctx.save();
    ctx.translate(b.x,b.y);
    ctx.scale(b.face,1);
    ctx.fillStyle = "rgba(0,0,0,"+(.66-.52*open)+")";
    ctx.beginPath();
    ctx.ellipse(0,open*74,9+open*6,2+open*2,0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(0,-7+bob-open*3);
    if (open<.7) {
      ctx.strokeStyle="#080910"; ctx.lineWidth=1.25;
      ctx.stroke(feet);
    }
    ctx.rotate(-.38*(1-open)-.14*calling);
    shape("#070910",tail);
    if (open>.08) flap(stroke,true,open);
    const oval=(x,y,w,h,c)=>{
      ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(x,y,w,h,0,0,Math.PI*2); ctx.fill();
    };
    oval(0,0,7.8,4.7,"#060810");
    oval(1,-2,6,2.7,"#1a2534");
    ctx.save();
    const glance = !flying && !calling ? Math.pow(Math.max(0,Math.sin(b.age*2.2)),8):0;
    ctx.translate(6+glance,-3+glance*2);
    ctx.rotate(.32*(1-open)+glance*.62-calling*.38);
    oval(0,0,4.5,4.3,"#080a11");
    oval(0,-2.5,3.6,1.35,"#29374a");
    shape("#121520",beak);
    ctx.rotate(calling*.42);
    shape("#04050a",beak);
    oval(1.5,-.9,.76,.76,"#a8bbc8");
    ctx.restore();
    if (open>.08) flap(stroke,false,open);
    else { shape("#080a11",folded); shape("#293447",mantle); }
    ctx.restore();
  }
  function draw() {
    ctx.save();
    ctx.translate(-Math.round(camera.x),-Math.round(camera.y));
    ctx.scale(villageV2.scale,villageV2.scale);
    for (const b of birds) if (b.delay<=0) drawBird(b);
    ctx.restore();
  }
  return {update,draw,stop};
})();
