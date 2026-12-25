(() => {
  'use strict';
  const svg = (ink, box) => `<svg viewBox="${box}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${ink}</svg>`;
  const star = '<path fill="#ffc245" stroke="#fff0a3" stroke-width="1.4" d="M0-12 3.6-4 12-3 6 3 7 11 0 7-7 11-6 3-12-3-3.6-4Z"/><path fill="#ffe998" d="M0-11V1L-6 3-11-3-3-4Z"/>';
  const place = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
  const glow = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#xp-gold)"/>`;
  const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const fir = '<path fill="#25405e" d="M0-61 -12-35H-8L-16-18H-11L-22 0H22L11-18H16L8-35H12Z"/><path fill="#a5c5db" d="M0-61 -9-41Q0-45 10-40ZM-8-35 -13-24Q2-33 14-23L9-35Q1-29-8-35M-11-18 -18-6Q2-15 18-6L11-18Q0-12-11-18"/>';
  const house = `<path fill="#c78a64" d="M-22 0V-27L0-49 22-27V0Z"/>
    <path d="M-22-26H22V-20H-22ZM9-36V-55H16V-32Z" fill="#814443"/>
    <path d="M-27-25 0-50 27-25" stroke="#7e3641" fill="none" stroke-width="7"/>
    <path d="M-29-30 0-54 30-30" stroke="#e7f7ff" fill="none" stroke-linecap="round" stroke-width="8"/>
    ${glow(0,-16,35)}<g fill="#ffdb85" stroke="#9c4a37" stroke-width="2"><circle cy="-33" r="5"/><path d="M-16-17H-5V-5H-16Z M3-18H15V0H3Z"/></g>`;
  const sky = `<defs>
    <linearGradient id="xp-blue" x2="0" y2="1"><stop stop-color="#11203d"/><stop offset=".56" stop-color="#416696"/><stop offset="1" stop-color="#cfb4ca"/></linearGradient>
    <radialGradient id="xp-gold"><stop stop-color="#fff8b7"/><stop offset=".3" stop-color="#ffcd65" stop-opacity=".6"/><stop offset="1" stop-color="#ffbd63" stop-opacity="0"/></radialGradient>
    <radialGradient id="xp-snow" cx=".34" cy=".27" r=".72"><stop stop-color="#fffef5"/><stop offset=".7" stop-color="#fbfaf1"/><stop offset="1" stop-color="#c1d4e4"/></radialGradient>
  </defs>
  <rect width="340" height="200" fill="url(#xp-blue)"/>
  ${glow(54,45,43)}<path fill="#fff5c8" d="M58 26A19 19 0 1 0 73 55A19 19 0 0 1 58 26"/>
  ${repeat(31,i=>place((i*71+9)%335,12+(i*29)%89,i%3?.36:.8,`<path class="xp-glow" style="animation-delay:-${i*.45}s" fill="#fff1c1" d="M0-5 1-1 5 0 1 1 0 5-1 1-5 0-1-1Z"/>`))}
  <path fill="#5c789e" d="M0 124 59 82 91 109 126 76 205 120 249 74 316 117 340 102V192H0Z"/>
  <path fill="#9bb9d8" d="M28 104 59 82 83 102 61 95 53 101 48 96ZM221 103 249 74 288 99 258 93 251 97 248 87Z"/>
  <path fill="#89a9c4" d="M0 144Q83 109 163 137T340 117V200H0Z"/>
  ${repeat(13,i=>place(i*29,150-i*13%16,.41+i*11%5/13,fir))}
  ${place(60,151,.81,house)}${place(273,150,.68,house)}
  <path fill="#bfd7ec" d="M0 145Q55 136 170 154T340 140V200H0Z"/>
  ${place(12,182,1.62,fir)}${place(327,178,1.45,fir)}${place(290,181,.8,fir)}
  <path fill="#ecf6fa" d="M0 170Q75 185 190 169T340 175V200H0Z"/>
  <path d="M0 188Q70 170 150 184T340 179V200H0Z" fill="#d2e5f1"/>
  <ellipse cx="170" cy="185" rx="78" ry="7" fill="#6385a3" opacity=".24"/>`;
  const flakes = `<g pointer-events="none" fill="#fff">${repeat(19,i=>`<circle class="xp-flake" style="animation-delay:-${(i*2.3)%9}s" cx="${(i*89)%322}" r="${i%2?.9:1.6}" opacity=".73"/>`)}</g>`;
  const items = [
    ['红球','<path d="M-3-11H3V-6H-3Z" fill="#ffd783"/><circle fill="#a42636" r="9" cy="2"/><circle fill="#e5564b" r="7.5" cx="-1" cy="1"/><ellipse fill="#fff6e3" rx="2.5" ry="1.8" cx="-4" cy="-2"/>'],
    ['星星',star],
    ['铃铛','<circle fill="#ad531b" r="3" cy="7"/><path fill="#fcb640" stroke="#ffe89a" d="M-10 6Q-6 3-6-3A6 6 0 0 1 6-3Q6 3 10 6Z"/><path d="M-7 4H7M-3-3V1" stroke="#fff4b7" stroke-width="2"/><path fill="#cb4943" d="M-6-12 6-7V-12L-6-7Z"/>'],
    ['糖杖',`<g transform="rotate(25)" fill="none" stroke-width="4"><path d="M-7-5A4 4 0 0 1 1-5V12" stroke="#fff6df" stroke-width="5"/><path d="M-7-5A4 4 0 0 1 1-5V12" stroke="#d43a3c" stroke-dasharray="4"/></g>`],
    ['礼物','<path fill="#ba303d" d="M-9-5H9V10H-9Z"/><path fill="#e95949" d="M-11-6H11V-1H-11Z"/><path stroke="#ffe2a2" stroke-width="3" d="M0-5V10M0-6Q-10-15-7-7ZM0-6Q10-15 7-7Z" fill="none"/>'],
    ['雪花',repeat(6,i=>`<path transform="rotate(${i*60})" d="M0 0V-11M-3-8 0-5 3-8" stroke="#d9feff" stroke-width="1.9" stroke-linecap="round" fill="none"/>`)]
  ];
  const tier = `<path fill="#123b3b" d="M0-58Q-15-23-52-4Q-43 7-28 4Q-14 14 2 8Q22 18 32 6Q46 9 52-4Q14-26 0-58Z"/>
    <path fill="#216254" d="M0-58Q-15-23-52-4Q-43 1-34-3Q-24 8-12 2Q2 9 15 1Q30 8 34-1Q43 3 52-4Q14-26 0-58Z"/>
    <path fill="#377d6a" d="M0-56Q-17-22-48-6Q-31-8-17-21L-27-7Q-10-14-2-27L-6-8Q7-21 0-56Z"/>
    <path fill="#e5f6f6" d="M-52-4Q-35-14-28-24Q-27-16-39-8Q-43-1-52-4M37-13Q43-6 52-4Q40 1 37-13"/>`;
  const tree = `<path d="M156 155H184L181 185H159Z" fill="#994c37"/>
    ${place(170,160,1.39,tier)}${place(170,132,1.13,tier)}${place(170,105,.9,tier)}${place(170,79,.69,tier)}
    <g stroke="#e9b55d" stroke-width="1.4" fill="none">
      <path d="M145 69Q170 90 196 68M136 96Q167 117 205 96M125 124Q165 146 214 121M112 151Q165 178 228 147"/></g>
    ${[69,96,124,151].map((y,i)=>repeat(i+5,j=>{
      const t=j/(i+4),r=25+i*11;
      return place(170+(2*t-1)*r,y+46*t*(1-t)-t*i,1,`<g class="xp-glow" style="animation-delay:-${(i+j)*.3}s">${glow(0,0,7)}<circle r="2.2" fill="#fff8bd"/></g>`);
    })).join('')}
    ${place(125,172,1.3,items[4][1])}${place(217,169,1.65,items[4][1])}
    ${place(170,27,1.42,star)}`;
  // Each piece is drawn in local coordinates and reused in the wardrobe.
  const scarves = [['浆果红','#b83938','#f36655'],['松针绿','#15584d','#409479'],['蜜糖黄','#d98c38','#ffc563'],['星空蓝','#395486','#638fc6']];
  const scarf = (base,light) => `<path fill="${base}" d="M16 0Q12 23 22 42L42 37Q26 15 32-2Z"/>
    <path d="M22 9Q18 20 29 38M11 8Q-4 23-24 23" stroke="${light}" fill="none" stroke-width="8"/>
    <path d="M21 37 39 32M21 30 35 26" stroke="#ffe3af" stroke-width="3"/>
    <path fill="${base}" d="M-34-9Q0-17 34-9Q47-1 36 8Q8 23-34 11Q-45 2-34-9"/>
    <path d="M-32 1Q0 14 34 0" stroke="${light}" stroke-width="8" stroke-linecap="round" fill="none"/>
    ${repeat(5,i=>`<path d="M${-27+14*i} ${Math.abs(i-2)*-2+2}l2 8" stroke="#fff3cd" stroke-width="3" opacity=".9"/>`)}`;
  const hats = [
    ['圣诞帽',`<path fill="#a72b3a" d="M-37 5Q-18-61 31-41Q55-28 51-3L29-16 37 4Z"/>
    <path fill="#e5443e" d="M-37 5Q-18-61 31-41Q5-37 31-3Z"/><path d="M-20-15Q-12-32 5-34" fill="none" stroke="#ff9081" stroke-width="4" stroke-linecap="round"/>
    <path fill="#fff9ee" stroke="#e2d8cc" d="M-36-3Q-5-13 36-4Q50 1 36 11Q-3 2-36 12Q-48 7-36-3Z"/><circle cx="50" cy="-5" r="11" fill="url(#xp-snow)"/>`],
    ['毛线帽',`<circle cy="-39" r="10" fill="#ffd07b"/><path d="M-36 6Q-35-37 0-36Q35-35 36 6Z" fill="#ffbd57"/>
    <rect x="-40" y="-5" width="80" height="16" rx="8" fill="#e5873f"/>
    ${repeat(10,i=>`<path d="M${-33+7*i}-2v10" stroke="#ffd384" stroke-width="3"/>`)}
    <path d="M-28-16-21-10-14-16-7-10 0-16 7-10 14-16 21-10 28-16" fill="none" stroke="#fff2cf" stroke-width="4"/>`],
    ['礼帽',`<g transform="rotate(-8)"><path fill="#151d32" stroke="#64718b" d="M-25 0-30-42H30L25 0Z"/><path d="M-24-34-22-21" stroke="#455274" stroke-width="5"/><path d="M-26-8H26" stroke="#b03340" stroke-width="10"/>
    <rect x="-45" y="-4" width="90" height="10" rx="5" fill="#101725"/>${place(21,-12,.8,star)}</g>`],
    ['小锅盖',`<path d="M-33 4V-11Q-31-22-10-22H11Q33-20 33-10V4Z" fill="#6787a3" stroke="#244967" stroke-width="2"/>
    <ellipse cy="-22" rx="22" ry="4" fill="#a9ccd8"/>
    <rect x="-9" y="-33" width="18" height="12" rx="6" fill="#202f41"/>
    <path d="M-32-10H-52" stroke="#172e48" stroke-width="8" stroke-linecap="round"/>
    <path d="M-25-11Q-24-17-12-17" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
    <rect x="-40" y="0" width="80" height="8" rx="4" fill="#b5cfda" stroke="#345470" stroke-width="2"/>`]
  ];
  const faces = [
    ['呆萌','<ellipse cx="-16" rx="4" ry="5"/><ellipse cx="16" rx="4" ry="5"/><path d="M-5 17Q0 21 5 17" fill="none"/>'],
    ['开心','<path d="M-22 0Q-17-10-11 0M11 0Q16-10 22 0M-9 16Q0 29 9 16" fill="none"/>'],
    ['害羞','<path d="M-23 0Q-16 7-9 0M9 0Q16 7 23 0M-3 18Q0 22 3 18" fill="none"/>'],
    ['委屈','<path d="M-22-4  -14-8M22-4 14-8M-4 19Q0 15 4 19" fill="none"/><circle cx="-16" cy="3" r="3"/><circle cx="16" cy="3" r="3"/><path d="M18 6Q11 17 19 16Q23 16 18 6" stroke="none" fill="#49a4e1"/>']
  ].map(([name,art])=>[name,`<g fill="#312d35" stroke="#312d35" stroke-width="2.8" stroke-linecap="round">${art}</g>
    <path d="M-2 4Q-7 10 1 12L15 9Q18 7 3 4Z" fill="#f78739"/>`]);
  const hands = [
    ['可可',`<path d="M6-6C25-6 17 9 6 8" stroke="#ffebe1" stroke-width="4" fill="none"/>
    <path d="M-13-10H12L10 10Q0 17-11 10Z" fill="#bd363a"/>
    <ellipse cy="-10" rx="12" ry="4" stroke="#ffddba" stroke-width="2" fill="#7f4535"/>
    <path d="M-4-10Q-7-15-3-19M4-10Q1-16 5-20" stroke="#fff" stroke-width="2" fill="none"/>${place(0,2,.52,star)}`],
    ['星星',place(0,0,1.35,star)],
    ['礼物',place(0,0,1.45,items[4][1])],
    ['花束',`<path fill="#ffd07d" d="M-2 16-15-6H14Z"/>
    <g fill="#dc4b52"><circle r="7" cy="-11"/><circle cx="-9" cy="-6" r="6"/><circle cx="9" cy="-6" r="6"/></g>
    <path d="M-8 7 7 13V6L-8 13Z" fill="#b93539"/>`]
  ];
  const wardrobe = [
    ['帽子','hat',hats,'-62 -53 124 68'],['围巾','scarf',scarves.map(([name,b,l])=>[name,scarf(b,l)]),'-48 -17 96 65'],
    ['表情','face',faces,'-33 -14 66 42'],['手持','held',hands,'-20 -23 40 42']
  ];
  const snowman = (data,laugh) => `<g transform="translate(170 134)">
    <path d="M-37 1 -70-17 -78-29M-68-16 -80-18M31-1 70-20 78-32M68-18 82-21" stroke-width="5" stroke="#724639" stroke-linecap="round" fill="none"/>
    ${place(76,-36,1,hands[data.held][1])}
    <g data-pat="belly" role="button" tabindex="0" aria-label="戳戳雪人的肚子">
      <ellipse ry="53" rx="55" cy="1" fill="url(#xp-snow)"/>
      ${[6,22,37].map(y=>`<circle cy="${y}" r="4" fill="#273045"/><circle cx="-1" cy="${y-1}" r="1.5" fill="#778197"/>`).join('')}
      ${place(0,-20,1,wardrobe[1][2][data.scarf][1])}
    </g>
    <g data-pat="face" role="button" tabindex="0" aria-label="摸摸雪人的头">
      <ellipse cy="-54" rx="44" ry="37" fill="url(#xp-snow)"/>
      <g fill="#fda792" opacity=".7"><ellipse cx="-26" cy="-44" rx="8" ry="5"/><ellipse cx="26" cy="-44" rx="8" ry="5"/></g>
      <g transform="translate(0 -56)"><g class="xp-blink">${faces[laugh?1:data.face][1]}</g></g>
      ${place(0,-80,1,hats[data.hat][1])}
    </g></g>`;

  const slots = [[0,98],[-19,70],[24,123],[-34,145],[10,62],[-20,115],[0,151],[33,101],[-5,77],[43,149],[-28,98],[0,124]];
  const clamp = (n,min,max) => Math.min(max,Math.max(min,n));
  function anchor(item,x,y) {
    y = clamp(Math.round(y),51,156);
    const limit = Math.round(y*.44)-13;
    return {item,x:clamp(Math.round(x),170-limit,170+limit),y};
  }
  function fromSaved(isTree,saved) {
    if (isTree) {
      const list = Array.isArray(saved?.ornaments) ? saved.ornaments : [];
      return {name:'星光圣诞树',ornaments:list
        .filter(d=>d && Number.isInteger(d.item) && items[d.item] && Number.isFinite(d.x) && Number.isFinite(d.y))
        .slice(0,16).map(d=>anchor(d.item,d.x,d.y))};
    }
    const data={name:typeof saved?.name==='string'?saved.name.slice(0,14):''};
    for (const [,key,parts] of wardrobe) {
      const i=saved?.[key];
      data[key] = Number.isInteger(i) && parts[i] ? i : 0;
    }
    return data;
  }

  let portraitSerial = 0;
  window.snowmanPortrait = saved => {
    const id = 'xp-portrait-' + (++portraitSerial);
    const art = snowman(fromSaved(false,saved),false)
      .replaceAll('url(#xp-snow)','url(#'+id+')')
      .replace(/ (?:role|tabindex|data-pat|aria-label|class)="[^"]*"/g,'');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="68 0 204 204" width="612" height="612">
      <defs><radialGradient id="${id}" cx=".34" cy=".27" r=".72"><stop stop-color="#fffef5"/><stop offset=".7" stop-color="#fbfaf1"/><stop offset="1" stop-color="#c1d4e4"/></radialGradient></defs>
      <ellipse cx="170" cy="190" rx="56" ry="7" fill="#526d94" opacity=".18"/>
      ${art}
    </svg>`;
  };

  window.mountPlay = (kind, host, saved, finish, egg=()=>{}) => {
    const isTree = kind==='tree';
    const data = fromSaved(isTree,saved);
    let tab = 0, drag = null, ticks = 0, timer, busy = false;
    const panel = document.createElement('div');
    panel.className='xp-play';
    host.replaceChildren(panel);
    panel.innerHTML=`<div class="xp-scene">
       <svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="${isTree?'雪地里的圣诞树':'雪地里的小雪人'}">
        ${sky}
        ${isTree?tree:''}
        <g class="xp-person"></g>
        ${flakes}
       </svg>
      </div>
      <p class="xp-hint" role="status"></p>
      ${isTree?'':`<div class="xp-tabs" role="group" aria-label="换装分类">
        ${wardrobe.map(([label],i)=>`<button type="button" data-tab="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>`}
      <div class="xp-items" role="group" aria-label="${isTree?'装饰品':'换装选项'}"></div>
      <div class="xp-save">
      ${isTree?'<button class="xp-undo" type="button">撤下最后一个</button>':'<input type="text" placeholder="给雪人取个名" aria-label="雪人的名字" autocomplete="off" maxlength="14">'}
      <button type="button" class="xp-action">${isTree?'点亮树顶的星星':'保存我的雪人'}</button>
      </div>`;
    const get = selector => panel.querySelector(selector);
    const stage = get('.xp-scene svg'), figure = get('.xp-person'), shelf = get('.xp-items');
    const hint = get('.xp-hint'), action = get('.xp-action'), undo=get('.xp-undo'), input=get('input');
    if(input) input.value = data.name;
    const instruction = () => {
      if (!isTree) return '点选或拖动为我换装，试着戳戳肚子！';
      if (!data.ornaments.length) return '轻点装饰自动挂上，也可以自己拖到树上。';
      if (data.ornaments.length===16) return '挂满啦，点亮星星吧！';
      return `已挂上 ${data.ornaments.length} 件装饰，拖动它们能换位置。`;
    };
    function say(words,laugh=false) {
      clearTimeout(timer);
      hint.textContent=words;
      timer=setTimeout(()=>{
        if(!busy) hint.textContent=instruction();
        if(laugh) draw();
      },2100);
    }
    function draw(laugh=false) {
      if(!isTree) {
        figure.innerHTML=snowman(data,laugh);
      } else {
        figure.innerHTML=data.ornaments.map(({item,x,y},i)=>`<g transform="translate(${x} ${y})" data-hung="${i}">
          <circle fill="transparent" r="14"/>
          ${glow(0,0,15)}${place(0,0,.84,items[item][1])}
        </g>`).join('')+
        `<g class="xp-halo" pointer-events="none" opacity="${saved?1:0}">${glow(170,27,38)}
          ${repeat(10,i=>`<g transform="rotate(${36*i} 170 27)"><path d="M170 6v-5" stroke="#ffe8a7" stroke-width="2" stroke-linecap="round"/></g>`)}
        </g>`;
        undo.disabled=!data.ornaments.length;
      }
    }
    const setSelected = () => {
      if(!isTree) Array.from(shelf.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===data[wardrobe[tab][1]])));
    };
    function tray() {
      const parts=isTree?items:wardrobe[tab][2];
      const box=isTree?'-16 -16 32 32':wardrobe[tab][3];
      shelf.innerHTML=parts.map(([label,art],i)=>`<button type="button" data-item="${i}">${svg(art,box)}${label}</button>`).join('');
      setSelected();
    }
    function jiggle() {
      figure.classList.remove('xp-jiggle');
      void figure.getBoundingClientRect();
      figure.classList.add('xp-jiggle');
    }
    function dress(i) {
      const [,key,parts] = wardrobe[tab];
      data[key]=i;
      draw();
      setSelected();
      jiggle();
      if(key==='hat' && i===3) {
        say('铛！小锅盖也能挡住大雪。');
        egg('hat');
      } else {
        const words=[
          ['帽尖藏着一片雪花。','这顶帽子是小企鹅织的。','晚上要去参加舞会啦！'],
          ['这条围巾好像一串糖葫芦。','我闻到松针的香味啦。','暖洋洋，像一小块太阳。','把夜空围在脖子上。'],
          ['咦？你在看我吗？','一笑，连雪花也跟着跳舞。','哎呀，脸都红了。','给我一个抱抱吧。'],
          ['热可可！离我的鼻子远一点哦。','接住了！是一颗小星星。','留给你的礼物。','冬天也会开出花来。']
        ];
        say(words[tab][i]||parts[i][0]);
      }
    }
    function pat(part) {
      if(part==='belly') {
        ticks++;
        const words = ['有一点点痒……','再戳就要笑出声了！','哈哈哈！围巾都快笑掉了！'];
        say(words[Math.min(2,ticks-1)],true);
        if(ticks===3) egg('tickle');
      } else {
        say('阿嚏！鼻子上落了一片雪花。',true);
      }
      draw(true);
      jiggle();
      get(`[data-pat="${part}"]`).focus({preventScroll:true});
    }
    function hang(item,pos,index=-1) {
      clearTimeout(timer);
      const list=data.ornaments;
      if(index>=0) {
        const moved=list.splice(index,1)[0];
        if(pos) list.push(anchor(moved.item,pos.x,pos.y));
      } else {
        if(list.length>=16) return say('小树挂满了，先撤下一件吧。');
        if(!pos) {
          // Find a clear spot even after visitors move pieces by hand.
          const spots=slots.map(([dx,y])=>anchor(item,170+dx,y));
          const dist = point => Math.min(25,...list.map(d=>Math.hypot(point.x-d.x,point.y-d.y)));
          pos=spots.sort((a,b)=>dist(b)-dist(a))[0];
          if(dist(pos)<15) {
            const more=[];
            for(let y=51;y<=156;y+=10) for(let x=110;x<=230;x+=10) more.push(anchor(item,x,y));
            pos=more.sort((a,b)=>dist(b)-dist(a))[0];
          }
        }
        list.push(anchor(item,pos.x,pos.y));
      }
      draw();
      hint.textContent=instruction();
    }
    // Use the SVG's own projection so drop targets match even in a scaled modal.
    function project(event) {
      const p=stage.createSVGPoint();
      p.x=event.clientX; p.y=event.clientY;
      return p.matrixTransform(stage.getScreenCTM().inverse());
    }
    let ignoreTap=false;
    panel.addEventListener('pointerdown', e=>{
      if (busy || drag || !e.isPrimary || e.button!==0) return;
      ignoreTap=false;
      const origin=e.target.closest('[data-item],[data-hung]');
      if (!origin) return;
      const index=Number(origin.dataset.hung??-1);
      const item=index<0 ? Number(origin.dataset.item) : data.ornaments[index].item;
      drag={origin,id:e.pointerId,item,index,x:e.clientX,y:e.clientY};
      origin.setPointerCapture(e.pointerId);
    });
    panel.addEventListener('pointermove',e=>{
      if(!drag || drag.id!==e.pointerId) return;
      if(!drag.ghost) {
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return;
        const ghost=document.createElement('div');
        ghost.className='xp-fly';
        ghost.innerHTML=svg((isTree?items:wardrobe[tab][2])[drag.item][1],isTree?'-16 -16 32 32':wardrobe[tab][3]);
        panel.appendChild(ghost);
        drag.ghost=ghost;
        drag.origin.style.opacity='.35';
        ignoreTap=true;
      }
      const rect=panel.getBoundingClientRect();
      drag.ghost.style.left=(e.clientX-rect.left)*panel.offsetWidth/rect.width+'px';
      drag.ghost.style.top=(e.clientY-rect.top)*panel.offsetHeight/rect.height+'px';
    });
    function release(e) {
      if(!drag || e.pointerId!==drag.id) return;
      const {origin,ghost,item,index}=drag;
      drag=null;
      if(!ghost) return;
      ghost.remove();
      origin.style.opacity='';
      if(e.type!=='pointerup' || busy) return;
      const point=project(e);
      if(point.x<0 || point.x>340 || point.y<0 || point.y>200) return;
      if (isTree) hang(item,point,index);
      else dress(item);
    }
    ['pointerup','pointercancel','lostpointercapture'].forEach(name=>panel.addEventListener(name,release));
    panel.addEventListener('keydown',e=>{
      const part=e.target.closest('[data-pat]');
      if(part && !busy && (e.key==='Enter' || e.key===' ')) {
        e.preventDefault();
        pat(part.dataset.pat);
      }
    });
    panel.addEventListener('click',e=>{
      if(busy || drag || (ignoreTap && e.detail)) return;
      const target=e.target.closest('[data-item],[data-pat],[data-tab],button');
      if(!target) return;
      const d=target.dataset;
      if(d.tab!=null) {
        tab=Number(d.tab);
        panel.querySelectorAll('[data-tab]').forEach(el=>el.setAttribute('aria-pressed',String(el===target)));
        tray();
      } else if(d.item!=null) {
        if(isTree) hang(Number(d.item));
        else dress(Number(d.item));
      } else if(d.pat) {
        pat(d.pat);
      } else if(target===undo && data.ornaments.length) {
        hang(null,null,data.ornaments.length-1);
      } else if(target===action) {
        if(isTree && !data.ornaments.length) return say('先挑一件喜欢的装饰，挂到树上吧。');
        busy=true;
        clearTimeout(timer);
        action.disabled=true;
        if(isTree) {
          get('.xp-halo').setAttribute('opacity','1');
          hint.textContent='树顶的星星亮起来了！';
        } else {
          data.name=input.value.trim() || '小雪团';
          input.disabled=true;
          hint.textContent=`${data.name}，圣诞快乐！`;
          draw(true);
          jiggle();
        }
        setTimeout(()=>{if(host.contains(panel) && host.isConnected) finish(data);},550);
      }
    });
    draw();
    tray();
    hint.textContent=instruction();
  };
})();
