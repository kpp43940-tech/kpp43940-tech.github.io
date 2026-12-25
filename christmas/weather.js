// 小镇的天气和烟花共用一张画布，粒子速度按时间步进。
(() => {
 const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 const flakes=[],sparks=[];
 let w,h,wind=0,last=0,mouse=null,frame;
 function resize(){
   w=innerWidth; h=innerHeight;
   const d=Math.min(devicePixelRatio||1,2);
   canvas.width=w*d; canvas.height=h*d; ctx.scale(d,d);
   flakes.length=0;
   for(let i=0;i<Math.min(150,w*h/5400);i++)
     flakes.push({x:Math.random()*w,y:Math.random()*h,r:.55+Math.random()**2*2.25,t:Math.random()*6.28});
 }
 addEventListener('resize',resize);resize();
 addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY,at:performance.now()}},{passive:true});
 window.snowWind=()=>{wind=490};
 window.fire=(x=w*.5,y=h*.4,size=60)=>{
   if(still.matches)return;
   const color=['#ffaf65','#ffe5a5','#b3f6eb','#ffa8a0'][Math.floor(Math.random()*4)];
   for(let i=0;i<size;i++){
     const a=i*2.4,v=(.22+.77*Math.random())*Math.min(w*.42,285);
     sparks.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a)-70,t:1+Math.random()*.45,color:i%4?color:'#ffffeb'});
   }
 };
 function paint(now){
   const dt=Math.min(.05,(now-last)/1000);last=now;
   ctx.clearRect(0,0,w,h);wind*=Math.exp(-dt*2.8);
   for(const f of flakes){
     f.t+=dt; f.y+=(13+f.r*13)*dt;f.x+=(7+Math.sin(f.t)*11+wind*f.r)*dt;
     if(mouse && now-mouse.at<230){
       const dx=f.x-mouse.x,dy=f.y-mouse.y;
       if(dx*dx+dy*dy<5600){f.x+=dx*dt*4;f.y+=dy*dt*4}
     }
     if(f.y>h){f.y=-3;f.x=Math.random()*w}
     f.x=(f.x+w)%w;
     ctx.fillStyle='#fffaff';ctx.globalAlpha=.41+.25*Math.sin(f.t);
     ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill();
   }
   ctx.globalCompositeOperation='lighter';
   for(let i=sparks.length-1;i>=0;i--){
     const p=sparks[i];p.t-=dt;
     if(p.t<=0){sparks.splice(i,1);continue}
     p.vy+=dt*112;p.vx*=1-dt*.58;
     ctx.globalAlpha=Math.min(1,p.t*1.6);ctx.beginPath();ctx.moveTo(p.x,p.y);
     p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.lineTo(p.x,p.y);ctx.strokeStyle=p.color;ctx.lineWidth=2.8;ctx.lineCap='round';ctx.stroke();
   }
   ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
   frame=requestAnimationFrame(paint);
 }
 function start(){cancelAnimationFrame(frame);ctx.clearRect(0,0,w,h);if(!still.matches)frame=requestAnimationFrame(paint)}
 still.addEventListener?.('change',start);start();
})();
