(()=>{
'use strict';
const $=id=>document.getElementById(id),{esc}=Art;
const chapters=[
[101,'遗传与疾病',1,'遗传基础'],[102,'人类基因组',5],
[103,'DNA 复制与修复',6,'遗传信息的传递'],[104,'转录与 RNA 加工',19],[105,'蛋白质翻译',33],[106,'基因表达调控',44],
[107,'人类胚胎早期发育',59,'胚胎发育'],
[108,'染色体与染色体病',74,'医学遗传学'],[109,'单基因遗传',98],[110,'多基因遗传',114],[111,'群体遗传',119],[113,'线粒体遗传',128],[115,'表观遗传',134],[114,'肿瘤遗传',144],[116,'临床遗传',152]];
const lessons=chapters.flatMap(([num])=>catalogue.filter(l=>l.ch===num)),first=lessons.find(l=>l.id==='dna-fork')||lessons[0];
const read=(k,def)=>{try{return JSON.parse(localStorage.getItem('ga1.'+k))??def}catch{return def}},store=(k,v)=>{try{localStorage.setItem('ga1.'+k,JSON.stringify(v))}catch{}};
const fav=new Set(read('fav',[])),done=new Set(read('done',[]));
let sec,m=0,tab='all',t=0,n=0,steps,playing=false,frame=0,last=0,step=-1,toastTimer,waitTimer;
const small=()=>matchMedia('(max-width:960px)').matches;
$('totals').textContent=chapters.length+' 章 · '+lessons.length+' 节';
const contents=()=>window.ATLAS_PAGES;
$('chapters').innerHTML='<option value="">快速跳到章节</option>'+chapters.map(([k,name],i)=>'<option value="'+k+'">'+String(i+1).padStart(2,'0')+'　'+name+'</option>').join('');
$('chapters').onchange=()=>{let k=+$('chapters').value;if(!k)return;$('filter').value='';tab='all';document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x.dataset.tab===tab));$('list').querySelectorAll('details').forEach(x=>x.open=false);go(lessons.find(l=>l.ch===k));$('chapters').value=''};
function notify(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,2100)}
function updateMarks(){
$('progress').textContent=lessons.filter(l=>done.has(l.id)).length+' / '+lessons.length+' 已学';
$('fill').style.width=(lessons.filter(l=>done.has(l.id)).length/lessons.length*100)+'%';
$('star').setAttribute('aria-pressed',fav.has(sec.id));$('done').setAttribute('aria-pressed',done.has(sec.id));$('done').textContent=done.has(sec.id)?'✓ 已学完':'标记已学';
$('list').querySelectorAll('[data-id]').forEach(el=>{el.classList.toggle('finished',done.has(el.dataset.id));el.classList.toggle('active',el.dataset.id===sec.id);if(el.dataset.id===sec.id)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
}
function filterKey(s){return s.toLowerCase().replace(/[\s′’'·–—-]/g,'')}
function renderList(locate=false){
let s='',head='',q=filterKey($('filter').value),was=$('list').scrollTop;
let opened=new Set(Array.from($('list').querySelectorAll('details[open]'),d=>+d.dataset.ch));
for(let [num,name,,label] of chapters){
 if(label)head=label;
 let arr=lessons.filter(l=>l.ch===num&&(tab==='all'||(tab==='fav'?fav.has(l.id):!done.has(l.id)))&&(!q||filterKey([num,name,l.code,l.title,l.question,l.note,l.keys,l.modes,l.steps,JSON.stringify(l.variants||[])].join(' ')).includes(q)));
 if(!arr.length)continue;
 if(head){s+='<h3>'+head+'</h3>';head=''}
 s+='<details data-ch="'+num+'" '+(q||tab==='fav'||num===sec.ch||opened.has(num)?'open':'')+'><summary><em>'+num+'</em>'+name+'<small>'+arr.length+'</small></summary>'+arr.map(l=>'<button data-id="'+l.id+'" title="'+esc(l.code+' · '+l.title)+'">'+esc(l.title)+'</button>').join('')+'</details>';
}
$('list').innerHTML=s||'<div class="empty">'+(q?'没有匹配的动画，试试更短的关键词。':tab==='fav'?'点击动画标题右侧的书签收藏。':'所有章节已学完。')+'</div>';
updateMarks();$('list').scrollTop=locate?was:0;
let el=$('list').querySelector('.active');if(el&&locate){let r=el.getBoundingClientRect(),a=$('list').getBoundingClientRect();if(r.bottom>a.bottom||r.top<a.top)$('list').scrollTop+=r.top-a.top-100}
}
function mark(){done.add(sec.id);store('done',[...done]);if(tab==='todo')renderList(true);else updateMarks()}
function pause(){playing=false;cancelAnimationFrame(frame);clearTimeout(waitTimer);last=0;transport()}
function transport(){
 $('play').innerHTML=playing?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" style="stroke-width:4"/></svg>暂停':'<svg viewBox="0 0 24 24"><path d="M6 4v16l14-8Z" style="fill:currentColor;stroke:none"/></svg>'+(t>=n?'重播':'播放');
}
function seconds(x){return Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')}
function draw(){
 const i=Math.min(n-1,Math.floor(t));$('scene').innerHTML=sec.draw(t,m);
 if(i!==step){
 step=i;$('stepNo').textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');$('caption').textContent=steps[i][0];$('explanation').textContent=steps[i][1];
 [...$('steps').children].forEach((b,k)=>b.classList.toggle('now',k===i));
 let el=$('steps').children[i];if(el)$('steps').scrollLeft=el.offsetLeft-$('steps').children[0].offsetLeft-($('steps').clientWidth-el.offsetWidth)/2;
 }
 $('range').value=t;$('range').style.setProperty('--pct',(100*t/n)+'%');$('time').textContent=seconds(t*5)+' / '+seconds(n*5);$('prev').disabled=t<.001;$('next').disabled=t>=n;
}
function tick(now){
 if(!playing)return;
 if(last)t=Math.min(n,t+Math.min(100,now-last)/5000*Number($('speed').value));last=now;draw();
 if(t>=n){pause();mark();if($('auto').checked&&lessons.indexOf(sec)<lessons.length-1)waitTimer=setTimeout(()=>relative(1,true),1050)}
 else frame=requestAnimationFrame(tick);
}
function play(){if(sec.embed)return;pause();if(t>=n)t=0;playing=true;transport();frame=requestAnimationFrame(tick)}
function seek(x){pause();t=Math.max(0,Math.min(n,x));draw();transport()}
function jump(delta){if(sec.embed)return;const i=Math.min(n-1,Math.floor(t));seek(delta<0?(i>0?i-.015:0):i>=n-2?n:i+1.985)}
function setMode(k){
 pause();m=k;step=-1;t=0;steps=sec.variants?.[m]?.steps||sec.steps;n=steps.length;$('range').max=n;$('regular').classList.toggle('hasModes',!!sec.modes?.length);
 $('choices').innerHTML=(sec.modes||[]).map((s,i)=>'<button aria-pressed="'+(i===m)+'" data-mode="'+i+'">'+esc(s)+'</button>').join('');
 $('steps').innerHTML=steps.map(([title],i)=>'<button data-step="'+i+'">'+esc(title)+'</button>').join('');
 $('ticks').innerHTML=steps.slice(1).map((_,i)=>'<i style="left:'+100*(i+1)/n+'%"></i>').join('');
 $('note').innerHTML='<b>记住这一点</b>'+esc(sec.variants?.[m]?.note||sec.note);draw();transport();
}
function openLesson(item,mode=0,run=false){
 if(!item)return;pause();sec=item;store('last',sec.id);document.body.classList.remove('drawer');
 const [,name,page]=chapters.find(c=>c[0]===sec.ch);
 $('title').textContent=sec.title;$('crumb').textContent=name+'　/　'+sec.code+'　·　章首 p.'+page;$('question').textContent=sec.question;
 document.title=sec.title+' · 遗传与胚胎动画图谱';
 $('regular').hidden=!!sec.embed;$('original').hidden=!sec.embed;$('print').hidden=!!sec.embed;$('paper').innerHTML='';$('note').hidden=!!sec.embed;
 $('embedded').replaceChildren();$('scene').parentNode.parentNode.classList.remove('zoom');$('zoom').textContent='放大';$('scroll').scrollLeft=0;
 if(sec.embed){m=0;let f=document.createElement('iframe');f.title=sec.title;f.allowFullscreen=true;if(contents()){let page=contents()[sec.embed.split('#')[0]];f.srcdoc=sec.id==='trp'?page.replace('const firstCopy=',"if(!location.hash)location.hash='trp';const firstCopy="):page}else f.src=sec.embed;$('embedded').append(f)}
 else{$('scene').setAttribute('aria-label',sec.question);setMode(sec.modes?.[mode]?mode:0)}
 for(const [k,d] of [['back',-1],['forward',1]]){const target=lessons[lessons.indexOf(sec)+d];$(k).disabled=!target;$(k).textContent=target?(d<0?'‹  ':'')+target.title+(d>0?'  ›':''):d<0?'第一节':'最后一节'}
 renderList(true);window.scrollTo(0,0);$('main').scrollTop=0;if(run&&!sec.embed)play()
}
function url(item=sec,k=m){return '#'+item.id+(k?'~'+k:'')}
function go(item,run=false){if(!item)return;try{history.pushState(null,'',url(item,0))}catch{}openLesson(item,0,run)}
function relative(d,run=false){go(lessons[lessons.indexOf(sec)+d],run)}
function route(){let [id,k]=location.hash.slice(1).split('~');openLesson(lessons.find(l=>l.id===(id||read('last','')))||first,Number(k)||0)}
window.addEventListener('hashchange',route);
$('list').onclick=e=>{let btn=e.target.closest('[data-id]');if(btn)go(lessons.find(l=>l.id===btn.dataset.id))};
$('filter').oninput=()=>renderList();
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));renderList()});
$('menu').onclick=()=>document.body.classList.toggle(small()?'drawer':'hideNav');
$('shade').onclick=$('close').onclick=()=>document.body.classList.remove('drawer');
$('star').onclick=()=>{if(fav.has(sec.id))fav.delete(sec.id);else fav.add(sec.id);store('fav',[...fav]);renderList(true);notify(fav.has(sec.id)?'已加入收藏':'已取消收藏')};
$('done').onclick=()=>{if(done.has(sec.id)){done.delete(sec.id);store('done',[...done]);renderList(true)}else mark()};
$('back').onclick=()=>relative(-1);$('forward').onclick=()=>relative(1);
$('special').onclick=()=>go(lessons.find(l=>l.id==='lac'));$('paired').onclick=()=>go(lessons.find(l=>l.id==='translation'));
$('play').onclick=()=>playing?pause():play();$('range').oninput=()=>seek(+$('range').value);
$('steps').onclick=e=>{let i=e.target.dataset.step;if(i!=null)seek(+i+.985)};
$('choices').onclick=e=>{let i=e.target.dataset.mode;if(i==null)return;let run=playing;setMode(+i);try{history.replaceState(null,'',url())}catch{}if(run)play()};
$('prev').onclick=()=>jump(-1);$('next').onclick=()=>jump(1);$('replay').onclick=()=>{t=0;play()};
$('speed').value=read('speed','1');$('speed').onchange=()=>store('speed',$('speed').value);
$('focus').onclick=()=>{document.body.classList.toggle('focus');$('main').scrollTop=0};
$('zoom').onclick=()=>{let z=$('scroll').parentNode.classList.toggle('zoom');$('zoom').textContent=z?'还原':'放大';$('scroll').scrollLeft=($('scene').clientWidth-$('scroll').clientWidth)/2};
$('link').onclick=async()=>{let value=(location.protocol==='file:'?'https://veritas123-s.github.io/genetics/':location.href.split('#')[0])+url();try{await navigator.clipboard.writeText(value);notify('已复制本节链接')}catch{prompt('本节链接',value)}};
$('help').onclick=$('more').onclick=()=>{pause();$('guide').showModal()};document.querySelectorAll('dialog a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
$('pop').onclick=()=>{if(!contents())return window.open(sec.embed,'_blank','noopener');let html=contents()[sec.embed.split('#')[0]],u=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));window.open(u+(sec.id==='trp'?'#trp':''),'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(u),60000)};
if(location.protocol==='file:'){
 $('save').textContent=contents()?'已离线':'打开离线版';
}
$('save').onclick=()=>{
 if(location.protocol==='file:'){
   if(contents())notify('已是完整离线版，复制当前 HTML 文件即可保留。');
   else location.href='genetics-offline.html'+url();
   return
 }
 let a=document.createElement('a');a.href=contents()?location.href.split('#')[0]:'genetics-offline.html';a.download='遗传与胚胎发育_全程动画.html';a.click()};
function printSheet(){
 if(sec.embed)return;pause();$('paper').innerHTML=steps.map(([title,desc],i)=>'<article><small>'+esc(sec.code+'　'+sec.title+'　'+(sec.modes?.[m]||''))+'</small><h3>'+(i+1)+' · '+esc(title)+'</h3><svg viewBox="0 0 960 480">'+sec.draw(i+.995,m)+'</svg><p>'+esc(desc)+'</p></article>').join('')
}
$('print').onclick=()=>{printSheet();window.print()};window.addEventListener('beforeprint',printSheet);window.addEventListener('afterprint',()=>$('paper').replaceChildren());
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){document.body.classList.remove('drawer','focus');return}
 if(e.ctrlKey||e.altKey||e.metaKey||$('guide').open||sec.embed||e.target.matches('input,select,textarea'))return;
 if(e.code==='Space'&&(!e.target.matches('button')||e.target.closest('#steps,.transport,#choices'))){e.preventDefault();$('play').click()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(e.key==='ArrowLeft'?-1:1)}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});route();
})();
