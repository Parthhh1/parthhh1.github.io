// An illustrated mountain valley, drawn at the viewport's resolution.
// Stationary scenery is rasterised once per resize. Only the sky and water move.
(()=>{
const view=document.querySelector('#vista'),root=document.documentElement;
const [sky,land,nightland,light]=[...view.querySelectorAll('canvas')].map(c=>c.getContext('2d'));
if(!sky||!land||!nightland||!light)return;
const still=matchMedia('(prefers-reduced-motion:reduce)');
let w,h,unit,mobile,coast,t=0,prev=0,frame,visible=false,night=+root.classList.contains('dark'),seed=31;
const random=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const stars=Array.from({length:205},()=>[random(),random(),random(),random()*6.28]);
const clamp=n=>Math.max(0,Math.min(1,n)),tau=2*Math.PI;
function dot(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
function glow(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function shape(c,points,col){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()
}
function pine(c,x,y,H,col){
 c.fillStyle=col;c.fillRect(x-H*.011,y-H*.85,H*.022,H*.88);
 const leaves=[[x,y-H]];
 for(let side of [1,-1]){
 const half=[];
 for(let i=0;i<15;i++){
  const d=i/16,rad=(.028+.14*d)*(.55+random()*.55)*H;
  half.push([x+side*rad,y-H*(.86-.79*d)],[x+side*rad*.44,y-H*(.895-.8*d)])
 }
 leaves.push(...(side>0?half:half.reverse()))
 }
 shape(c,leaves,col)
}
function mountains(c,dark){
 seed=431;
 c.clearRect(0,0,w,h);
 const layers=dark?['#686387','#4c5277','#393e62','#242f51','#182540','#10192d']:['#efc39f','#ddab91','#ca9078','#a67164','#735963','#453d4a'];
 const peaks=[
 [[0,.56],[.13,.75],[.26,.72],[.37,.76],[.44,.64],[.49,.71],[.562,.545],[.594,.6],[.674,.49],[.79,.69],[.93,.52],[1,.45]],
 [[0,.64],[.18,.81],[.29,.71],[.43,.805],[.52,.68],[.58,.71],[.66,.615],[.74,.68],[.85,.49],[1,.65]],
 [[0,.7],[.11,.81],[.2,.85],[.34,.77],[.42,.8],[.55,.86],[.68,.69],[.78,.76],[.86,.73],[1,.565]],
 [[0,.73],[.16,.854],[.32,.79],[.46,.854],[.55,.89],[.71,.85],[.83,.71],[1,.65]],
 [[0,.79],[.09,.83],[.24,.9],[.36,.864],[.49,.91],[.65,.89],[.78,.81],[1,.735]],
 [[0,.86],[.08,.875],[.17,.915],[.31,.929],[.43,.965],[.57,1.04],[.76,.96],[.91,.92],[1,.855]]
 ];
 function ridge(a,b,wiggle,output){
   if(b[0]-a[0]<2.2){output.push(b);return}
   const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+(random()-.5)*wiggle];
   ridge(a,m,wiggle*.61,output);ridge(m,b,wiggle*.61,output)
 }
 function layer(index){
   const controls=peaks[index].map(([x,y])=>[x*w,(mobile ? .17+.81*y:y)*h]);
   const points=[controls[0]];
   for(let j=1;j<controls.length;j++)ridge(controls[j-1],controls[j],Math.min(43,(controls[j][0]-controls[j-1][0])*.32)*(1-index*.115),points);
   const bottom=index===5?h:coast;
   const color=layers[index],g=c.createLinearGradient(0,Math.min(...points.map(p=>p[1])),0,bottom);
   g.addColorStop(0,color);g.addColorStop(1,index>3?color:(dark?'#736788':'#f6cca8'));
   shape(c,[...points,[w,bottom],[0,bottom]],g);
   if(index<2){
     c.save();c.clip();
     for(let j=1;j<points.length;j+=2){
      const [x,y]=points[j];const length=(.023+random()*.085)*h;
      c.globalAlpha=.05+random()*.16;
      shape(c,[[x,y-2],[x+random()*25,y+7],[x+length*.82,y+length],[x+length*.35,y+length*.52]],dark?'#dfdef9':'#fff9df')
     }c.restore()
   }
   if(index>=3)for(const [x,y] of points){
     if(y>=bottom||random()>.69)continue;
     const distance=Math.abs(x/w-.53)*2;
     const size=(index===3?6:index===4?13:29)*unit*(.22+random())*distance;
     pine(c,x,y+2,size+3,color)
   }
 }
 for(let i=0;i<5;i++)layer(i);
 const water=c.createLinearGradient(0,coast,0,h);
 water.addColorStop(0,dark?'#464765':'#d7a286');water.addColorStop(.16,dark?'#696587':'#ffd8a9');water.addColorStop(1,dark?'#1e2e49':'#bd8e7b');
 c.fillStyle=water;c.fillRect(0,coast,w,h-coast);
 for(let i=0;i<420;i++){c.fillStyle=random()>.5?'#ffefd92b':'#19173116';c.fillRect(random()*w,coast+random()*(h-coast),random()*36*unit,random()*1.4)}
 layer(5);
 for(let i=0;i<60;i++){
   const x=random()*.17;
   const H=unit*(10+random()*95)*(1-x*4.8);
   pine(c,(i%2?x:1-x)*w,(.88+x*.44)*h,H,layers[5])
 }
 for(const [x,H] of [[.008,147],[.034,87],[.052,109],[.083,59],[.972,132],[.952,79],[.99,165]])pine(c,x*w,(.92)*h,H*unit,layers[5])
}
function fit(){
 w=view.clientWidth;h=view.clientHeight;if(!w||!h)return;
 mobile=h>w;unit=Math.max(.62,Math.min(1.5,w/1250,h/800));coast=h*(mobile ? .927:.91);
 const ratio=Math.min(1.65,devicePixelRatio||1);
 for(const c of [sky,land,nightland,light]){
 c.canvas.width=Math.round(w*ratio);c.canvas.height=Math.round(h*ratio);c.setTransform(ratio,0,0,ratio,0,0)
 }
 mountains(land,false);mountains(nightland,true);draw()
}
function glint(c,x,y,r){
 c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y,x,y-r*1.4);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r*1.4);c.quadraticCurveTo(x,y,x-r,y);c.fillStyle='#fff7db';c.fill()
}
function draw(){
 const c=sky;c.clearRect(0,0,w,h);light.clearRect(0,0,w,h);
 const x=w*(mobile ? .161:.548),y=h*(mobile ? .58:.368),r=mobile?Math.min(w*.08,h*.052):Math.min(w*.048,h*.072);
 const d=night*night*(3-2*night),day=1-d;
 if(day>.001){
  c.globalAlpha=day;
  const sy=y+d*h*.46+Math.sin(t*.23)*unit*4;
  glow(c,x,sy,r*3,'#ffb050a0');glow(c,x,sy,r*1.4,'#fffcc8');
  const sun=c.createLinearGradient(0,sy-r,0,sy+r);
  sun.addColorStop(0,'#fffcef');sun.addColorStop(1,'#ffdf9b');dot(c,x,sy,r,sun);
  for(let i=0;i<3;i++){
    c.strokeStyle='#fffcda8a';c.lineWidth=1;c.beginPath();c.arc(x,sy,r*(1.13+i*.14+.02*Math.sin(i+t*.55)),0,tau);c.stroke()
  }
  for(let i=0;i<9;i++){
   const [a,b,size]=stars[23+i];
   c.save();c.translate(((a+.45+t*.002*(1+size))%1.4-.2)*w,(.14+b*.5)*h);c.scale(unit*(.5+size),unit*(.4+size));
   c.beginPath();c.moveTo(-145,0);c.bezierCurveTo(-90,-3,-65,-2,-43,-10);c.bezierCurveTo(-21,-28,-6,-8,9,-9);c.bezierCurveTo(51,-10,50,-1,147,0);c.bezierCurveTo(54,4,-6,6,-145,0);
   c.fillStyle='#fffdf476';c.fill();c.restore()
  }
  for(let i=0;i<5;i++){
   const a=mobile ? .72:.397;
   c.save();c.translate((a+i*.027+Math.sin(t*.115)*.052)*w,h*(mobile ? .53:.22)+unit*([8,-9,2,15,0][i]+Math.sin(t*.57+i)*8));
   const b=Math.sin(t*2.3+i*1.1)*4-3;
   c.scale(unit*(1-i*.085),unit*(1-i*.085));c.strokeStyle='#554938af';c.lineWidth=1.45;c.lineCap='round';
   c.beginPath();c.moveTo(-8,b);c.quadraticCurveTo(-2,b-1,0,2);c.quadraticCurveTo(2,b-1,8,b-1);c.stroke();c.restore()
  }
 }
 if(d>.001){
   const my=y-(1-d)*h*.55-Math.sin(t*.26)*unit*4;
   c.globalAlpha=d;glow(c,x,my,r*3.6,'#87bbef60');
   c.save();c.translate(x,my);c.rotate(-.45);
   c.shadowColor='#fff9da';c.shadowBlur=12;const radius=r*.84,theta=Math.acos(.32);
   c.beginPath();c.arc(0,0,radius,theta,tau-theta);c.arc(radius*.64,0,radius,Math.PI+theta,Math.PI-theta,true);c.fillStyle='#fff5cf';c.fill();c.restore();
   for(let i=0;i<(mobile?85:185);i++){
    const [a,b,s,p]=stars[i];if(Math.hypot(a*w-x,b*h*.76-my)<r*1.2)continue;
    c.globalAlpha=d*(.29+.68*(.5+.5*Math.sin(t*(.52+s)+p)));
    if(i%11===0)glint(c,a*w,b*h*.76,unit*(2+3*s));else dot(c,a*w,b*h*.76,.48+s*unit,'#fffaea');
   }
   const f=(t+1)%8.6/1.47;
   if(f<1){
     c.globalAlpha=d*Math.sin(Math.PI*f);
     const endX=w*(.73-.33*f),endY=h*(.07+.23*f);
     const tracer=c.createLinearGradient(endX,endY,endX+w*.105,endY-h*.074);
     tracer.addColorStop(0,'#ffffea');tracer.addColorStop(1,'#cddfff00');
     c.beginPath();c.moveTo(endX,endY);c.lineTo(endX+w*.105,endY-h*.074);c.lineWidth=1.5;c.strokeStyle=tracer;c.stroke();glint(c,endX,endY,3)
   }
 }
 c.globalAlpha=1;
 for(let i=0;i<60;i++){
  const [a,b,s,k]=stars[i],v=(b+t*(.01+s*.008))%1;
  const u=a*w+Math.sin(t*.5+k)*13;
  light.globalAlpha=Math.sin(v*Math.PI)*(.32+.27*Math.sin(k+1.8*t));
  dot(light,u,h*(1-v),s*1.7+.54,d?'#ffdd93':'#fffdf2')
 }
 if(!mobile)for(let i=0;i<38;i++){
   const [a,b,s,k]=stars[i];
   light.globalAlpha=(.5+.5*Math.sin(t*1.7+k))*.65;
   light.fillStyle=d?'#f8eddf':'#fff3c3';
   light.fillRect(w*(.534+(a-.5)*(.06+.105*b))+5*Math.sin(k+t),coast+(h-coast)*b,unit*(2+s*16),1.25)
 }
 light.globalAlpha=1
}
function cycle(now){
 frame=requestAnimationFrame(cycle);
 const delta=Math.min(65,now-prev);if(delta<32)return;
 prev=now;t+=delta*.001;
 const target=+root.classList.contains('dark');
 night+=Math.sign(target-night)*Math.min(Math.abs(target-night),delta/1450);
 draw()
}
function sync(){
 cancelAnimationFrame(frame);
 if(!visible||document.hidden||still.matches||document.querySelector('dialog[open]')){
   night=+root.classList.contains('dark');if(w&&h)draw();return
 }
 frame=requestAnimationFrame(cycle)
}
new ResizeObserver(fit).observe(view);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(view);
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
const state=new MutationObserver(sync);document.querySelectorAll('dialog').forEach(d=>state.observe(d,{attributes:true,attributeFilter:['open']}));
document.addEventListener('visibilitychange',sync);still.addEventListener('change',sync);
})();
