(function(root){
 "use strict";
 const words={ru:{title:"Тренировка Мириэль",entry:"T · Стрельба по мишени",exit:"В сад · Esc",help:"Наведи мышь · Зажми и отпусти ЛКМ / Пробел · P — пауза",ready:"Натяни тетиву — отпусти в зелёной зоне",drawing:"Держи прицел…",flight:"Стрела в полёте",over:"Раунд завершён",pause:"Пауза",again:"Ещё раунд · R",distance:"Дистанция",wind:"Ветер",off:"выкл.",on:"вкл.",left:"влево",right:"вправо",calm:"штиль",score:"Очки",best:"Рекорд",arrow:"Стрелы",save:"Рекорд только до закрытия: сохранение недоступно"},en:{title:"Miriel’s archery practice",entry:"T · Archery practice",exit:"Garden · Esc",help:"Aim with mouse · Hold/release left click or Space · P — pause",ready:"Draw and release in the green zone",drawing:"Hold steady…",flight:"Arrow in flight",over:"Round complete",pause:"Paused",again:"New round · R",distance:"Distance",wind:"Wind",off:"off",on:"on",left:"left",right:"right",calm:"calm",score:"Score",best:"Best",arrow:"Arrows",save:"Storage unavailable: record is session-only"},uk:{title:"Тренування Міріель",entry:"T · Стрільба по мішені",exit:"У сад · Esc",help:"Наведи мишу · Затисни й відпусти ЛКМ / Пробіл · P — пауза",ready:"Натягни тятиву — відпусти в зеленій зоні",drawing:"Тримай приціл…",flight:"Стріла летить",over:"Раунд завершено",pause:"Пауза",again:"Ще раунд · R",distance:"Відстань",wind:"Вітер",off:"вимк.",on:"увімк.",left:"ліворуч",right:"праворуч",calm:"штиль",score:"Очки",best:"Рекорд",arrow:"Стріли",save:"Збереження недоступне: рекорд лише в цій сесії"}};
 const KEY="miriel.archery.records.v1";
 function create(background,onShot=()=>{},onImpact=()=>{}){
  const game=root.Archery.create(),s=game.state;let records={},saved=false,storageFailed=false,lastCount=0;
  try{const data=JSON.parse(localStorage.getItem(KEY)||"{}");if(data&&typeof data==="object"&&!Array.isArray(data))for(const [k,v]of Object.entries(data))if(Number.isInteger(v)&&v>=0&&v<=50)records[k]=v;}catch{}
  const art={};let targetTexture=null;
  for(const [key,file]of Object.entries({background:"garden-range-v1.webp",target:"target-v1.webp",equipment:"equipment-v1.webp"})){
    art[key]=new Image();art[key].src="./assets/minigames/archery/"+file;
  }
  const ready=im=>im.complete&&im.naturalWidth>0;
  function prepareTarget(){
    if(targetTexture||!ready(art.target))return;
    targetTexture=document.createElement("canvas");targetTexture.width=600;targetTexture.height=620;
    const t=targetTexture.getContext("2d"),im=art.target;
    const cx=625,cy=525,sourceRadius=443,scale=200/sourceRadius;
    t.drawImage(im,300-cx*scale,250-cy*scale,1254*scale,1254*scale);
    // Resample painted rings radially to the existing scoring boundaries.
    const dest=[0,30,70,116,160,200],source=[0,90,181,275,368,443];
    for(let radius=200;radius>=1;radius--){
      let band=1;while(radius>dest[band])band++;
      const sr=source[band-1]+(radius-dest[band-1])/(dest[band]-dest[band-1])*(source[band]-source[band-1]);
      const k=radius/sr;
      t.save();t.beginPath();t.arc(300,250,radius,0,Math.PI*2);t.clip();
      t.drawImage(im,300-cx*k,250-cy*k,1254*k,1254*k);t.restore();
    }
  }
  const key=()=>`${s.distance}:${s.windEnabled?1:0}`;
  const radius=()=>s.distance===12?153:s.distance===20?119:91;
  function text(c,str,x,y,size=20,col="#f8ecd1",align="center"){c.fillStyle=col;c.font=`600 ${size}px system-ui`;c.textAlign=align;c.fillText(str,x,y)}
  function roundedPath(c,x,y,width,height,radius=10){
    const r=Math.min(radius,width/2,height/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+width-r,y);c.quadraticCurveTo(x+width,y,x+width,y+r);c.lineTo(x+width,y+height-r);c.quadraticCurveTo(x+width,y+height,x+width-r,y+height);c.lineTo(x+r,y+height);c.quadraticCurveTo(x,y+height,x,y+height-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();
  }
  function glassPanel(c,x,y,width,height,alpha=.9){
    const g=c.createLinearGradient(x,y,x,y+height);g.addColorStop(0,`rgba(20,57,48,${alpha})`);g.addColorStop(1,`rgba(7,31,28,${alpha})`);
    roundedPath(c,x,y,width,height,12);c.fillStyle=g;c.fill();c.strokeStyle="rgba(218,183,102,.72)";c.lineWidth=2;c.stroke();
    roundedPath(c,x+4,y+4,width-8,height-8,9);c.strokeStyle="rgba(160,208,157,.17)";c.lineWidth=1;c.stroke();
  }
  function glassButton(c,x,y,width,height,label,active=true,accent=false){
    const g=c.createLinearGradient(x,y,x,y+height);g.addColorStop(0,active?(accent?"#66855b":"#416f5b"):"#263d35");g.addColorStop(1,active?(accent?"#365844":"#264a40"):"#1c302b");
    roundedPath(c,x,y,width,height,8);c.fillStyle=g;c.fill();c.strokeStyle=active?"rgba(235,202,119,.8)":"rgba(141,151,125,.35)";c.lineWidth=1.5;c.stroke();
    text(c,label,x+width/2,y+height/2+6,height>=40?17:15,active?"#fff0c7":"#929d8d");
  }
  function windLabel(w){
    if(!s.windEnabled)return `${w.wind}: ${w.off}`;
    const strength=Math.abs(s.wind);
    if(strength<.08)return `${w.wind}: ${w.calm}`;
    return `${w.wind}: ${s.wind<0?w.left:w.right} ${strength.toFixed(1)}`;
  }
  function arrow(c,x,y,angle=0,embedded=false){
    if(!ready(art.equipment))return;
    c.save();c.translate(x,y);c.rotate(-Math.PI/4+angle);
    const length=embedded?96:68,width=embedded?9.4:6.6;
    c.drawImage(art.equipment,75,355,1385,134,-length,-width/2,length,width);c.restore();
  }
  function release(){if(game.release())onShot();}
  function reset(d=s.distance,w=s.windEnabled){game.reset(d,w);saved=false;lastCount=0;}
  function draw(c,lang){const w=words[lang]||words.en,r=radius();c.save();c.imageSmoothingEnabled=true;
   if(ready(art.background))c.drawImage(art.background,0,0,1280,720);
   else if(background.complete&&background.naturalWidth)c.drawImage(background,130,60,600,337.5,0,0,1280,720);
   prepareTarget();
   if(targetTexture)c.drawImage(targetTexture,640-300*r/200,345-250*r/200,600*r/200,620*r/200);
   for(let i=0;i<s.shots.length;i++){const a=s.shots[i],shake=Math.exp(-(s.time-a.at)*10)*Math.sin((s.time-a.at)*55)*.15;arrow(c,640+a.x*r,345+a.y*r,a.impactAngle+shake,true);}
   // The illustrated pennant bends in strips while its attachment stays fixed.
   if(ready(art.equipment))for(let y=0;y<490;y+=5){
     const bend=(y/490)*s.wind*16+Math.sin(s.time*3-y*.014)*Math.abs(s.wind)*2;
     c.drawImage(art.equipment,574,505+y,390,Math.min(5,490-y),916+bend,179+y*.27,105.3,Math.min(5,490-y)*.27);
   }
   if(s.phase==="drawing"||s.phase==="ready"){const a=game.aim(),x=640+a.x*r,y=345+a.y*r;c.strokeStyle=s.held>=.9&&s.held<=1.6?"#b9ff9d":"#fff4d5";c.lineWidth=2;c.beginPath();c.arc(x,y,9,0,Math.PI*2);c.moveTo(x-16,y);c.lineTo(x+16,y);c.moveTo(x,y-16);c.lineTo(x,y+16);c.stroke();}
   if(s.flight){const a=s.flight,u=Math.min(1,a.t/a.duration);const x=640+a.x*r*u,y=665+(345+a.y*r-665)*u-140*Math.sin(Math.PI*u);arrow(c,x,y,-.3*(1-u));}
   // Textured bow limbs flex; the thin string remains a dynamic line.
   const drawPower=s.phase==="drawing"?Math.min(1,s.held/.9):0;
   if(ready(art.equipment))c.drawImage(art.equipment,15,20,1505,280,435,477+drawPower*8,410,88-drawPower*8);
   c.strokeStyle="#efdfb3";c.lineWidth=1.5;c.beginPath();c.moveTo(444,553);c.lineTo(640,532+drawPower*36);c.lineTo(836,553);c.stroke();
   glassPanel(c,10,10,690,88,.92);glassPanel(c,405,576,470,134,.92);
   text(c,w.title,28,34,24,"#ffe1a0","left");text(c,`${w.score}: ${s.total}/50   ${w.arrow}: ${s.shots.length}/5   ${w.best}: ${records[key()]||0}`,28,68,19,"#ebdfbd","left");
   glassButton(c,1080,20,176,44,w.exit,true);
   const config=s.shots.length===0&&s.phase==="ready"||s.phase==="over";
   glassButton(c,730,70,180,34,`${w.distance}: ${s.distance} m`,config);
   glassButton(c,920,70,180,34,windLabel(w),config,s.windEnabled);
   text(c,s.paused?w.pause:w[s.phase],640,603,21);
   if(s.phase==="over"){glassButton(c,490,618,300,42,w.again,true,true);}else{roundedPath(c,430,625,420,12,6);c.fillStyle="#62705b";c.fill();c.fillStyle="#92ba73";c.fillRect(430+.9/2.5*420,625,.7/2.5*420,12);c.fillStyle="#fff2c9";c.fillRect(428+Math.min(s.held/2.5,1)*420,621,4,20);}
   text(c,w.help,640,687,17);if(storageFailed)text(c,w.save,640,711,12,"#ffd2a5");c.restore();
  }
  return {game,draw,move(x,y){game.move((x-640)/radius(),(y-345)/radius())},release,cancel:game.cancel,key(e){if(e.code==="KeyP"&&!e.repeat){game.cancel();s.paused=!s.paused;}if(e.code==="Space"&&!e.repeat)game.begin();if(e.code==="KeyR"&&s.phase==="over"&&!s.paused)reset();},down(x,y){if(s.paused)return;if(s.phase==="over"&&x>=490&&x<=790&&y>=618&&y<=657){reset();return;}if((s.shots.length===0&&s.phase==="ready"||s.phase==="over")&&y>=70&&y<=102){if(x>=730&&x<910)reset(root.Archery.distances[(root.Archery.distances.indexOf(s.distance)+1)%3]);if(x>=920&&x<=1100)reset(s.distance,!s.windEnabled);return;}if(y>110&&y<574){this.move(x,y);game.begin();}},update(dt){game.update(dt);if(s.shots.length>lastCount){lastCount=s.shots.length;onImpact();}if(s.phase==="over"&&!saved){records[key()]=Math.max(records[key()]||0,s.total);try{localStorage.setItem(KEY,JSON.stringify(records));}catch{storageFailed=true;}saved=true;}}};
 }
 root.ArcheryView={create,words};
})(globalThis);
