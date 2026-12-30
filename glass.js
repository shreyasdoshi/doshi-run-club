(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const scene = document.createElement("dialog");
  scene.id = "glass";
  scene.setAttribute("aria-label", "Two Xs and a smile appear on a misted Manhattan window. The smile becomes the words Doshi Run Club.");
  scene.innerHTML = `
    <img alt="Manhattan at sunset from Rockefeller Center">
    <canvas aria-hidden="true"></canvas>
    <button autofocus>Skip intro →</button>
    <small><a href="https://commons.wikimedia.org/wiki/File:View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu.jpg" target="_blank" rel="noreferrer">NYC photo by Dllu</a>
    · Adapted under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY SA 4.0</a></small>`;
  document.body.append(scene);
  const photo = scene.querySelector("img");
  const pane = scene.querySelector("canvas");
  const ctx = pane.getContext("2d");
  if (!ctx) return;
  const replay = document.createElement("button");
  replay.setAttribute("aria-label","Replay window intro");
  replay.title = "Replay intro";
  const mark = document.querySelector(".identity img");
  mark.replaceWith(replay);
  replay.append(mark);

  // Cubic curves in a 400 unit square, with a short lift between finger strokes.
  const strokes = [
    [650,1060, 86,91, 117,115, 145,154, 163,176],
    [1190,1570, 159,86, 144,115, 108,151, 84,176],
    [1770,2160, 238,81, 263,111, 290,135, 316,163],
    [2280,2670, 309,76, 292,112, 260,145, 239,168],
    [2960,4040, 44,238, 117,380, 302,363, 357,221]
  ];
  const clamp = t => Math.max(0,Math.min(1,t));
  let width, height, size, frame, start, timeout, reveal;
  const progress = [];
  const drops = [];
  const lettering = document.createElement("canvas");
  let left, top, revealed;

  function bead(x,y,r) {
    const shine = ctx.createRadialGradient(x-r*.3,y-r*.38,0,x,y,r);
    shine.addColorStop(0,"#fffefaed");
    shine.addColorStop(.23,"#e3eff398");
    shine.addColorStop(.52,"#51687b55");
    shine.addColorStop(.8,"#122b5080");
    shine.addColorStop(1,"#fff9e6bc");
    ctx.fillStyle=shine;
    ctx.beginPath();
    ctx.ellipse(x,y,r,1.13*r,0,0,Math.PI*2);
    ctx.fill();
  }

  function frost() {
    width = scene.clientWidth;
    height = scene.clientHeight;
    const ratio = Math.min(devicePixelRatio,2,2100/Math.max(width,height));
    pane.width = Math.round(width*ratio);
    pane.height = Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    size = Math.min(width*.94,height*.83);
    progress.fill(0);
    drops.length=0;

    // A downsampled copy diffuses the same crop that is visible through the wiped glass.
    const scale = Math.max(width/photo.naturalWidth,height/photo.naturalHeight);
    const w = width/scale, h = height/scale;
    const blur = document.createElement("canvas");
    blur.width = Math.max(12,Math.round(width/14));
    blur.height = Math.max(12,Math.round(height/14));
    const soft = blur.getContext("2d");
    soft.imageSmoothingQuality="high";
    soft.drawImage(photo,(photo.naturalWidth-w)*.5,(photo.naturalHeight-h)*.08,w,h,0,0,blur.width,blur.height);
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(blur,0,0,width,height);
    const haze=ctx.createRadialGradient(width*.5,height*.535,size*.21,width*.5,height*.535,size*.72);
    haze.addColorStop(0,"#e9f0efcd");
    haze.addColorStop(.48,"#deeaefad");
    haze.addColorStop(1,"#c9dbe559");
    ctx.fillStyle=haze;
    ctx.fillRect(0,0,width,height);

    const grain=document.createElement("canvas");
    grain.width=grain.height=256;
    const g=grain.getContext("2d");
    const pixels=g.createImageData(256,256);
    for(let i=0;i<pixels.data.length;i+=4){
      const light=Math.random()>.49?255:0;
      pixels.data.set([light,light,light,Math.random()*30],i);
    }
    g.putImageData(pixels,0,0);
    ctx.fillStyle=ctx.createPattern(grain,"repeat");
    ctx.fillRect(0,0,width,height);
    for(let i=0;i<width*height/185;i++){
      const x=Math.random()*width, y=Math.random()*height;
      const r=.35+Math.pow(Math.random(),6)*2.6;
      if (r>1.5 && Math.random()<.13){
        ctx.fillStyle="#3d526618";
        ctx.fillRect(x-r*.7,y-Math.random()*42,r*1.4,42);
      }
      bead(x,y,r);
    }
    const edge=ctx.createRadialGradient(width/2,height*.535,size*.32,width/2,height*.535,size*.74);
    edge.addColorStop(0,"#0000");
    edge.addColorStop(.42,"#0003");
    edge.addColorStop(1,"#000b");
    ctx.globalCompositeOperation="destination-out";
    ctx.fillStyle=edge;
    ctx.fillRect(0,0,width,height);
    ctx.globalCompositeOperation="source-over";
    ctx.translate(width/2-size/2,height*.535-size/2);
    ctx.scale(size/400,size/400);

    // Use the lower half of the actual club mark as a stencil in undisturbed mist.
    const transform=ctx.getTransform();
    left=Math.round(transform.e);
    top=Math.round(transform.f+200*transform.d);
    lettering.width = Math.round(400*transform.a);
    lettering.height = Math.round(180*transform.d);
    const letters = lettering.getContext("2d");
    letters.drawImage(pane,-left,-top);
    letters.scale(transform.a,transform.d);
    letters.translate(200,136);
    letters.rotate(-.055);
    letters.scale(1.25,1.43);
    letters.globalCompositeOperation="destination-out";
    letters.drawImage(mark,-150,-198,300,222);
    revealed=0;
  }

  function wipe(stroke,t) {
    const [, ,x0,y0,x1,y1,x2,y2,x3,y3]=stroke;
    const u=1-t;
    const at=(a,b,c,d)=>u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;
    const x=at(x0,x1,x2,x3),y=at(y0,y1,y2,y3);
    const radius=12.8+1.8*Math.sin(t*Math.PI)+.6*Math.sin(19*t+x0)+Math.random()*.55;
    ctx.globalCompositeOperation="destination-out";
    ctx.fillStyle="#000";
    ctx.beginPath();
    ctx.arc(x,y,radius,0,2*Math.PI);
    ctx.fill();
    ctx.globalCompositeOperation="source-over";
    const side=Math.random()<.5?-1:1;
    const angle=Math.atan2(at(y1-y0,y2-y1,y2-y1,y3-y2),at(x1-x0,x2-x1,x2-x1,x3-x2));
    bead(x-side*Math.sin(angle)*radius,y+side*Math.cos(angle)*radius,.45+Math.random()*1.25);
  }

  function draw(now) {
    const ms=now-start;
    if(ms>=6220){
      finish();
      reveal=document.querySelector(".layout").animate([{opacity:0},{opacity:1}],{duration:440,easing:"ease-out"});
      return;
    }
    if(width!==scene.clientWidth || height!==scene.clientHeight)frost();
    pane.style.opacity=clamp(ms/530);
    scene.style.opacity=clamp((6120-ms)/600);
    strokes.forEach((stroke,i)=>{
      const t=clamp((ms-stroke[0])/(stroke[1]-stroke[0]));
      const end=t*t*(3-2*t);
      const step=i===4?1/395:1/118;
      for(let p=progress[i]||0;p<end;p+=step)wipe(stroke,p);
      progress[i]=end;
    });
    if(ms>4040 && !drops.length){
      drops.push([149,179,15],[303,167,21],[215,348,29]);
    }
    for(const drop of drops){
      const [x,y,length]=drop;
      const last=drop[3]||0;
      const dy=length*clamp((ms-4040)/920)**2;
      ctx.clearRect(x-1.3,y+last-2,2.6,dy-last+2);
      bead(x,y+dy,2.1);
      drop[3]=dy;
    }
    const t=clamp((ms-4190)/720);
    const edge=Math.round(lettering.width*t*t*(3-2*t));
    if(edge>revealed){
      // Copy at native pixel boundaries so the glass grain stays seamless.
      ctx.save();
      ctx.resetTransform();
      ctx.clearRect(left,top,edge,lettering.height);
      ctx.drawImage(lettering,0,0,edge,lettering.height,left,top,edge,lettering.height);
      ctx.restore();
      revealed=edge;
    }
    frame=requestAnimationFrame(draw);
  }

  function finish() {
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    scene.close();
    pane.width=pane.height=0;
    lettering.width=lettering.height=0;
  }
  function play(){
    if(motion.matches || scene.open)return;
    reveal?.cancel();
    scene.style.opacity=1;
    pane.style.opacity=0;
    scene.showModal();
    timeout=setTimeout(finish,8000);
    Promise.all([photo.decode(),mark.decode()]).then(()=>{
      if(!scene.open)return;
      frost();
      start=performance.now();
      frame=requestAnimationFrame(draw);
    },error=>{
      console.error("Unable to display the window intro",error);
      finish();
    });
  }
  photo.src="nyc-sunset.jpg";
  scene.oncancel=finish;
  scene.querySelector("button").onclick=finish;
  replay.onclick=play;
  motion.onchange=()=>{
    replay.disabled=motion.matches;
    if(motion.matches)finish();
  };
  play();
})();
