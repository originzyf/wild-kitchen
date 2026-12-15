'use strict';
const $=id=>document.getElementById(id);
const drawings={
 bag:'<path d="M6 8V6a6 4 0 0 1 12 0v2M4 13H2v6a2 2 0 0 0 2 2h2m14-8h2v6a2 2 0 0 1-2 2h-2M9 4V2h6v2"/><rect x="5" y="6" width="14" height="16" rx="4"/><path d="M8 21v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6M10 9h4"/>',
 star:'<path d="m12 2.4 3.13 6.17 6.79 1.03-4.92 4.85 1.15 6.95L12 18.11 5.85 21.4 7 14.45 2.08 9.6l6.79-1.03L12 2.4Z"/>',
 help:'<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3 3 0 1 1 5 2.2c-1.55 1.2-2 1.66-2 2.4m0 3.5h.01"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16.4 16.4 4.8 4.8"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',
 sort:'<path d="M7 21V3m-4 4 4-4 4 4m6-4v18m-4-4 4 4 4-4"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M6 9q1.5 0 3 .8M6 13q1.5 0 3 .8m6-4q1.5-.8 3-.8m-3 4.8q1.5-.8 3-.8"/>',
 全部:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 肉食:'<path d="M9 16 6.5 18.5A2.5 2.5 0 0 1 2 17a2 2 0 0 1 2.5-2A2.2 2.2 0 0 1 7 12.5l1-1M14 16c3-1 8-3 8-7a7 7 0 0 0-12-5C5 9 7 18 14 16Z"/><path d="M14 6q2-1 4 1"/>',
 海鲜:'<path d="M3 7q3 1 4 4 8-10 15 1-7 11-15 1-1 3-4 4 2-5 0-10ZM12 7l-1-3 6 3m-5 10-1 3 6-3"/><circle cx="17" cy="11.5" r=".55"/>',
 素食:'<path d="M5 17C-1 5 13 7 21 3c1 14-7 19-14 16M3 22Q5 16 16 10"/>',
 蛋类:'<path d="M20 14a8 8 0 1 1-16 0C4 9 8 2 12 2s8 7 8 12Z"/><path d="M8 13q0-2 2-4"/>',
 甜点:'<path d="M5 14Q-1 11 5 8q1-4 5-3 4-5 6 1 4-1 4 4 4 4-4 4-2 3-5 0-3 3-6 0Zm0 0 2 7h10l2-7m-9 3 .3 4m3.7-4-.3 4"/>',
 饮品:'<path d="M5 7h14l-2 14H7Zm-1 0h16M13 7l2-5h4M6 12h12"/>',
 特殊:'<path d="m10 4 2.5 6L19 13l-6.5 2.5L10 22l-2.5-6.5L1 13l6.5-3ZM19 2v6m-3-3h6m-2 13v4m-2-2h4"/>'
};
const icon=(name,size=20)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`;
const shapes=[
'<path d="M12 21C8 18 1 13 1.4 7.8a5.7 5.7 0 0 1 10.6-2A5.7 5.7 0 0 1 22.6 8C23 13 16 18 12 21z" fill="#e86259" stroke="#a03832"/><path d="M4.4 8q.6-2.3 2.8-2.3" stroke="#ffd5b7" stroke-width="2"/>',
'<path d="M11 16 8 19c.2 3-4 4-4 1-3 0-3-4.5.3-4.5l3-3" fill="#ffefbf" stroke="#a56529"/><path d="M7 15c-3-3 2-10 6-12 6-3 12 4 8 10-3 4-11 6-14 2Z" fill="#e49a37" stroke="#99591e"/><path d="M11 9q2-4 6-3" stroke="#ffe0a6" stroke-width="2.3"/>',
'<path d="M12 5q4-4 7 1 4 1 3 6 2 5-3 6-3 5-7 1-5 4-8-1-5-2-2-7-1-4 3-5 3-5 7-1Z" fill="#b48bcb" stroke="#815793"/><path d="M12 5v14M5 6q-1 4 3 4m11-4q0 4-3 4M4 18q0-4 3-4m12 4q0-4-3-4M2 11h2m16 0h2" stroke="#815793" fill="none"/><path d="M7 7h.2m8-1h.2" stroke="#f4dbfa" stroke-width="2"/>'
];
const attrNames=['生命','饱食','理智'];
const symbol=i=>`<svg viewBox="0 0 24 24" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${shapes[i]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('legend').innerHTML=attrNames.map((a,i)=>`<span>${symbol(i)}${a}</span>`).join('');
const cats=['全部','肉食','海鲜','素食','蛋类','甜点','饮品','特殊'];
$('cats').innerHTML=cats.map((s,i)=>`<button data-cat="${i?s:''}" aria-pressed="${!i}">${icon(s)}${s}</button>`).join('');
const art={'怪物肉':83,'浆果':84,'蜂蜜':85,'鸟蛋':86,'胡萝卜':87,'冰':88,'树枝':89,'鱼':90};
const hot=['怪物肉','浆果','鸟蛋','蜂蜜','冰'];
$('hot').innerHTML='<span>常用食材</span>'+hot.map(s=>`<button data-quick="${s}" aria-pressed="false"><img alt="" src="food/${art[s]}.webp">${s==='冰'?'冰块':s}</button>`).join('');
const favKey='jkhy:favorite:v1';
let fav=new Set();
try {fav=new Set(JSON.parse(localStorage.getItem(favKey)||'[]'))}catch{}
let cat='', onlyFav=false, parsed=parseSearch(''), chefOpen=false, current=[], timer, currentDetail=0;
const input=$('q'), dialog=$('modal');
const escapeText=v=>String(v).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const valStr=n=>n==null?'—':(n>0?'+':'')+n;
function stats(d){
  if(d.values.every(v=>v===null))return '<div class="compact">'+({65:'皮弗娄牛饲料',66:'皮弗娄牛饲料',67:'尘蛾食物',72:'穿戴物品'})[d.id]+'</div>';
  return '<div class="stats">'+d.values.map((n,i)=>{
    const lab=attrNames[i]+(n==null?'未知':valStr(n));
    return `<span class="stat ${n<0?'neg':''}" title="${lab}" aria-label="${lab}">${symbol(i)}${valStr(n)}${d.id===46&&i===2?'⁺':''}</span>`
  }).join('')+'</div>'
}
function materials(items,match,active=false){
  return '<div class="ingredients">'+group(items).map(([key,n])=>{
    const label=key+(n>1?`<span class="amount">×${n}</span>`:'');
    const cls=match?.taken.includes(key)?'owned':'';
    return active?`<button data-item="${key}" class="${cls}" title="查找使用${key}的食谱">${label}</button>`:`<b class="${cls}">${label}</b>`
  }).join('<span class="plus">+</span>')+'</div>';
}
function gapText(match,d,option){
 if(!match)return '';
 if(match.missing.length)return '<div class="missing">还需　'+formula(match.missing)+'</div>';
 return '<div class="missing ready">'+(d.cat==='特殊'||d.id>69||option.kind==='~'?'所列用量已匹配':'材料已齐')+'</div>'
}
function starLabel(d){return (fav.has(d.id)?'取消收藏':'收藏')+d.name}
function badge(d,option){
 let value=({65:'饲料',66:'饲料',67:'饲料',68:'扣生命和理智',69:'失败示例',70:'旧赛季 · 五份原料',71:'旧赛季 · 五份原料',72:'旧版 · 装备'})[d.id]||'';
 if(option.kind==='~')value=value?value+' · 替换参考':'替换参考';
 if(d.id===63&&option.kind==='x')value='配方有分歧';
 if(d.id===46)value='另持续恢复 30 理智';
 if(d.id>72)value='大厨参考 · 手游待核实';
 return value?`<div class="flag ${[63,68,69].includes(d.id)?'caution':''}">${value}</div>`:''
}
function card({d,options,match}){
 const op=options[0];
 return `<article class="card"><div class="top"><img class="dish" src="food/${d.id}.webp" alt="" width="96" height="96" ${preferred.slice(0,6).includes(d.id)?'':'loading="lazy"'}>
 <div class="summary"><h3><button class="open" data-open="${d.id}">${d.name}</button></h3>${stats(d)}</div></div>
 <button class="star" aria-label="${starLabel(d)}" title="${starLabel(d)}" data-star="${d.id}" aria-pressed="${fav.has(d.id)}">${icon('star')}</button>
 ${materials(op.items,match)}${gapText(match,d,op)}${badge(d,op)}</article>`
}
function render(){
 parsed=parseSearch(input.value);
 const term=input.value.trim();
 if(location.protocol!=='file:'){try {const u=new URL(location.href);if(term)u.searchParams.set('q',term);else u.searchParams.delete('q');if(u.href!==location.href)history.replaceState(null,'',u)}catch{}}
 current=searchDishes(parsed,cat,onlyFav?fav:null,$('sort').value);
 const base=current.filter(r=>r.d.id<=72),chef=current.filter(r=>r.d.id>72);
 const title=onlyFav?'我的收藏':term?'匹配食谱':cat?cat+'食谱':'全部食谱';
 $('heading').textContent=title;
 $('count').textContent=base.length+' 道';
 $('clear').hidden=!input.value;
 $('favs').setAttribute('aria-pressed',String(onlyFav));
 $('cats').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.cat===cat)));
 $('hot').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(parsed.want.some(t=>t.key===btn.dataset.quick))));
 const context=[term?'“'+escapeText(term)+'”':'',cat,onlyFav&&term?'收藏':''].filter(Boolean);
 $('criteria').hidden=!context.length;
 $('criteria').innerHTML=context.length?`<span>${context.join(' · ')}${parsed.want.length?'　按输入份数计算还缺的材料':''}</span><button data-reset>清空筛选</button>`:'';
 $('cards').innerHTML=base.map(card).join('');
 $('empty').hidden=!!base.length;
 if(!base.length){
  const noFav=onlyFav&&fav.size===0;
  const main=noFav?'暂时还没有收藏':chef.length?'仅找到大厨参考配方':term?'没有匹配的食谱':'这个分类还没有收藏';
  const sub=noFav?'点食谱右上角的星星，就能在这里找到它。':chef.length?'下方列出了可供比对的配方，手游可用性待确认。':parsed.bad?'试试「怪物肉」「鸟蛋」或「火龙果派」，也可以从食材库选。':'试试减少食材份数、更换分类，或清空筛选。';
  $('empty').innerHTML=`<img src="mark.svg" alt=""><b>${main}</b><span>${sub}</span><div><button class="secondary" data-reset>查看全部</button>${noFav?'':'<button class="primary" data-pick>打开食材库</button>'}</div>`;
 }
 $('extra').innerHTML=chef.length?`<details ${chefOpen||!base.length||onlyFav?'open':''}><summary>大厨参考配方 · ${chef.length} 道（手游待核实）</summary><p>以下为端游大厨专属料理，手游是否开放尚未确认，未计入上方数量。</p><div class="cards">${chef.map(card).join('')}</div></details>`:'';
 $('extra').querySelector('details')?.addEventListener('toggle',e=>{if(e.target.isConnected&&base.length&&!onlyFav)chefOpen=e.target.open});
}
function toast(text){
 clearTimeout(timer);$('toast').textContent=text;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,1800)
}
function saveStar(id){
 fav.has(id)?fav.delete(id):fav.add(id);
 let kept=true;
 try{localStorage.setItem(favKey,JSON.stringify([...fav]))}catch{kept=false}
 if(!dialog.open)toast((fav.has(id)?'已收藏':'已取消收藏')+byID(id).name+(kept?'':'（仅本次有效）'))
 else if(!kept)$('favStorage').textContent='当前浏览器限制存储，收藏仅本次有效。';
 document.querySelectorAll('[data-star="'+id+'"]').forEach(b=>{
   b.setAttribute('aria-pressed',String(fav.has(id)));b.title=starLabel(byID(id));b.setAttribute('aria-label',b.title);
   if(b.id==='modalStar')b.innerHTML=icon('star')+(fav.has(id)?'已收藏':'收藏食谱')
 });
 if(onlyFav&&!dialog.open)render();
}
function setQuery(s){
 cat='';onlyFav=false;
 input.value=s;
 render();
 $('cats').scrollLeft=0;
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function jump(top=0){window.scrollTo({top:Math.max(0,top),behavior:reduced.matches?'instant':'smooth'})}
function showResults(){jump($('searchForm').getBoundingClientRect().top+window.scrollY-14)}
function resetAll(){setQuery('');if(window.scrollY>180)jump()}
function showDialog(title,html){
 $('modalContent').innerHTML=`<div class="dhead"><h2 id="dialogTitle">${title}</h2><button aria-label="关闭" class="close" data-close>${icon('x')}</button></div>${html}`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function help(){
 const intro=`<h3>手里有什么，就搜什么</h3><p>查一种食材会列出所有匹配的菜。用空格或加号分隔多种食材，例如「怪物肉 浆果×3」，只显示能一起入锅的搭配。默认每种一份。也可点食材库，重复点同一种就能加量。</p>
 <h3>看懂食谱</h3><div class="legend">${$('legend').innerHTML}</div><p>绿色标出已选材料，下一行列出还需补齐的用量。点开卡片能看其他做法，点材料可单独反查。星标收藏保存在当前浏览器。数值中的「—」表示未确认，理智后的上标加号表示有持续恢复。</p>
 <h3>下锅前再看一眼预览</h3><p>这里按已收录的投料示例和同类食材替换查找。标有「替换参考」的做法按食材类别推算，未逐一实测。不同版本、食材生熟和配方优先级会影响结果。插画仅用于辨认料理。</p>`;
 showDialog('使用说明','<div class="helpBody">'+intro+'</div>')
}
function detail(id){
 currentDetail=id;
 const r=current.find(r=>r.d.id===id), d=r.d;
 const standby=d.options.filter(o=>!r.options.includes(o));
 const special=id>=73?'以下为端游大厨配方参考，手游可用性待核实。':id>=70?'这是旧版内容，请先确认当前版本是否支持。':id>=65||[45,63,64].includes(id)?'请注意用途和负面效果。':'';
 showDialog(d.name,`<div class="detailHero"><img alt="" src="food/${id}.webp"><div>${stats(d)}<button id="modalStar" aria-label="${starLabel(d)}" aria-pressed="${fav.has(id)}" data-star="${id}">${icon('star')}${fav.has(id)?'已收藏':'收藏食谱'}</button><div id="favStorage" class="muted"></div></div></div>
 <div class="${special?'warning':'infoBox'}">${special?'<strong>'+special+'</strong><br>':''}${d.hint}</div>
 <div class="pickLine"><h3>${r.match?'匹配的做法':id===69?'失败示例':'投料搭配'}</h3><b>点食材可反查</b></div>
 <div id="ways"></div>
 ${standby.length?'<details id="other"><summary class="muted">查看不含当前组合的其他做法</summary><div id="moreWays"></div></details>':''}
 <div class="previewNote">食材替换可能改变成品，请以游戏内预览为准。</div>`);
 const labels={x:'','^':'旧版做法','+':'','~':'同类食材替换 · 待验证','!':'大厨参考 · 手游待核实'};
 function append(node,list,matching,start=0){
  const chunk=list.slice(start,start+5);
  node.insertAdjacentHTML('beforeend',chunk.map((o,j)=>{
    const m=matching&&r.match?covers(o.items,parsed.want):null;
    return `<div class="recipe"><div class="muted">方案 ${start+j+1}　${labels[o.kind]}</div>${materials(o.items,m,true)}${gapText(m,d,o)}</div>`
  }).join(''));
  if(list.length>start+5){
    const btn=document.createElement('button');
    btn.className='stretch secondary';btn.textContent='更多搭配（剩 '+(list.length-start-5)+' 组）';
    btn.onclick=()=>{btn.remove();append(node,list,matching,start+5)};
    node.append(btn)
  }
 }
 append($('ways'),r.options,true);
 if(standby.length)append($('moreWays'),standby,false)
}
let picks=[];
function picker(){
 picks=parsed.want.map(w=>w.key).filter(x=>allItems.includes(x));
 const html=`<p class="muted">点食材加入，再点可加量。在下方点已选食材可减一份。</p><input id="pickFind" aria-label="筛选食材" placeholder="找食材，如蜂蜜、胡萝卜" type="search" autocomplete="off"><div id="grouped"></div>
 <div class="pickFoot"><div id="pickedHint" class="muted"></div><div class="picks" id="picked"></div><div><button class="secondary" data-wipe>清空</button><button class="primary" id="applyPick">查看食谱</button></div></div>`;
 showDialog('食材库',html);
 $('pickFind').oninput=drawGroups;
 $('applyPick').onclick=()=>{dialog.close();setQuery(group(picks).map(([k,n])=>servingLabel(k,n)).join(' '));showResults()};
 drawGroups();drawPicks()
}
function drawGroups(){
 const t=$('pickFind').value.trim();
 const groups=pantryGroups.map(([title,items])=>{
  let choices=items.filter(key=>key.includes(t)||keysForNames[key]?.includes(t)||(Object.hasOwn(general,t)&&general[t].split(' ').includes(key)));
  if(!choices.length)return '';
  return `<div class="pickGroup"><h3>${title}</h3><div>${choices.map(x=>`<button data-add="${x}" aria-pressed="${picks.includes(x)}">${x}</button>`).join('')}</div></div>`
 }).join('');
 $('grouped').innerHTML=groups||'<p class="muted">没找到这项食材，试试其他名字。</p>';
}
function drawPicks(){
 $('picked').innerHTML=group(picks).map(([name,n])=>`<button data-drop="${name}" aria-label="减少一份${name}">${servingLabel(name,n)}${icon('x',15)}</button>`).join('');
 const count=searchDishes(parseSearch(picks.join(' '))).filter(r=>r.d.id<=72).length;
 $('pickedHint').textContent=picks.length+' 份已选 · 普通锅放 4 份，旧赛季饮品可选 5 份';
 $('applyPick').textContent=!picks.length?'查看全部':count?'查看 '+count+' 道食谱':'查看匹配情况';
 document.querySelectorAll('[data-add]').forEach(btn=>{btn.setAttribute('aria-pressed',String(picks.includes(btn.dataset.add)));btn.disabled=picks.length>=5});
}
$('searchForm').onsubmit=e=>{e.preventDefault();input.blur();render();showResults()};
input.addEventListener('input',()=>{cat='';onlyFav=false;$('cats').scrollLeft=0;render()});
$('clear').onclick=()=>{setQuery('');input.focus()};
$('pantryOpen').onclick=picker;
$('help').onclick=()=>help();
$('favs').onclick=()=>{onlyFav=!onlyFav;cat='';input.value='';$('cats').scrollLeft=0;render();if(onlyFav)showResults()};
$('sort').onchange=e=>{$('sortLabel').textContent=e.target.selectedOptions[0].textContent;render()};
$('toTop').onclick=()=>jump();
window.addEventListener('scroll',()=>{$('toTop').hidden=scrollY<520},{passive:true});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const a=b.dataset;
 if('star' in a)saveStar(+a.star);
 if('cat' in a){cat=a.cat;render();b.scrollIntoView({block:'nearest',inline:'nearest'})}
 if('quick' in a){setQuery(input.value===a.quick?'':a.quick);input.blur()}
 if('reset' in a)resetAll();
 if('pick' in a)picker();
 if('open' in a)detail(+a.open);
 if('close' in a)dialog.close();
 if('item' in a){dialog.close();setQuery(a.item);showResults()}
 if('add' in a&&picks.length<5){picks.push(a.add);drawPicks()}
 if('drop' in a){picks.splice(picks.indexOf(a.drop),1);drawPicks()}
 if('wipe' in a){picks=[];drawPicks()}
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{if(onlyFav&&currentDetail)render();currentDetail=0});
setQuery(new URLSearchParams(location.search).get('q')?.slice(0,70)||'');
