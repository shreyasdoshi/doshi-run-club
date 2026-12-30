(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !window.HTMLDialogElement) return;

  const scene = document.createElement("dialog");
  scene.id = "mural";
  scene.setAttribute("aria-label", "A kid paints the Doshi Run Club smile on a New York brick wall");
  scene.innerHTML = `
  <svg viewBox="370 0 460 720" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sunrise" x2="0" y2="1">
        <stop stop-color="#fff7e6"/><stop offset="1" stop-color="#ffc5a1"/>
      </linearGradient>
      <pattern id="windows" width="12" height="16" patternUnits="userSpaceOnUse">
        <path d="M2 2h4v8H2z" fill="#ffdfb9" opacity=".52"/>
      </pattern>
      <pattern id="masonry" width="360" height="124" patternUnits="userSpaceOnUse">
        <rect width="360" height="124" fill="#4b5970"/>
        <path fill="#273953" d="M1 1h87v28H1zm90 0h87v28H91zm90 0h87v28h-87zm90 0h87v28h-87zM0 32h43v28H0zm46 0h87v28H46zm90 0h87v28h-87zm90 0h87v28h-87zm90 0h44v28h-44zM1 63h87v28H1zm90 0h87v28H91zm90 0h87v28h-87zm90 0h87v28h-87zM0 94h43v28H0zm46 0h87v28H46zm90 0h87v28h-87zm90 0h87v28h-87zm90 0h44v28h-44z"/>
        <path fill="#192e4c" opacity=".65" d="M91 1h87v28H91zm135 31h87v28h-87zM1 63h87v28H1zm180 0h87v28h-87zM46 94h87v28H46z"/>
        <path d="M46 33h85M183 3h70M306 64h48M139 95h80" stroke="#ffb498" opacity=".14" stroke-width="3"/>
      </pattern>
      <g id="tank">
        <path d="M-14 0l4-43h20l4 43m-26-24L12-3M12-24-12-3" stroke="#192e4c" stroke-width="3" fill="none"/>
        <path d="M-19-26v-36h38v36Z" fill="#825665"/>
        <path d="M-19-27v-35h12v35Z" fill="#c67761"/>
        <path d="M-19-53h38m-38 18h38" stroke="#192e4c" stroke-width="2"/>
        <path d="M-24-61 0-75l24 14Z" fill="#192e4c"/>
      </g>
      <g id="building">
        <path d="M0 0v-92h12v-11h27v11h24V0Z" fill="currentColor"/>
        <path d="M5-85h51V0H5Z" fill="url(#windows)"/>
      </g>
      <g id="railing" fill="none" stroke="#142642" stroke-width="4">
        <path d="M0 0h210v-44H0M0 6h218M10-44V0m18-44V0m18-44V0m18-44V0m18-44V0m18-44V0m18-44V0m18-44V0m18-44V0m18-44V0m18-44V0"/>
      </g>
      <g id="shoe" stroke="#101e34" stroke-width="3.5" stroke-linejoin="round">
        <path fill="#fff4d8" d="M-14-31h23v19h-23z"/>
        <path fill="#ff735d" d="M-17-17q9 6 24-2l13 8q14 1 13 10h-51Z"/>
        <path fill="#fff4d8" d="M-19-5q28 3 52-1l1 7q-23 5-53 1Z"/>
        <path d="M9-15 4-9m12-3-5 4" stroke="#fff4d8" stroke-width="2.6"/>
      </g>
      <pattern id="speckle" width="89" height="67" patternUnits="userSpaceOnUse">
        <path d="M7 15h2m40 10h1m30 9h3m-65 3h3m18 20h1m31-1h2M41 2h3" stroke="#fff1cb" stroke-width="1.7" opacity=".2"/>
        <path d="M20 15h5m30 6h3m-10 23h1m11-37h2M8 53h2m64-6h3" stroke="#0c1a32" stroke-width="2" opacity=".16"/>
      </pattern>
    </defs>

    <path fill="#fff7e6" d="M-2300-800h5800v2100h-5800z"/>
    <path fill="url(#sunrise)" d="M-2300 0h5800v245h-5800z"/>
    <circle cx="657" cy="147" r="88" fill="#ff906c"/>
    <path d="M323 81h152l-43 5H317zm267 23h102l-23 4h-91zm107 37h156l-16 4H685z" fill="#fff7e6" opacity=".75"/>
    <g color="#ce8880">
      <use href="#building" x="337" y="229"/><use href="#building" x="461" y="236"/>
      <use href="#building" x="490" y="210"/><use href="#building" x="570" y="250"/>
      <use href="#building" x="618" y="270"/><use href="#building" x="654" y="240"/>
      <use href="#building" x="762" y="217"/><use href="#building" x="875" y="218"/>
    </g>
    <g fill="#53516c">
      <path d="M-1500 225V113H95v26h49v-28h56v56h140v-51h53v109zm2030 0v-66h8v-47h7V90h7V62h4V30h2v32h4v28h7v22h7v47h8v66Z"/>
      <path d="M546 117h22v100h-22z" fill="url(#windows)"/>
      <path d="M1000 225v-83h90V99h48v35h60V70h53v72h1500v83Z"/>
    </g>
    <path d="M554 81v20m-8 27v60m6-60v60m8-60v60" stroke="#ffdbb2" stroke-width="2"/>
    <g color="#383c59">
      <use href="#building" x="274" y="215"/><use href="#building" x="376" y="261"/>
      <use href="#building" x="430" y="277"/><use href="#building" x="587" y="291"/>
      <use href="#building" x="689" y="257"/><use href="#building" x="737" y="275"/>
      <use href="#building" x="802" y="239"/><use href="#building" x="982" y="217"/>
    </g>
    <use href="#tank" transform="translate(459 183) scale(1.12)"/>
    <use href="#tank" transform="translate(778 182) scale(.82)"/>
    <use href="#tank" transform="translate(1087 156) scale(1.22)"/>
    <g fill="#192e4c">
      <path d="M870 231V88h10V72h9v16h46V72h9v16h10v143h-19V134q-8-29-17 0v97h-12V134q-8-29-17 0v97Z"/>
      <path d="M304 225v-30h105v-14h89v23h143v-12h37v15h390v18Z"/>
    </g>
    <g stroke="#192e4c" fill="none">
      <path d="M645 213Q786 207 876 86M947 86q72 113 270 114" stroke-width="4"/>
      <path d="M733 197v18m16-22v23m16-30v32m17-40v42m15-51v46m17-57v62m17-75v74m17-90v89m16-110v110M960 106v107m20-82v81m22-62v60m23-43v45m25-33v34" stroke-width="2"/>
      <path d="M585 81q9-3 15 5 3-11 14-12m80 7q7-3 11 3 4-9 11-9m-39-13q5-2 9 3 2-7 10-8" stroke-width="3"/>
    </g>

    <path fill="url(#masonry)" d="M-2300 215h5800v400h-5800z"/>
    <path fill="#102448" d="M-2300 213h5800v24h-5800zm0 370h5800v34h-5800z"/>
    <path fill="#b07467" d="M-2300 210h5800v9h-5800z"/>
    <path stroke="#ffbe89" stroke-width="4" d="M-2300 210h5800"/>
    <path fill="#101c3b" opacity=".3" d="M-900 230H383L190 615H-900ZM980 230h1600v385H784Z"/>
    <g transform="translate(73 0)">
      <path d="M0 225h211v341H0z" fill="#172844"/>
      <path d="M13 242h76v278H13zm109 0h76v278h-76z" fill="#b47265"/>
      <path d="M24 243v274m113-274v274M0 305h210M0 431h210" stroke="#3a405b" stroke-width="7"/>
      <use href="#railing" y="319"/><use href="#railing" y="462"/>
      <path d="M210 325 80 458M210 465 80 603M173 320 48 454M173 465 48 603" stroke="#101e34" stroke-width="7"/>
    </g>
    <g transform="translate(315 0)" fill="#13223e">
      <path d="M0 616V192h24v424Z"/><path d="M4 613V194" stroke="#756172" stroke-width="5"/>
      <path d="M-4 277h32v12H-4zm0 249h32v12H-4Z"/>
    </g>
    <g transform="translate(992 289) rotate(-3)">
      <rect width="138" height="51" rx="4" stroke="#f7e6c1" stroke-width="3" fill="#245751"/>
      <text x="69" y="34" text-anchor="middle" fill="#fff7e6" font-family="Arial,sans-serif" font-size="26" font-weight="bold">NYC 26.2</text>
    </g>
    <path fill="#ce9f86" d="M-2300 613h5800v1000h-5800z"/>
    <path d="M-2300 614h5800v12H-2300Z" fill="#956e6b"/>
    <path stroke="#a87f75" stroke-width="3" d="M-2300 683H3500M400 614 64 1050m688-436 190 436m110-436 650 436M-2300 826H3500"/>
    <path fill="url(#speckle)" d="M-2300 205h5800v1200h-5800z"/>
    <g transform="translate(917 619)" fill="#da543f" stroke="#19243e" stroke-linejoin="round" stroke-width="4">
      <path d="M-24 0v-13h4v-67q-1-27 20-27t20 27v67h5V0Zm-5-78h58v9h-58zM-4-108v-8h9v8"/>
      <path d="M-33-58h65v18h-65z"/><circle cy="-49" r="14"/><path d="M-4-53h8v9h-8Z" fill="#ffbb79"/>
      <path d="M-12-20v-15m-1-51 4-9" stroke="#ff9770"/>
    </g>
    <g id="paint" fill="none" stroke="#ff725e" stroke-linecap="round" stroke-width="24">
      <path d="M538 308Q565 333 595 370"/>
      <path d="M594 305Q568 342 537 367"/>
      <path d="M667 304Q693 335 726 364"/>
      <path d="M724 300Q697 336 668 367"/>
      <path d="M512 424C563 519 701 508 749 410"/>
    </g>
    <g id="drips" fill="#ff725e">
      <path d="M589 371l4 28q3 7 5 0l1-28Z"/>
      <path d="M663 366l2 21q3 6 5 0l2-21Z"/>
      <path d="M603 484l1 32q3 10 6 0l2-32Z"/>
    </g>
    <ellipse id="shade" fill="#593d4a" opacity=".48" rx="79" ry="9"/>
    <g id="legs" stroke="#101e34" stroke-linejoin="round" fill="#233a60">
      <path id="far-leg" stroke-width="5"/>
      <use id="far-foot" href="#shoe"/>
      <path id="near-leg" stroke-width="5"/>
      <use id="near-foot" href="#shoe"/>
    </g>
    <g id="kid" stroke="#101e34" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.6">
      <g id="pail">
        <path d="M-54 7Q-81 28-73 71L-52 72-41 14Z" fill="#d68b3d"/>
        <path d="M-74 89q12-30 27 0" stroke-width="2" fill="none"/>
        <path d="M-82 87h43l-3 35q-19 7-37 0Z" fill="#fff0c7"/>
        <path d="M-79 89h37l-3 12-5-5-5 15-3-20-6 5-5-5-7 7Z" fill="#ff725e" stroke="none"/>
        <path d="M-70 65q-6 16 7 14l8-3 3-11Z" fill="#bc6c49"/>
      </g>
      <path d="M-42-9Q-75-2-66 38L-61 78Q-28 90 8 81L5 5Z" fill="#ffc353"/>
      <path d="M-63 31Q-59 62-15 69L5 65 7 81Q-30 90-60 79Z" fill="#e5913c" stroke="none"/>
      <path d="M-63 75Q-21 83 7 74L9 86Q-25 93-62 85Z" fill="#eba143"/>
      <path d="M-57 33l39-3 2 27-40 3Z" fill="#fff5db" stroke-width="2"/>
      <text x="-37" y="51" font-size="16" font-family="Arial,sans-serif" font-weight="900" fill="#102448" text-anchor="middle" stroke="none" transform="rotate(-4 -37 51)">DRC</text>
      <g id="head">
        <path d="M-50-27Q-47-72-14-68Q15-65 13-39L20-30 13-26Q10-7-14-9L-15 4-45 3Z" fill="#c77a51"/>
        <path d="M-59-58q-14 6-7 17-7 13 5 19 2 15 16 11 10 8 18-3 9 2 10-14l11-21Z" fill="#192039"/>
        <path d="M-9-30q-10-11-14 0t12 12" fill="#df9165" stroke-width="2.6"/>
        <path d="M5-41l1 3m3 16-5-1" fill="none" stroke-width="3"/>
        <path d="M-65-52Q-67-90-29-90Q2-91 10-57L-3-46Q-37-57-65-52Z" fill="#ff725e"/>
        <path d="M-29-90Q-47-81-46-54M-28-89Q-12-78-12-54" fill="none" stroke="#b74738" stroke-width="2"/>
        <path d="M-30-90v-3m21 44q42-18 49-12t-34 10Z" fill="#e95442"/>
        <path d="M-56-68l9 8m0-8-9 8m18-9 9 8m-1-8-8 8" stroke="#fff2d1" stroke-width="2.8"/>
      </g>
      <path d="M-11-10Q-68-26-71-5Q-67 14-40 23Q-17 23-8 5Z" fill="#ffce6a"/>
      <path d="M-63-4Q-43 4-26 3" stroke="#dc8b36" fill="none"/>
    </g>
    <g stroke-linecap="round" stroke-linejoin="round">
      <g id="sleeve" fill="none">
        <path stroke="#101e34" stroke-width="35"/>
        <path stroke="#ffbd4b" stroke-width="28"/>
      </g>
      <g id="brush" stroke="#101e34" stroke-width="3">
        <path d="M-58-3H-20V3H-58Q-64 0-58-3Z" fill="#f8dec0"/>
        <path d="M-24-11H0V11H-24Z" fill="#ff725e" stroke="none"/>
        <path d="M-19-12H-10V12H-19Z" fill="#c1bcb5"/>
        <path d="M-52 6Q-59-2-52-10L-42-11Q-34-8-38 1L-40 8Z" fill="#d48052"/>
        <path d="M-47-4L-39-2" stroke-width="2"/>
      </g>
    </g>
  </svg>
  <button type="button" autofocus>Skip intro →</button>`;
  document.body.append(scene);
  const find = selector => scene.querySelector(selector);
  const strokes = [...find("#paint").children];
  const lengths = strokes.map(path => path.getTotalLength());
  const times = [[240,620],[800,1170],[1590,1970],[2140,2520],[3070,4100]];
  const clamp = n => Math.min(1,Math.max(0,n));
  const ease = n => n*n*(3-2*n);
  const mix = (a,b,t) => a+(b-a)*t;
  const point = (index,t) => strokes[index].getPointAtLength(lengths[index]*t);
  const move = (selector,x,y,angle=0) => find(selector).setAttribute("transform",`translate(${x} ${y}) rotate(${angle})`);

  // The tip and the revealed paint share a path. Lift the brush between strokes.
  function paint(ms) {
    let tip={x:570,y:521}, previous=0;
    times.forEach(([start,end],i)=>{
      const progress=ease(clamp((ms-start)/(end-start)));
      strokes[i].style.strokeDasharray=`${lengths[i]} ${lengths[i]}`;
      strokes[i].style.strokeDashoffset=lengths[i]*(1-progress);
      strokes[i].style.visibility=progress ? "visible" : "hidden";
      if(ms>=start) tip=point(i,progress);
      else if(ms>=previous){
        const t=ease((ms-previous)/(start-previous));
        const to=point(i,0);
        tip={x:mix(tip.x,to.x,t),y:mix(tip.y,to.y,t)-26*Math.sin(t*Math.PI)};
      }
      previous=end;
    });
    [...find("#drips").children].forEach((drop,i)=>{
      drop.style.opacity=clamp((ms-times[i*2][1])/240);
    });
    return tip;
  }

  function pose(ms) {
    const tip=paint(ms);
    const shift=(start,end)=>ease(clamp((ms-start)/(end-start)));
    const right=shift(1050,1740), left=shift(2350,3170), sweep=shift(3150,4050), step=shift(4080,4840);
    const walk=right*2+left*3+sweep*3+step*4;
    const x=493+129*right-150*left+162*sweep-158*step;
    const y=433+36*left-27*step-5*Math.abs(Math.sin(walk*Math.PI));
    if(ms>4100){
      const down=shift(4100,4610);
      tip.x=mix(tip.x,x+75,down);
      tip.y=mix(tip.y,y+85,down);
    }
    move("#shade",x-31,630);
    for(const [side,sign] of [["far",1],["near",-1]]){
      const footX=x-26+sign*(32+12*Math.cos(walk*Math.PI));
      const footY=625-14*Math.max(0,sign*Math.sin(walk*Math.PI));
      const hipX=x-26+sign*13;
      const kneeX=(hipX+footX)/2+(y-430)*.55;
      const kneeY=(footY+y+55)/2;
      find(`#${side}-leg`).setAttribute("d",`M${hipX-20} ${y+72} L${kneeX-18} ${kneeY} L${footX-18} ${footY-21}h34 L${kneeX+21} ${kneeY} L${hipX+22} ${y+72}Z`);
      move(`#${side}-foot`,footX,footY);
    }
    move("#kid",x,y);
    find("#head").setAttribute("transform",`rotate(${(tip.y-y)*.09-15*step} -28 -10)`);
    find("#pail").setAttribute("transform",`rotate(${8*Math.sin(walk*Math.PI)} -52 10)`);
    // A bent elbow connects the moving shoulder to a fixed grip on the handle.
    const angle=Math.atan2(tip.y-y,tip.x-x)-.2;
    const dx=tip.x-46*Math.cos(angle)-x, dy=tip.y-46*Math.sin(angle)-y;
    const d=Math.hypot(dx,dy);
    const bend=Math.sqrt(Math.max(0,48*48-d*d/4))/Math.max(1,d);
    const arm=`M${x-4} ${y+8} L${x+dx/2-dy*bend} ${y+dy/2+dx*bend} L${x+dx} ${y+dy}`;
    for(const path of find("#sleeve").children)path.setAttribute("d",arm);
    move("#brush",tip.x,tip.y,angle*180/Math.PI);
  }

  const replay=document.createElement("button");
  replay.setAttribute("aria-label","Replay mural intro");
  replay.title="Replay intro";
  const mark=document.querySelector(".identity img");
  mark.replaceWith(replay);
  replay.append(mark);
  let frame;
  function finish(){
    cancelAnimationFrame(frame);
    scene.close();
    scene.style.opacity=1;
  }
  function play(){
    if(reduced.matches || scene.open)return;
    pose(0);
    scene.showModal();
    const start=performance.now();
    let settled=false;
    function draw(now){
      const ms=now-start;
      if(ms>=5750)return finish();
      if(ms<4900)pose(ms);
      else if(!settled){pose(4900);settled=true}
      scene.style.opacity=1-clamp((ms-5310)/440);
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  }
  replay.onclick=play;
  scene.oncancel=finish;
  find("button").onclick=finish;
  reduced.onchange=()=>{
    replay.disabled=reduced.matches;
    if(reduced.matches)finish();
  };
  play();
})();
