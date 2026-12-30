/* The abandoned village. All contours use the 1672 x 941 painting's coordinates. */
// Fold the two painted leaves back across the opening
// using the original wood and stone textures from the 2508px village map.
function makeClosedBarnFront(map) {
  const tile = document.createElement("canvas");
  tile.width = 210;
  tile.height = 160;
  const g = tile.getContext("2d");
  g.translate(-190,-865);
  g.drawImage(map,190,865,210,160,190,865,210,160);

  // The wall on both sides is mended on its own sheet, which melts into the
  // painting beyond the open leaves instead of ending in a straight cut.
  const sides = document.createElement("canvas");
  sides.width = 210;
  sides.height = 160;
  const s = sides.getContext("2d");
  s.translate(-190,-865);

  // Project a strip of the painting onto the sloping facade. Negative
  // widths reverse the panel, keeping the hinge against the doorpost.
  function panel(g, x, y, w, h, sx, sy, sw, sh, slope) {
    g.save();
    g.transform(w/sw, .13*w/sw - slope*h/sh, 0, h/sh, x, y);
    g.beginPath();
    g.moveTo(0,0); g.lineTo(sw,sw*slope);
    g.lineTo(sw,sh+sw*slope); g.lineTo(0,sh);
    g.closePath(); g.clip();
    g.drawImage(map,-sx,-sy);
    g.restore();
  }
  // Reveal the planks and stone footing hidden by the open doors.
  panel(s,245,876,-55,150,414,902,55,150,.13);
  panel(s,350,889,50,150,465,909,50,150,.13);
  s.resetTransform();
  s.globalCompositeOperation = "destination-in";
  const melt = s.createLinearGradient(0,0,210,0);
  melt.addColorStop(0,"transparent");
  melt.addColorStop(7/210,"#000");
  melt.addColorStop(1-3/210,"#000");
  melt.addColorStop(1,"transparent");
  s.fillStyle = melt;
  s.fillRect(0,0,210,160);
  // Below the leaves the grass thins out onto the cobbles.
  s.globalCompositeOperation = "destination-out";
  for (const [from, to] of [[33,56], [178,160]]) {
    const thin = s.createLinearGradient(from,0,to,0);
    thin.addColorStop(0,"transparent");
    thin.addColorStop(1,"#000");
    s.fillStyle = thin;
    s.fillRect(Math.min(from,to),from < to ? 134 : 146,Math.abs(to-from),30);
  }
  g.drawImage(sides,190,865);
  panel(g,298,883,-57,119,346,887,44,112,.45);
  panel(g,298,883,57,119,201,889,47,118,-.26);
  g.transform(1,.13,0,1,241,876);
  g.fillStyle = "rgba(9,6,5,.75)";
  g.fillRect(56,0,2,119);
  g.fillRect(0,117,114,3);
  const shade = g.createLinearGradient(0,0,0,25);
  shade.addColorStop(0,"rgba(5,5,9,.78)");
  shade.addColorStop(1,"rgba(5,5,9,0)");
  g.fillStyle = shade;
  g.fillRect(0,0,114,25);
  g.resetTransform();
  // Feather the footing into the existing cobbles outside the door.
  g.globalCompositeOperation = "destination-in";
  const edge = g.createLinearGradient(0,135,0,159);
  edge.addColorStop(0,"#000");
  edge.addColorStop(.55,"#000");
  edge.addColorStop(1,"transparent");
  g.fillStyle = edge;
  g.fillRect(0,0,210,160);
  return tile;
}

function createDaskwoodVillageV2() {
  const scale = 1.5;
  const width = Math.round(1672 * scale), height = Math.round(941 * scale);
  const point = (x,y,dir="down") => ({ x: x*scale, y: y*scale, dir });
  const boundary = [
    113,365, 175,322, 318,317, 463,254, 626,162, 695,114, 875,94,
    988,160, 1115,232, 1248,316, 1360,331, 1500,413, 1568,528, 1589,684,
    1510,784, 1397,843, 1277,891, 1100,875, 981,823, 844,761, 764,748,
    653,786, 546,854, 509,930, 393,930, 371,856, 249,810, 145,779,
    59,711, 43,603, 97,458
  ];
  // Solid foundations and fenced yards. Keep openings in front of the steps.
  const solids = [
    [612,315, 652,292, 742,254, 866,268, 1006,325, 868,429,
      787,395, 765,352, 729,344, 681,377, 613,350],
    [98,610, 253,531, 665,594, 706,604, 706,637, 593,714, 584,716, 437,690,
      255,677, 235,665, 166,654, 119,674],
    [940,616, 1148,568, 1370,609, 1504,651, 1506,720, 1356,810,
      1262,851, 1176,819, 1228,803, 1246,731, 1192,719, 1141,748, 1030,708, 974,652],
    [399,761, 445,735, 446,724, 486,699, 516,716, 517,746, 478,760, 452,748, 408,769],
  ];
  const fences = [
    [360,321, 532,239], [1013,231,1196,302],
    [90,630,116,677],
    [950,632,1028,576], [918,692,993,731],
    [1176,819,1262,851,1484,741]
  ];
  // Rasterize only local geometry, never read the map bitmap (file:// safe).
  const mask = document.createElement("canvas");
  mask.width = width; mask.height = height;
  const g = mask.getContext("2d", {willReadFrequently:true});
  g.scale(scale, scale);
  g.lineJoin = g.lineCap = "round";
  function trace(coords, close) {
    g.beginPath();
    g.moveTo(coords[0],coords[1]);
    for (let i=2; i<coords.length; i+=2) g.lineTo(coords[i],coords[i+1]);
    if (close) g.closePath();
  }
  trace(boundary,true);
  g.fill();
  g.globalCompositeOperation = "destination-out";
  g.lineWidth = 18;
  for (const shape of solids) {
    trace(shape,true);
    g.fill();
    g.stroke();
  }
  for (const fence of fences) {
    trace(fence,false);
    g.stroke();
  }
  const pixels = g.getImageData(0,0,width,height).data;
  const rows = Array.from({length:height}, (_, y) => {
    const row = [];
    let inside = false;
    for (let x=0; x<width; x++) {
      const open = pixels[(y*width+x)*4+3] >= 128;
      if (inside !== open) row.push(open ? x : x-1);
      inside = open;
    }
    return row;
  });

  // Roof outlines and foot-depth profiles. Only the overlapping silhouette
  // is shown when Miriel walks around the back of a building.
  const layers = [
    { outline:[634,248,689,136,883,183,884,166,903,159,919,164,918,199,965,249,952,248,952,320,860,370,648,319,648,252],
      base:[[634,318],[861,372],[965,315]] },
    { outline:[120,560,247,423,652,507,685,549,676,550,676,624,559,702,130,653,130,565],
      base:[[120,651],[559,702],[685,622]] },
    { outline:[1046,599,1141,483,1464,567,1521,604,1509,606,1509,685,1399,749,1067,682,1067,605],
      base:[[1046,685],[1400,747],[1521,678]] },
    { outline:[397,759,446,729,445,719,485,695,517,708,518,744,479,758,453,746,410,768],
      base:[[397,768],[481,757],[518,743]] },
  ];
  for (const layer of layers) {
    const path = new Path2D();
    const p = layer.outline;
    path.moveTo(p[0]*scale,p[1]*scale);
    for (let i=2; i<p.length; i+=2) path.lineTo(p[i]*scale,p[i+1]*scale);
    path.closePath();
    layer.path = path;
  }
  return {
    width,height,scale,rows,layers,
    spawn:point(498,828,"up"),
    exit:{ ...point(451,906), id:"south",labelKey:"villageExit",arrow:[0,0,2],
      x1:399*scale,x2:511*scale,y1:860*scale,y2:931*scale },
    doors:{ barn:point(194,688), centerHouse:point(731,388), church:point(1194,772) },
    returns:{ barn:point(194,720), centerHouse:point(728,419), church:point(1192,797) },
  };
}
