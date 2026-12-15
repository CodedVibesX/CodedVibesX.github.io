// Draw the local street extract, then anchor five keyboard accessible pins on top.
window.drawVisitMap = function (map, grid, sites, path) {
  const canvas=map.querySelector('canvas'), ctx=canvas.getContext('2d');
  if(!ctx)return;
  const W=map.clientWidth,H=map.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
  canvas.width=W*dpr;canvas.height=H*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const xs=path.map(p=>p[0]),ys=path.map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  const k=Math.min((W-90)/Math.max(270,right-left),(H-118)/Math.max(180,bottom-top),1.25);
  const dx=(W-(left+right)*k)/2,dy=(H-(top+bottom)*k)/2+9;
  const project=([x,y])=>[dx+k*x,dy+k*y];
  const drawLine=(p,points)=>points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));
  ctx.fillStyle='#b9d9e0';ctx.fillRect(0,0,W,H);
  function shapes(polygons,color){
    const shape=new Path2D();
    for(const polygon of polygons){
      for(let i=0;i<polygon.length;i+=2){
        const x=dx+k*polygon[i],y=dy+k*polygon[i+1];
        if(i)shape.lineTo(x,y);else shape.moveTo(x,y);
      }
      shape.closePath();
    }
    ctx.fillStyle=color;ctx.fill(shape,'evenodd');
  }
  shapes(grid.land,'#e6e3da');shapes(grid.parks,'#bfd7bc');
  const roads=[new Path2D(),new Path2D(),new Path2D()], labels=[];
  for (const [kind,label,...ids] of grid.lines) {
    const xy=ids.map(i=>project(grid.points[i]));
    if(xy.every(([x])=>x< -12)||xy.every(([x])=>x>W+12)||xy.every(([,y])=>y< -12)||xy.every(([,y])=>y>H+12))continue;
    drawLine(roads[kind],xy);
    const [a,b]=xy[0],[u,v]=xy.at(-1);
    const length=Math.hypot(u-a,v-b);
    if(length>32 && kind)labels.push({x:(a+u)/2,y:(b+v)/2,label,length,angle:Math.atan2(v-b,u-a),weight:kind*40+length});
  }
  ctx.lineJoin=ctx.lineCap='round';
  const stroke=(p,w,color)=>{ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(p)};
  const size=Math.min(11,Math.max(2.8,k*14));
  stroke(roads[0],size*1.8,'#d1cdc1');
  stroke(roads[1],size+1.3,'#d6d2c8');stroke(roads[2],size*1.6+1.3,'#d6d2c8');
  stroke(roads[1],size,'#fffefb');stroke(roads[2],size*1.6,'#fffdf9');
  const points=path.map(project), line=new Path2D();
  drawLine(line,points);
  stroke(line,9,'#fffaf0');stroke(line,5,'#c4351b');
  const markers=[],controls=map.querySelectorAll('[data-pin]');
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
  sites.map(project).forEach(([x,y],i)=>{
    let best,score=Infinity;
    for(let ring=0;ring<=7;ring++){
      for(let j=0;j<(ring?18:1);j++){
        const a=j*Math.PI/9;
        const u=clamp(x+Math.cos(a)*ring*14,23,W-23),v=clamp(y+Math.sin(a)*ring*14,24,H-24);
        let penalty=Math.hypot(x-u,y-v);
        for(const [px,py] of markers)penalty+=Math.max(0,47-Math.hypot(px-u,py-v))*25;
        if(v<70&&(u<192||u>W-65))penalty+=300;
        if(v>H-52 && u<112)penalty+=200;
        if(ring && points.some(([a,b])=>Math.hypot(a-u,b-v)<16))penalty+=6;
        if(penalty<score){score=penalty;best=[u,v]}
      }
      if(score<=ring*14+2)break;
    }
    const [u,v]=best;
    controls[i].style.left=u+'px';controls[i].style.top=v+'px';markers.push(best);
    if(Math.hypot(u-x,v-y)>10){
      const lead=new Path2D();lead.moveTo(x,y);lead.lineTo(u,v);stroke(lead,4,'white');stroke(lead,1.6,'#332619');
      ctx.beginPath();ctx.arc(x,y,3.5,0,Math.PI*2);ctx.fillStyle='#332619';ctx.fill();
    }
  });
  // Put the street names in free space between pins. Hide labels that would collide.
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='550 '+(W<480?'11':'12')+'px Geist, sans-serif';
  const used=new Set(), taken=[];
  for(const {x,y,label,angle,length} of labels.sort((a,b)=>b.weight-a.weight)){
    if(used.has(label)||used.size>=(W<450?5:10))continue;
    const name=grid.streets[label].replace(/\b(\d+) (St|Ave)$/,(m,n,s)=>n+(['th','st','nd','rd'][n%100>10&&n%100<14?0:n%10]||'th')+' '+s);
    const half=ctx.measureText(name).width/2;
    if(half*1.35>length||x<half+12||x>W-half-12||y<48||y>H-32)continue;
    if(markers.some(([u,v])=>Math.hypot(x-u,y-v)<half+20)||taken.some(([u,v,w])=>Math.hypot(x-u,y-v)<w+half+27))continue;
    if(points.some(([u,v])=>Math.hypot(x-u,y-v)<half+10))continue;
    used.add(label);taken.push([x,y,half]);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.abs(angle)>Math.PI/2?angle+Math.PI:angle);
    ctx.lineWidth=3.5;ctx.strokeStyle='#fffefb';ctx.strokeText(name,0,0);ctx.fillStyle='#55534d';ctx.fillText(name,0,0);ctx.restore();
  }
  const feet=[50,100,200,500,1000,2000].find(n=>n*k*.3048>33)||2000;
  const length=feet*k*.3048;
  ctx.fillStyle='rgba(255,254,251,.95)';ctx.fillRect(11,H-38,length+19,28);
  ctx.textAlign='center';ctx.font='600 11px Geist, sans-serif';ctx.fillStyle='#25231e';ctx.fillText(feet+' ft',20+length/2,H-28);
  ctx.beginPath();ctx.moveTo(20,H-20);ctx.lineTo(20,H-16);ctx.lineTo(20+length,H-16);ctx.lineTo(20+length,H-20);
  ctx.strokeStyle='#25231e';ctx.lineWidth=1.5;ctx.stroke();
};
