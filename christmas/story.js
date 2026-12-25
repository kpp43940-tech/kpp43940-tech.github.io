(() => {
'use strict';
const $=id=>document.getElementById(id);
const imagePath=name=>window.WINTER_FILES?.[name]||'christmas/'+name+'.webp';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paper=$('paper'), panel=$('panel');
const offline=!!window.WINTER_FILES||location.protocol==='file:';
let api=offline?'':(window.CHRISTMAS_API||'').trim();
const places={
  home:['暖冬小屋',21,53,21,42], tree:['圣诞树',49,63,50,63],
  post:['圣诞邮局',81,54,80,42],snowman:['堆雪人',21,91,20,82],
  gift:['礼物雪橇',76,92,77,82],wish:['星空许愿',68,17,65,18]
};
const surprises={
 fox:['狐狸的围巾','在封面点一下水晶球右下方的小狐狸。','cover'],
 storm:['玻璃球里的暴风雪','在封面连续点水晶球 3 次。','cover'],
 bell:['八音盒','点右上角的音符，开启音乐。','cover'],
 light:['迟到的路灯','在小镇地图上，点圣诞树下方、雪人和礼物之间的路灯。','town'],
 cat:['猫咪呼噜声','在暖冬小屋，点插画右下角睡着的橘猫。','home'],
 stamp:['狐狸邮差的私章','在圣诞邮局，点插画里狐狸邮差的脸。','post'],
 hat:['雪地大厨','进入「堆雪人」，在帽子里选「小锅盖」。','snowman'],
 tickle:['雪人怕痒','在同一次装扮中，点雪人的肚子 3 次。','snowman'],
 meteor:['流星雨','在星空许愿台，先点画面中央的大星星 3 次，再放飞。','wish']
};
const letters=[
 ['写给现在的你','今天路过面包店，看见烤箱里的面包一个挨着一个。想起你来。\n\n如果此刻你也在，就能掰开刚出炉的那一个，一人一半，趁热吃掉。愿你今天也遇见这样小小的好事。'],
 ['写给过去的你','我找到了一张旧车票。上面的你还在担心，下一站会不会下雨。\n\n真想隔着时间，拍拍那个座位的靠背，告诉你，后来你学会了撑伞，也遇到了愿意分你一半伞的人。'],
 ['写给未来的你','明年的今天，你在哪里看雪呢？也许你住的地方从来不下雪。那就由我替你在窗台留一片。\n\n愿你有一张坐得舒服的椅子，一份喜欢的早餐，和一个随时可以说「我到家了」的人。']
];
const moods=[
 ['开心','橘子汽水','把今天的好心情封进小小的气泡里。下次打开，快乐还会咕噜噜地冒出来。'],
 ['有点累','棉花糖热可可','靠窗的座位留给你。把今天没做完的事放到椅背上吧，等可可凉一点再说。'],
 ['有点委屈','蜂蜜牛奶','这边靠着壁炉，纸巾藏在糖罐旁边。你不用解释什么，想坐多久就坐多久。'],
 ['有所期待','肉桂苹果茶','期待一件事的时候，连等水烧开都很有意思。愿你盼着的消息，比水壶的哨声先到。'],
 ['说不清楚','烤栗子拿铁','有些日子，本来就没有名字。今晚先听一会儿炉火噼啪响。']
];
const gifts=[
 ['月亮枕头','把今天的烦恼塞进枕头底下，明天醒来，它们就变成羽毛了。'],
 ['拥抱小熊','捏捏它的左手，领取一个不用说明理由的拥抱。'],
 ['勇气星星','装进口袋，下一次说「我想试试」的时候，它会悄悄发亮。'],
 ['幸运四叶草','明天出门，祝你一路绿灯，刚好赶上想坐的那班车。'],
 ['时间暂停器','留给每一个舍不得说晚安的夜晚。'],
 ['小小发财袜','愿新的一年，钱包鼓鼓，日子也热气腾腾。'],
 ['烦恼防护罩','今晚开始，烦恼要先预约。值班的小狐狸已经下班啦。'],
 ['一块草莓蛋糕','愿你切开生活时，总能在夹层里发现一颗大草莓。'],
 ['快乐兑换券','凭此券，随时兑换一个不看时钟的下午。'],
 ['永久快乐许可证','准许你偶尔犯傻、允许自己休息、随时重新开始。有效期，永久。']
];
// 特别来信只从此链接的片段读取，绝不并入回信、访问记录或公共存档。
let special=null;
const enclosure=window.WINTER_LETTER||location.hash;
if(enclosure.startsWith('#letter=')){
 try{
   const raw=enclosure.slice(8);
   if(raw.length>5000)throw Error();
   const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
   if(!Array.isArray(data)||data.length!==3||!data.every((t,i)=>typeof t==='string'&&t.trim()&&t.length<=[24,600,24][i]))throw Error();
   special=data;
 }catch{$('lead').textContent='这封邀请缺了一角。请确认链接完整，或先去小镇看看。'}
}
const preview=!!special&&new URLSearchParams(location.search).get('preview')==='1'&&
 (location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname));
const key='snow.v1.'+(special?'invited':'public');
if(!window.WINTER_FILES){
 const warm=name=>{const img=new Image();img.fetchPriority='low';img.src=imagePath(name)};
 warm('post');
 window.addEventListener('load',()=>{
   warm('cabin');
   if(special)warm('duet');
 },{once:true});
}
function fresh(){return {done:{},eggs:[],nick:'',entered:false,read:false}}
let state=fresh();
try{
 const s=JSON.parse(localStorage.getItem(key));
 if(s?.done&&Array.isArray(s.eggs))state=s;
}catch{}
let wishText='',shakes=0,shoots=0,inTown=false,endingTimer,toastTimer;
// 每次加载在线页面只记一次访问。预渲染或后台预加载时等页面可见。
function recordOpen(){
 if(!api||preview||offline)return;
 if(document.visibilityState==='hidden'){
   document.addEventListener('visibilitychange',recordOpen,{once:true});
   return;
 }
 send('christmasVisit').catch(()=>{});
}
recordOpen();
let retry=null, busy=false, draft=null;
const count=()=>Object.keys(places).filter(k=>state.done[k]).length;
function save(){
 if(!preview)try{localStorage.setItem(key,JSON.stringify(state))}catch{}
}
function toast(msg){
 clearTimeout(toastTimer);
 const el=$('toast');
 (paper.open?paper:document.body).appendChild(el);
 el.textContent=msg;el.className='on';
 toastTimer=setTimeout(()=>el.className='',2400);
}
function egg(id){
 if(state.eggs.includes(id))return;
 state.eggs.push(id);save();toast('✦ 发现彩蛋 · '+surprises[id][0]);
}
function close(){
 clearTimeout(endingTimer);
 if(paper.open)paper.close();
 document.body.appendChild($('toast'));
}
$('close').onclick=close;
paper.addEventListener('cancel',e=>{e.preventDefault();close()});
paper.addEventListener('click',e=>{if(e.target===paper)close()});
function page(title,html,art='',tag='星球的冬日来信'){
 clearTimeout(endingTimer);
 $('heading').textContent=title;
 $('kicker').textContent=tag;
 $('art').innerHTML=art?`<img src="${imagePath(art)}" alt="">`:'';
 panel.innerHTML=html;
 if(!paper.open)paper.showModal();
 $('heading').focus({preventScroll:true});paper.scrollTop=0;
}
const button=(id,label,cls='action')=>`<button type="button" class="${cls}" id="${id}">${label}</button>`;
const on=(id,fn)=>{$(id).onclick=fn};
const row=html=>`<div class="row">${html}</div>`;
function pick(items,fn,selected=-1){
 const group=document.createElement('div');group.className='row';
 items.forEach((name,i)=>{
   const b=document.createElement('button');b.className='choice';b.textContent=name;
   b.setAttribute('aria-pressed',selected===i);
   b.onclick=()=>{for(const c of group.children)c.setAttribute('aria-pressed',c===b);fn(i)};
   group.append(b);
 });
 return group;
}
async function send(action,data={}){
 if(!api)throw Error('邮局还没连上云端。');
 const u=new URL(api);
 if(u.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(u.hostname))throw Error('邮局地址配置有误。');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),action==='christmasGetStatus'?5500:18000);
 try{
   const response=await fetch(u,{method:'POST',keepalive:action==='christmasVisit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data}),signal:controller.signal});
   const result=await response.json();
   if(!response.ok||result.success!==true)throw Error(result.message||'邮局暂时没有回应。');
   return result;
 }finally{clearTimeout(timer)}
}
on('music',async()=>{
 const t=$('track');
 if(t.paused){
   try{await t.play();egg('bell')}catch{toast('音乐未能播放，请再试一次。')}
 }else t.pause();
 $('music').setAttribute('aria-pressed',!t.paused);
 $('music').setAttribute('aria-label',t.paused?'开启音乐':'暂停音乐');
});
on('fox',()=>{if(state.eggs.includes('fox'))toast('小狐狸说，邮局见！');else egg('fox')});
on('globe',()=>{snowWind();shakes++;if(shakes===3)egg('storm');else toast('水晶球里下雪了！拆开信就能进去。')});
on('light',()=>{egg('light');$('light').classList.toggle('bright');fire(innerWidth*.43,innerHeight*.7,25)});
function refresh(){
 $('progress').innerHTML=`<b>★</b> ${count()} / 6`;
 for(const id of Object.keys(places)){
   const done=!!state.done[id],p=$('go-'+id);
   p.classList.toggle('done',done);
   p.setAttribute('aria-label',places[id][0]+(done?'，已点亮':''));
 }
 $('final').hidden=count()<6;
 $('land').classList.toggle('lit',count()===6);
 $('invite').querySelector('span').textContent=state.entered?'回到圣诞小镇':'拆开邀请函';
}
for(const [id,[name,x,y,mx,my]] of Object.entries(places)){
 const b=document.createElement('button');
 b.className='pin';b.id='go-'+id;b.textContent=name;
 b.style.cssText=`--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%`;
 b.onclick=()=>explore(id);$('pins').appendChild(b);
}
refresh();
function town(){
 close();leaveDuet();inTown=true;state.entered=true;save();refresh();
 $('cover').hidden=true;$('village').hidden=false;
 if(count()===0)toast('去六个地方收集星光，拆开小镇最后的信。');
}
function invite(){
 page('收件人，正在看信的你',`
 <p>水晶球里有一座只在圣诞夜开门的小镇。<br>小狐狸把六颗星光藏在了雪地里。<br>找到它们，就能读到小镇写给你的信。</p>
 <form id="entry"><input class="field" maxlength="18" aria-label="你的昵称" placeholder="怎么称呼你？可以不填" value="${escape(state.nick)}" id="nick">
 <button class="action">唤醒水晶球</button></form>
 <small>旅程进度保存在这台设备上，可在手账里清除。</small>`,'post','圣诞小镇 · 入镇邀请函');
 $('entry').onsubmit=e=>{
   e.preventDefault();state.nick=$('nick').value.trim();
   snowWind();town();
 };
}
on('invite',()=>state.entered?town():invite());
on('journal',journal);on('progress',journal);on('final',ending);
function guide(){
 if(!state.read)return '<small id="lockedGuide">集齐六颗星光，读过小镇最后的信，就能解锁彩蛋攻略。</small>';
 return `<details id="guide"><summary>九个彩蛋的完整攻略</summary>
 <small>下面会揭晓全部位置和玩法。点「去找找」就能前往对应场景。</small>
 <ol>${Object.entries(surprises).map(([id,[name,tip,place]])=>{
   const found=state.eggs.includes(id);
   return `<li><div><b>${name}</b><small>${tip}</small></div>${found?'<span class="found">✓ 已发现</span>':`<button class="ghost" data-place="${place}" aria-label="去找找：${name}">去找找</button>`}</li>`;
 }).join('')}</ol></details>`;
}
function journal(){
 const total=count();
 page('探索手账',`<p>星光 ${total} / 6　·　彩蛋 ${state.eggs.length} / ${Object.keys(surprises).length}</p>
 <div class="entries">${Object.entries(places).map(([id,[name]])=>button('j-'+id,(state.done[id]?'★ ':'☆ ')+name,state.done[id]?'complete':'')).join('')}</div>
 ${total===6?button('read','读小镇的信'):`<small>再收集 ${6-total} 颗星光，点亮小镇的夜空。</small>`}
 ${state.done.snowman?button('album','保存纪念卡','ghost'):''}
 <hr>${guide()}
 ${state.eggs.length===9?'<p class="tip">致最有耐心的旅人，连路灯都等到你了！<br>这座小镇的备用钥匙，从此交给你保管。</p>':''}
 <hr>${button('back',inTown?'回到水晶球封面':'回到封面','ghost')+button('reset','重新开始','ghost')}
 ${state.entered?button('rename','换个昵称','subtle'):''}`,'','冬夜漫游指南');
 for(const id of Object.keys(places))on('j-'+id,()=>{if(!inTown)town();explore(id)});
 if($('read'))on('read',()=>{if(!inTown)town();ending()});
 if($('album'))on('album',card);
 if($('rename'))on('rename',invite);
 const back=()=>{close();inTown=false;$('cover').hidden=false;$('village').hidden=true};
 for(const b of panel.querySelectorAll('#guide [data-place]'))b.onclick=()=>{
   const place=b.dataset.place;
   if(place==='cover')return back();
   if(place==='town')return town();
   if(!inTown)town();
   explore(place);
 };
 on('back',back);
 on('reset',()=>{
   page('重新下起第一场雪？','<p>这会清除本机这段旅程的星光、装扮、礼物和未寄出的愿望。已寄出的回信会保留。</p>'+button('yes','清除本机进度')+button('no','取消','ghost'));
   on('no',journal);on('yes',()=>{state=fresh();draft=retry=null;wishText='';shakes=shoots=0;save();refresh();back()});
 });
}
function explore(id){
 if(id==='tree'||id==='snowman'){
   page(id==='tree'?'给树梢挂一颗星':'给雪人穿暖一点','<div id="game"></div>','',places[id][0]);
   mountPlay(id,$('game'),state.done[id]||null,result=>complete(id,result,id==='tree'?'你挂上的每一盏灯，都给晚归的人照亮了一小段路。':result.name+'说，明天也要来找我玩呀。'),egg);
 }else ({home:cabin,gift:presents,post:postOffice,wish:wishes})[id]();
}
function complete(id,result,words){
 const first=!state.done[id];
 state.done[id]=result;save();refresh();
 const full=count()===6;
 page(first?'收到了第'+count()+'颗星光':'又一次相遇',`<div class="gold">✦</div><p>${escape(words)}</p>
 ${button('next',full?'点亮整座小镇':'回到小镇')}
 ${id==='snowman'||id==='gift'?button('souvenir','保存纪念卡','ghost'):''}`,'',places[id][0]+' · '+count()+' / 6');
 if($('souvenir'))on('souvenir',card);
 on('next',full?ending:()=>{close();fire(innerWidth*.5,innerHeight*.34)});
}

function artSpot(label,styles,fn){
 const b=document.createElement('button');b.className='secret';b.setAttribute('aria-label',label);
 b.style.cssText=styles;b.onclick=fn;$('art').appendChild(b);
}
function cabin(){
 page('进来暖暖手吧','<p>企鹅把炉火拨旺了一点。<br>「今天过得怎么样？」</p><div id="mood"></div><div id="cocoa"></div><small>心情只留在这台设备上。</small>','cabin','暖冬小屋');
 artSpot('摸摸小猫','right:0;bottom:0;width:36%;height:65%',()=>egg('cat'));
 function pour(i){
   const [,drink,text]=moods[i];
   $('cocoa').innerHTML=`<div class="tip"><b>给你一杯${drink}</b><p>${text}</p></div>${button('drink','捧在手心里')}`;
   on('drink',()=>complete('home',{i},'喝完这杯'+drink+'，慢一点出发也没关系。'));
 }
 const i=state.done.home?.i??-1;
 $('mood').append(pick(moods.map(m=>m[0]),pour,i));
 if(i>=0)pour(i);
}
function presents(){
 const old=state.done.gift;
 if(old){
  page('礼物已经收好',`<p class="stamp">${escape(gifts[old.i][0])}</p><p>${gifts[old.i][1]}</p>${button('saveGift','保存纪念卡')+button('again','再拆一个','ghost')}`,'','礼物雪橇');
  on('saveGift',card);on('again',unwrap);
 }else unwrap();
 function unwrap(){
  page('哪一份是你的？',`<p>小鹿把礼物叠得太高，标签都被风吹走了。<br>挑一只盒子，解开丝带吧。</p>
  <div class="presents">${['#af3730','#1c6355','#365e86'].map((c,i)=>`<button style="--box:${c}" class="present" aria-label="拆开第${i+1}份礼物"><span class="lid"><b></b><b></b></span></button>`).join('')}</div>
  <div id="parcel"><small>共十种礼物，听说还有一张永久有效的许可证。</small></div>`,'','礼物雪橇');
  const options=[...gifts.keys()].filter(i=>i!==old?.i);
  for(let i=options.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [options[i],options[j]]=[options[j],options[i]];
  }
  panel.querySelectorAll('.present').forEach((b,i)=>{
    b.onclick=()=>{
      panel.querySelectorAll('.present').forEach(x=>x.disabled=true);
      b.classList.add('unwrapped');b.style.opacity=1;
      const n=options[i],g=gifts[n];
      $('parcel').innerHTML=`<p class="stamp">${g[0]}</p><p>${g[1]}</p>${button('keep','收下这份礼物')}`;
      on('keep',()=>complete('gift',{i:n},'「'+g[0]+'」已装进你的口袋。'));
    };
  });
 }
}
function postOffice(){
 page('今天有三封信','<p>收件人都是你，只是寄往不同的时间。<br>读一读，选一封放进手账吧。</p><div id="letters"></div><div id="letterBody"></div>','post','圣诞邮局');
 artSpot('摸摸狐狸邮差','left:18%;top:7%;width:36%;height:72%',()=>egg('stamp'));
 const old=state.done.post?.i??-1;
 function read(i){
   $('letterBody').innerHTML=`<p class="bodycopy">${letters[i][1]}</p>${special?'<p class="tip">小狐狸从柜子里抽出一枚蓝色邮票。<br>「嘘，等小镇亮起来，还有一封挂号信。」</p>':''}${button('take','收藏这封信')}`;
   on('take',()=>complete('post',{i},special?'小狐狸把蓝色邮票藏进了你的手账。':'这封信已经盖上了圣诞夜的邮戳。'));
 }
 $('letters').append(pick(['现在的你','过去的你','未来的你'],read,old));
 if(old>=0)read(old);
}
function wishes(){
 page('给流星捎个愿望',`<div class="starfield"><button id="shoot" aria-label="触碰星星">✦</button></div>
 <p>选一个心愿，或亲笔写下它。</p><div id="wishes"></div>
 <textarea class="field" id="wish" rows="2" maxlength="300" placeholder="我希望……" aria-label="我的愿望">${escape(wishText)}</textarea>
 <small>愿望仅在本次页面中保留。回信时可自选是否分享。</small>
 ${button('launch','放飞星星')}${button('silent','默默许愿','ghost')}`,'','星空许愿台');
 $('wishes').append(pick(['家人平安','天天开心','学业顺利','遇见喜欢的人','去看一场雪'],i=>{
   $('wish').value=$('wishes').querySelectorAll('button')[i].textContent;
 }));
 on('shoot',()=>{
    if(++shoots===3)egg('meteor');
    const m=$('shoot').cloneNode(true);m.removeAttribute('id');m.removeAttribute('aria-label');m.disabled=true;
    m.style.cssText='color:#fff6be;position:absolute;left:40%;top:38%;font-size:25px;pointer-events:none';
    $('shoot').parentElement.append(m);
    m.animate([{opacity:1},{transform:'translate(110px,-80px)',opacity:0}],{duration:600}).onfinish=()=>m.remove();
 });
 function fly(value){
    wishText=value;$('shoot').classList.add('fly');
    $('launch').disabled=$('silent').disabled=true;
    endingTimer=setTimeout(()=>complete('wish',{sent:true},'星星飞过了最后一座雪山。愿你在一个意想不到的清晨，收到回音。'),620);
 }
 on('launch',()=>{const v=$('wish').value.trim();if(v)fly(v);else{$('wish').focus();toast('写下一个愿望，或选「默默许愿」。')}});
 on('silent',()=>fly(''));
}
function ending(){
 close();leaveDuet();snowWind();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce){
   for(let i=0;i<7;i++)setTimeout(()=>{if(inTown&&!paper.open)fire(innerWidth*(.13+.74*Math.random()),innerHeight*(.12+.29*Math.random()),92)},i*230);
 }
 endingTimer=setTimeout(()=>{
   if(!inTown)return;
   const who=state.nick||'远道而来的朋友';
   page(who+'，圣诞快乐',`<p class="bodycopy">刚才，${escape(state.done.snowman.name)}踮起脚，替你看了一眼山那边。你放走的那颗星星，正稳稳地向前飞呢。\n\n愿你有想见的人可以见，有值得盼的明天，也有可以安心休息的今天。记得把「${gifts[state.done.gift.i][0]}」带在身边。\n\n等下一场雪落下，想想这个冬天，曾有一座小镇，因为你的到来，亮起了所有的灯。</p>
   <p class="sign">—— 蓝色小星球的朋友</p>
   ${special?button('extra','✦ 拆开蓝邮票的信','stamp'):''}
   ${row(button('card','保存纪念卡','ghost')+button('answer','给小镇回信'))}
   ${state.read?'':'<small>探索手账里多了一份彩蛋攻略，想看时再翻开吧。</small>'}`,'town','第六颗星光 · 冬日来信');
   if(special)on('extra',specialEnding);
   on('card',card);on('answer',reply);
   state.read=true;save();
 },reduce?0:1840);
}
function specialEnding(){
 if(!special||(!preview&&count()<6))return;
 const [to,body,from]=special;
 page('致'+to,`<p class="bodycopy">${escape(body)}</p><p class="sign">—— ${escape(from)}</p>
 <hr><p>小狐狸取下邮差帽，轻轻吹灭了柜台上的灯。<br>窗外，只有两颗星星还亮着。</p>
 ${button('together','一起看一场流星雨')}${button('answer','写一封回信','ghost')}`,'post','仅此一封 · 蓝邮票');
 if(preview)$('answer').remove();
 else on('answer',reply);
 on('together',()=>{
    close();$('duet').hidden=false;$('journal').hidden=true;
    $('village').hidden=true;$('leaveDuet').focus({preventScroll:true});
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    for(let i=0;i<22;i++)setTimeout(()=>{
      if($('duet').hidden||paper.open)return;
      const line=document.createElement('span');line.className='meteor';
      line.style.cssText=`top:${Math.random()*50}%;left:${Math.random()*100+15}%`;
      $('duet').append(line);setTimeout(()=>line.remove(),1500);
    },i*165);
 });
}
function leaveDuet(){
 $('duet').hidden=true;$('journal').hidden=false;$('village').hidden=!inTown;
}
on('leaveDuet',leaveDuet);
on('againLetter',specialEnding);
on('duet',e=>{
 if(e.target!==$('duet'))return;
 const star=document.createElement('span');star.textContent='✦';star.className='wish-light';
 star.style.left=e.clientX+'px';star.style.top=e.clientY+'px';$('duet').append(star);
 const stars=$('duet').querySelectorAll('.wish-light');
 if(stars.length>32)stars[0].remove();
 fire(e.clientX,e.clientY,14);
});
if(preview){
 $('cover').hidden=true;
 $('village').hidden=true;
 $('duet').hidden=false;
 $('journal').hidden=true;
 $('leaveDuet').textContent='完整预览';
 on('leaveDuet',()=>{const link=new URL(location.href);link.search='';location.replace(link)});
 specialEnding();
}
async function card(){
 page('把这一夜装进口袋','<div id="photo">正在晒照片……</div><div id="saveCard"></div>','','圣诞纪念卡');
 const host=$('photo');
 try{
   const c=document.createElement('canvas');c.width=860;c.height=1130;
   const ctx=c.getContext('2d');
   const load=async src=>{const img=new Image();img.src=src;await img.decode();return img};
   const portrait=await load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(snowmanPortrait(state.done.snowman||null)));
   const local=location.protocol==='file:'&&!window.WINTER_FILES;
   ctx.fillStyle='#fff3d9';ctx.fillRect(0,0,860,1130);
   ctx.strokeStyle='#c69b52';ctx.lineWidth=3;ctx.strokeRect(22,22,816,1086);
   // 本地文件模式下，使用程序绘制的极光和雪地，保证画布可导出。
   const sky=ctx.createLinearGradient(0,42,0,615);sky.addColorStop(0,'#061c3a');sky.addColorStop(.78,'#217275');sky.addColorStop(1,'#8bbec2');
   ctx.fillStyle=sky;ctx.fillRect(42,42,776,606);
   if(!local){
     const view=await load(imagePath('street'));
     ctx.drawImage(view,0,0,view.width,view.width*.76,42,42,776,606);
   }
   ctx.fillStyle='#fffbea';
   for(let i=0;i<110;i++){ctx.beginPath();ctx.arc(48+Math.random()*760,48+Math.random()*582,Math.random()*3,0,7);ctx.fill()}
   ctx.beginPath();ctx.moveTo(42,594);ctx.bezierCurveTo(410,530,500,624,818,553);ctx.lineTo(818,649);ctx.lineTo(42,649);ctx.fill();
   ctx.drawImage(portrait,198,176,464,464);
   ctx.textAlign='center';
   function line(text,y,size,color){ctx.fillStyle=color;ctx.font='bold '+size+'px "KaiTi","STKaiti",serif';ctx.fillText(text,430,y,716)}
   line('✦   圣诞奇遇记   ✦',727,42,'#193f41');
   line((state.nick||'亲爱的朋友')+'，圣诞快乐！',814,52,'#a13229');
   line(state.done.snowman?'我的雪人 · '+state.done.snowman.name:'我在雪地里遇见了小镇的雪人',885,31,'#6f492d');
   line(state.done.gift?'我的礼物 · '+gifts[state.done.gift.i][0]:'愿你所到之处，灯火温暖。',944,31,'#6f492d');
   line('冬 日 来 信     /     '+count()+' 颗 星 光',1044,25,'#885b27');
   if(!host.isConnected)return;
   const url=c.toDataURL('image/png');
   host.innerHTML=`<img class="souvenir" alt="个人圣诞纪念卡" src="${url}">`;
   $('saveCard').innerHTML=`<small>手机上也可以长按图片保存</small><a download="圣诞奇遇记.png" class="action" href="${url}">下载纪念卡</a>`+button('cardBack','回到小镇','ghost');
   on('cardBack',()=>town());
 }catch{host.textContent='照片没有洗出来，请重试。';host.appendChild(document.createElement('br'));const b=document.createElement('button');b.className='ghost';b.textContent='重试';b.onclick=card;host.append(b)}
}

function reply(){
 const feelings=['真的很喜欢','有一点感动','圣诞快乐呀','送你一个拥抱','希望你也天天开心','雪人好可爱'];
 const data=draft||{feedback:[],message:'',nick:state.nick};
 page('给小镇回一封信',`<form id="reply">
 <input class="field" id="sender" aria-label="回信署名" maxlength="32" placeholder="署名（可匿名）" value="${escape(data.nick)}">
 ${feelings.map(t=>`<label class="choice"><input name="feedback" value="${t}" type="checkbox" ${data.feedback.includes(t)?'checked':''}>${t}</label>`).join('')}
 <textarea class="field" maxlength="1000" id="message" aria-label="回信" placeholder="我也有几句话想说……">${escape(data.message)}</textarea>
 ${wishText?`<label><input type="checkbox" id="share"> 附上我的愿望「${escape(wishText)}」</label>`:''}
 <label class="fine"><input type="checkbox" id="shareTrip"> 附上雪人名、礼物、收藏的信和收集进度</label>
 <small>${offline?'这是离线版，回信只保存到本机。':'寄出后，网站主人会在后台和通知邮件中读到你选填的内容。'}</small>
 <small id="status" role="status"></small>
 ${offline?button('saveDraft','下载回信','ghost'):'<button id="send" type="submit" class="action">寄出回信</button>'}</form>`,'post','圣诞邮局 · 寄件处');
 const form=$('reply'),sendButton=$('send'),status=$('status');
 const capture=()=>({
   nick:$('sender').value.trim(),message:$('message').value.trim(),
   feedback:new FormData(form).getAll('feedback'),wish:$('share')?.checked?wishText:''
 });
 form.oninput=()=>{draft=capture()};
 const validate=({feedback,wish,message})=>{
   if(feedback.length||wish||message)return true;
   toast('选择一种感受，或者写几句话吧。');return false;
 };
 if(offline)on('saveDraft',()=>{
   const d=capture();if(!validate(d))return;
   const t=['给圣诞小镇的回信',d.feedback.join(' · '),d.message,d.wish?'愿望：'+d.wish:'',$('shareTrip').checked?'雪人：'+state.done.snowman.name+'\n礼物：'+gifts[state.done.gift.i][0]+'\n'+letters[state.done.post.i][0]+'\n星光 '+count()+'/6，彩蛋 '+state.eggs.length+'/9':'','—— '+(d.nick||'匿名旅人')].filter(Boolean).join('\n\n');
   if(/MicroMessenger/i.test(navigator.userAgent)){
     const box=document.createElement('textarea');box.className='field';box.readOnly=true;box.value=t;
     status.textContent='请长按下面的文字复制，再发给朋友。';status.append(box);box.select();return;
   }
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='圣诞回信.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
 });
 form.onsubmit=e=>e.preventDefault();
 if(offline){
   if(/MicroMessenger/i.test(navigator.userAgent))$('saveDraft').textContent='生成可复制的回信';
   return;
 }
 if(!api){
   status.textContent='邮局配置加载失败，请检查网络后重试。';
   sendButton.textContent='重新加载配置';
   sendButton.type='button';
   sendButton.onclick=()=>{
     sendButton.disabled=true;
     const script=document.createElement('script');
     script.src='christmas/config.js?retry='+Date.now();
     script.onload=script.onerror=()=>{
       sendButton.disabled=false;
       api=(window.CHRISTMAS_API||'').trim();
       if(api){recordOpen();reply()}
     };
     document.head.append(script);
   };
   return;
 }
 // 查营业状态仅作为提示。真正寄信时云函数仍会核对收信开关。
 let attempted=false;
 send('christmasGetStatus').then(r=>{
   if(attempted||!form.isConnected)return;
   if(r.enabled===false){
     status.textContent='邮局暂时停止收信，稍后再来吧。';
     sendButton.disabled=true;
   }
 }).catch(()=>{
   if(!attempted)status.textContent='暂时查不到收信状态，可以直接尝试寄出。';
 });
 form.onsubmit=async e=>{
   e.preventDefault();
   if(busy||sendButton.disabled)return;
   const d=capture();if(!validate(d))return;
   const payload={nickname:d.nick,feedback:d.feedback,message:d.message,wish:d.wish};
   if($('shareTrip').checked)Object.assign(payload,{snowman:state.done.snowman.name,gift:gifts[state.done.gift.i][0],letter:letters[state.done.post.i][0],stars:count(),eggs:state.eggs.length});
   const fingerprint=JSON.stringify(payload);
   if(retry?.fingerprint!==fingerprint)retry={fingerprint,requestId:Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')};
   busy=true;attempted=true;
   for(const c of form.elements)c.disabled=true;
   status.textContent='小狐狸正在盖邮戳……';
   try{
     await send('christmasSubmit',{...payload,requestId:retry.requestId});
     draft=null;retry=null;
     if(paper.open&&form.isConnected){
       page('回信已送达','<p>小狐狸把信放进了网站主人的收件箱。<br>谢谢你，也祝你有一个温柔的夜晚。</p>'+button('return','回到小镇'),'post','圣诞邮局');
       on('return',close);
     }else toast('圣诞回信已送达');
   }catch(err){
     status.textContent=(err.name==='AbortError'||err instanceof TypeError||err instanceof SyntaxError?'暂时无法确认是否送达，请检查网络后重试。':err.message)+' 回信仍保留在本页。';
     sendButton.textContent='重新寄出';
   }
   finally{busy=false;for(const c of form.elements)c.disabled=false}
 };
}
})();
