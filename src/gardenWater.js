/* Animated overlay in original garden coordinates (1672 x 941). */
(function(root){
  "use strict";
  function path(c){
    c.beginPath();c.moveTo(939,207);
    c.bezierCurveTo(968,145,1115,118,1221,117);
    c.bezierCurveTo(1330,115,1429,160,1437,220);
    c.bezierCurveTo(1442,279,1360,328,1242,337);
    c.bezierCurveTo(1110,344,975,313,944,263);
    c.bezierCurveTo(934,247,930,228,939,207);c.closePath();
  }
  function create(image){
    const ox=918,oy=100,w=540,h=255;
    const layer=document.createElement("canvas");layer.width=w;layer.height=h;
    const c=layer.getContext("2d");
    const mask=document.createElement("canvas");mask.width=w;mask.height=h;
    const m=mask.getContext("2d");m.translate(-ox,-oy);m.filter="blur(3px)";m.fillStyle="white";path(m);m.fill();
    function draw(ctx,time){
      const phase=(time%12)/12*Math.PI*2;
      c.clearRect(0,0,w,h);
      for(let y=112;y<346;y+=2){
        const dx=1.45*Math.sin(y*.076+phase*3)+.55*Math.sin(y*.12-phase*2);
        const dy=.65*Math.sin(y*.061-phase*2);
        c.drawImage(image,ox,y+dy,w,2,dx,y-oy,w,2);
      }
      c.globalCompositeOperation="destination-in";c.drawImage(mask,0,0);c.globalCompositeOperation="source-over";
      ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(layer,ox,oy);
      ctx.save();path(ctx);ctx.clip();
      for(let i=0;i<5;i++){
        const p=((time/2.4+i/5)%1+1)%1;
        ctx.beginPath();ctx.ellipse(1294,142,13+p*56,4+p*19,.06,0,Math.PI*2);
        ctx.strokeStyle=`rgba(194,240,233,${.13*Math.sin(p*Math.PI)})`;ctx.lineWidth=1;ctx.stroke();
      }
      ctx.restore();
      ctx.save();ctx.beginPath();ctx.moveTo(1273,65);ctx.lineTo(1323,77);ctx.lineTo(1305,138);ctx.lineTo(1257,128);ctx.closePath();ctx.clip();
      for(let i=0;i<16;i++){
        const p=((time/1.2+i*.173)%1+1)%1;
        const x=1277+(i*17%45)-p*14,y=65+p*76;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2,y+12);
        ctx.strokeStyle=`rgba(221,249,247,${.17*Math.sin(p*Math.PI)})`;ctx.lineWidth=1;ctx.stroke();
      }
      ctx.restore();ctx.restore();
    }
    return {draw};
  }
  root.createGardenWater=create;
})(globalThis);
