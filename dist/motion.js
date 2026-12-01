(() => {
  const preference=matchMedia('(prefers-reduced-motion: reduce)'); const soft=()=>preference.matches;
  if (!soft()) document.documentElement.classList.add('motion-on');
  for(const tile of document.querySelectorAll('.role-flip')){
    const ctl=tile.querySelector('.flip-switch'), front=tile.querySelector('.flip-face'), back=tile.querySelector('.flip-back'); let locked=false;
    const set=v=>{tile.classList.toggle('flipped',v);ctl.setAttribute('aria-pressed',String(v));front.setAttribute('aria-hidden',String(v));back.setAttribute('aria-hidden',String(!v))};
    ctl.addEventListener('click',()=>{locked=!locked;set(locked)});
    tile.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!locked)set(true)});
    tile.addEventListener('pointerleave',()=>{if(!locked)set(false)});
  }
  if(soft()||!matchMedia('(pointer:fine) and (hover:hover)').matches)return;
  const canvas=document.createElement('canvas'); canvas.className='cursor-wake';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);
  const ctx=canvas.getContext('2d'); if(!ctx)return;
  let ratio=1, width=0, height=0, frame=0, last=null;const points=[];
  function resize(){ratio=Math.min(devicePixelRatio||1,1.5);width=innerWidth;height=innerHeight;canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);points.length=0;last=null;}
  function tick(now){frame=0;ctx.clearRect(0,0,width,height);while(points[0]&&now-points[0].time>605)points.shift();
    for(const p of points){const t=Math.max(0,1-(now-p.time)/600),r=15+16*(1-t)+p.energy*8;const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba(54,138,246,'+(t*t*.18)+')');g.addColorStop(.45,'rgba(101,181,255,'+(t*t*.082)+')');g.addColorStop(1,'rgba(126,194,254,0)');ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,2*r,2*r);}
    if(points.length&&!soft())frame=requestAnimationFrame(tick);}
  function move(e){if(soft()||e.pointerType!=='mouse')return;if(e.target instanceof Element && e.target.closest('#experience')){if(frame||points.length){if(frame)cancelAnimationFrame(frame);frame=0;points.length=0;ctx.clearRect(0,0,width,height);}last=null;return;}const now=performance.now(),p={x:e.clientX,y:e.clientY,time:now,energy:0};
    if(last){const dx=p.x-last.x,dy=p.y-last.y,d=Math.hypot(dx,dy),n=Math.min(5,Math.max(1,Math.floor(d/15)));for(let j=1;j<=n;j++)points.push({x:last.x+dx*j/n,y:last.y+dy*j/n,time:now,energy:Math.min(1,d/85)});}else points.push(p);
    last=p;if(points.length>26)points.splice(0,points.length-26);if(!frame)frame=requestAnimationFrame(tick);}
  resize();addEventListener('resize',resize,{passive:true});addEventListener('pointermove',move,{passive:true});addEventListener('blur',()=>{last=null;points.length=0;ctx.clearRect(0,0,width,height)});
})();
