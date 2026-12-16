(()=>{
const $=s=>document.querySelector(s),front=$('.front'),im=$('.sky img'),c=document.createElement('canvas'),g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)');
c.width=1774;c.height=887;c.className='air';c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';im.parentElement.after(c);g.scale(1774/1100,1774/1100);
let raf=0,last=0,t=0;
const flock=[[330,175,.76,0],[391,146,1,1.7],[418,217,.83,3.4]];
// The artwork measures 1774 by 887. Pin the hoist, preserve the finial,
// and use a moving fold with progressively more freedom toward the fly.
const cloth=document.createElement('canvas'), ink=cloth.getContext('2d',{willReadFrequently:true});
const cx=1323,cy=5,cw=91,ch=84,scale=1100/1774;
cloth.width=cw;cloth.height=ch;
let original,output,artwork;
function drawFlag(seconds) {
 if(artwork!==source.src) {
  if(!source.complete||!source.naturalWidth)return;
  ink.drawImage(source,-cx,-cy,1774,887);
  original=ink.getImageData(0,0,cw,ch).data;
  output=ink.createImageData(cw,ch);
  artwork=source.src;
 }
 const pixels=output.data, gust=.79+.17*Math.sin(seconds*1.33)+.08*Math.sin(seconds*2.45);
 const time=3.05*seconds+.23*Math.sin(seconds*1.28);
 for(let x=0;x<cw;x++){
  const u=Math.min(1,x/78), strength=u*(.56+.44*u)*gust;
  const phase=7.1*u-time;
  const lift=strength*(3.8*Math.sin(phase)+1.15*Math.sin(phase*1.69-time*.26)+1.4*Math.sin(3*u-1.55*seconds));
  const curl=strength*(1.7*Math.cos(phase)+.8*Math.cos(phase*2.04));
  const pull=strength*(1.35*Math.sin(phase+.6)-.84);
  for(let y=0;y<ch;y++){
   const dst=(y*cw+x)*4;
   const v=Math.min(1,Math.max(0,(y-10-.29*x)/39));
   const edge=Math.min(1,y/5,(ch-1-y)/5,(cw-1-x)/6);
   const dx=x-edge*(pull+(v-.46)*curl);
   const dy=y-edge*(lift+(v-.5)*curl);
   const ix=Math.floor(dx),iy=Math.floor(dy);
   if(ix<0||iy<0||ix>=cw-1||iy>=ch-1){
    pixels[dst]=original[dst]; pixels[dst+1]=original[dst+1]; pixels[dst+2]=original[dst+2];
   }else{
    const i=(iy*cw+ix)*4,j=i+cw*4,fx=dx-ix,fy=dy-iy;
    for(let k=0;k<3;k++){
     const a=original[i+k]+fx*(original[i+4+k]-original[i+k]);
     const b=original[j+k]+fx*(original[j+4+k]-original[j+k]);
     const tone=a+fy*(b-a);
     pixels[dst+k]=tone+curl*.00054*tone*(255-tone)
    }
   }
   pixels[dst+3]=255
  }
 }
 ink.putImageData(output,0,0);
 g.drawImage(cloth,cx*scale,cy*scale,cw*scale,ch*scale);
}

function frame(now){
 raf=requestAnimationFrame(frame);if(now-last<32)return;
 t+=Math.min(60,now-last)/1000;last=now;
 g.clearRect(0,0,1100,550);
 const s=source.naturalWidth/1100;if(!s)return;
 for(const [x,y,k,p] of flock){
  g.drawImage(source,(x+20)*s,(y-13)*s,36*s,26*s,x-18,y-13,36,26);
  const a=t*.34+p*.2,dx=136*Math.sin(a),dy=43*(Math.cos(a)-1)+6*Math.sin(t*1.6+p);
  g.save();g.translate(x+dx,y+dy);g.rotate(.23*Math.cos(a+p));g.scale(k*(.89+.11*Math.cos(a)),k);
  let w=6*Math.sin(t*6.2+p)*Math.pow(.5+.5*Math.cos(t*1.45+p),2)-3;
  g.fillStyle='#211f1c';g.beginPath();g.moveTo(-14,w);g.quadraticCurveTo(-5,w-3,0,0);g.quadraticCurveTo(6,w-3,14,w);g.quadraticCurveTo(5,w,0,3);g.quadraticCurveTo(-5,w,-14,w);g.fill();g.restore();
 }
 g.save();g.beginPath();g.moveTo(0,501);g.lineTo(640,501);g.lineTo(640,512);g.lineTo(762,512);g.lineTo(720,524);g.lineTo(560,534);g.lineTo(490,550);g.lineTo(0,550);g.clip();
 for(let y=501;y<550;y++){
  let d=(y-500)/50,shift=(3+7*d)*Math.sin(y*.68-t*2.2)+4*Math.sin(y*.21+t*1.8);
  g.drawImage(source,20*s,(y+Math.sin(y*.4+t*2)*.8)*s,760*s,s,20+shift,y,760,1.15);
 }
 for(let i=0;i<46;i++){
  const v=i*19.76+t*1.7;g.fillStyle='rgba(255,247,222,'+(.28+.27*Math.sin(v))+')';g.fillRect(65+i*97%554+8*Math.sin(v),504+i*13%29,4+10*(1+Math.cos(v)),1.45)
 }
 g.restore()
 // Preserve the original engraved flag. Only sample and animate its fabric.
 drawFlag(t);
 // Timber pilings, rock shelf and small foam lines at the near bank.
 g.save();g.translate(735,528);
 for(let i=0;i<6;i++){
  const x=i*12,y=-i*2;g.fillStyle='#25221f';g.fillRect(x,y-8,4,9);g.fillStyle='#eee7d8';g.fillRect(x+1,y-8,2,5);
  g.fillRect(x-6+2*Math.cos(t+i),y+1,10,1)
 }
 g.restore();
 // Passenger ferry crossing the channel ahead of the far pier.
 const phase=((t+12)%47)/47;
 const bx=803-1000*phase;
 if(bx<690&&bx>-60){
 g.save();g.globalAlpha=Math.min(1,(690-bx)/85);g.translate(bx,520+Math.sin(t*1.9)*.8);g.rotate(.012*Math.sin(t*1.5));g.scale(.88,.88);
 const ink='#222628',paper='#faf8ed';
 function shape(d,fill,stroke=ink,w=1.4){const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
 for(let i=0;i<9;i++){
  g.fillStyle=i%2?'#fffcee':'#282728';g.fillRect(-33+i*7+4*Math.sin(i+t*2.5),3+i*1.25,27+12*Math.cos(t+i),1.3)
 }
 for(let j=0;j<5;j++){
  g.fillStyle=paper;g.fillRect(35+5*Math.sin(t*2+j)+j*5,1+j*1.5,44-j*5,1.5)
 }
 shape('M-50 -10L-27 -9H48L43 -1Q10 3 -40 0Z',ink);
 shape('M-39 -10L-33 -20H31L42 -10Z',paper);
 shape('M-26 -20L-23 -29H-4L2 -20Z',paper);
 shape('M-26 -29H-3M-16 -29V-36M-21 -33H-12M-35 -20H34',null,ink,2);
 shape('M6 -21V-26H14L17 -21Z',ink);
 g.fillStyle=ink;for(let i=0;i<10;i++)g.fillRect(-30+i*6.6,-18,5,5);
 for(let i=0;i<3;i++)g.fillRect(-22+i*5.6,-27,4.4,4.6);
 shape('M-44 -7H45',null,'#f6eee1',1.6);
 shape('M-32 -11H34',null,'#be4c28',1.8);
 shape('M-53 -2Q-47 -4 -42 -1T-29 0',null,paper,2);
 g.restore()
 }

}
function sync(){
 cancelAnimationFrame(raf);c.hidden=calm.matches;
 if(!calm.matches&&front.classList.contains('onscreen')&&!document.hidden&&im.naturalWidth)raf=requestAnimationFrame(frame)
}
const source=new Image(); function refresh(){source.src=im.currentSrc||im.src}refresh();im.addEventListener('load',refresh);new MutationObserver(sync).observe(front,{attributes:true,attributeFilter:['class']});im.addEventListener('load',sync);calm.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);sync();

})();
