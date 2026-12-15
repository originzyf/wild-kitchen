'use strict';
const splitWords=s=>s.trim().split(/\s+/).filter(Boolean);
const batches=s=>s.split(' ').map(w=>{const [,name,n='1']=w.match(/^(.+?)(\d+)?$/u);return [name,+n]});
const expand=s=>batches(s).flatMap(([name,n])=>Array(n).fill(name));
function group(list) {
  const m=new Map();
  for (const key of list) m.set(key,(m.get(key)||0)+1);
  return [...m];
}
function servingLabel(key,n){return key+(n>1?'×'+n:'')}
function formula(list){return group(list).map(([key,n])=>servingLabel(key,n)).join(' + ')}
const recipeList=rawRecipes.split('\n').map((line,i)=>{
  const [name,cat,values,combis,hint,aliases='']=line.split('|');
  const options=combis.split(';').map(s=>({kind:s.match(/^[+^~!]/)?.[0]||'x',items:expand(s.replace(/^[+^~!]/,''))}));
  return {id:i+1,name,cat,values:splitWords(values).map(k=>k==='?'?null:+k),options,hint,aliases:splitWords(aliases)};
});
const byID=id=>recipeList[Number(id)-1];
const keysForNames={
  大肉:'肉块 生肉 兽肉 肉块儿 大块肉 鲜肉 猪肉',小肉:'小块肉 小肉块 兔肉 小兽肉 小鲜肉',怪物肉:'怪兽肉 怪肉 怪物的肉 蜘蛛肉 怪物肉块',
  鸟腿:'鸡腿 火鸡腿 禽腿',蛙腿:'青蛙腿 青蛙肉 蛙肉',考拉象鼻:'象鼻 大象鼻子 象鼻子',叶肉:'食人花肉 叶子肉 叶片肉',
  鸟蛋:'鸡蛋 禽蛋 普通蛋 普通鸟蛋',高脚鸟蛋:'高鸟蛋 高脚蛋 高脚鸟的蛋 大鸟蛋',带电的羊奶:'羊奶 电羊奶 带电羊奶 闪电羊奶',黄油:'牛油 奶油',
  鱼:'淡水鱼 淡水鱼肉 整鱼 河鱼',小鱼块:'鱼块 小块鱼肉 小鱼肉 小鱼',生鱼肉:'大鱼肉 生鱼片 大鱼块',鳗鱼:'鳗 鳝鱼',龙虾:'龙虾肉',冰鲷鱼:'冰鲷',海带叶:'海带 海带片',苔藓:'地衣 苔藓菜',藤壶:'藤壶肉',
  冰:'冰块 冰粒 碎冰',树枝:'木棍 小树枝 树棍 小木棍 枝条',浆果:'莓果 红浆果 浆果丛 浆果儿 浆果子',蜂蜜:'蜜糖 蜂糖 蜂蜜块',蜂王浆:'蜂皇浆 皇浆',
  胡萝卜:'萝卜 红萝卜 胡萝蔔 胡罗卜',土豆:'马铃薯 洋芋',番茄:'西红柿 番茄果',大蒜:'蒜 蒜头',洋葱:'圆葱',辣椒:'红辣椒',芦笋:'芦荀',玉米:'玉米棒 玉米棒子 苞米',竹笋:'春笋 笋',
  蝴蝶翅膀:'蝴蝶 蝴蝶翅 蝶翼 蝴蝶翼',必忘我:'勿忘我 必忘我花 勿忘我花',曼德拉草:'曼草 曼陀罗 曼德拉',洞穴香蕉:'香蕉 地下香蕉 洞窟香蕉',桦木果:'桦栗果 白桦果 桦木坚果 橡果 栗子 白桦坚果',烤桦木果:'烤桦栗果 烤白桦坚果 熟桦木果 烤坚果',
  红蘑菇:'红菇 红蘑 采摘的红蘑菇',绿蘑菇:'绿菇 绿蘑 采摘的绿蘑菇',蓝蘑菇:'蓝菇 蓝蘑 采摘的蓝蘑菇',月亮蘑菇:'月蘑菇 月菇 月亮菇',熟月亮蘑菇:'烤月亮蘑菇 熟月亮菇',烤绿蘑菇:'熟绿蘑菇 烤绿菇',
  仙人掌肉:'仙人掌块 仙人掌片',鼹鼠:'地鼠',恶魔燃料:'噩梦燃料 梦魇燃料',尘土块:'尘土 泥土块',骨头碎片:'骨片 骨头 骨头碎块',饮用水:'水 清水',伏特羊角:'电羊角 闪电羊角',发光浆果:'荧光果'
};
const aliasMap=new Map(Object.entries(keysForNames).flatMap(([name,s])=>splitWords(s).map(a=>[a,name])));
const pantryGroups=[
  ['肉类与蛋奶','怪物肉 大肉 小肉 鸟腿 蛙腿 叶肉 考拉象鼻 鸟蛋 高脚鸟蛋 黄油 带电的羊奶'],
  ['鱼类与海产','鱼 小鱼块 生鱼肉 冰鲷鱼 鳗鱼 龙虾 藤壶 海带叶 苔藓'],
  ['蔬菜与菌菇','胡萝卜 土豆 番茄 玉米 南瓜 茄子 洋葱 大蒜 芦笋 辣椒 竹笋 仙人掌肉 红蘑菇 绿蘑菇 蓝蘑菇 月亮蘑菇 熟月亮蘑菇 烤绿蘑菇'],
  ['水果与坚果','浆果 火龙果 无花果 石榴 西瓜 洞穴香蕉 榴莲 桦木果 烤桦木果'],
  ['填料与其他','树枝 冰 蜂蜜 蜂王浆 蝴蝶翅膀 曼德拉草 仙人掌花 必忘我 鼹鼠 骨头碎片 尘土块 恶魔燃料 饮用水 裸露鼻孔'],
  ['大厨参考食材','发光浆果 小发光浆果 伏特羊角']
].map(([group,val])=>[group,splitWords(val)]);
const allItems=pantryGroups.flatMap(row=>row[1]);
const general={
  肉:'大肉 怪物肉 小肉 鸟腿 蛙腿 叶肉 考拉象鼻',鱼:'鱼 小鱼块 生鱼肉 冰鲷鱼 鳗鱼',蛋:'鸟蛋 高脚鸟蛋',奶:'黄油 带电的羊奶',
  蔬菜:pantryGroups[2][1].join(' '),水果:'浆果 火龙果 无花果 石榴 西瓜 洞穴香蕉 榴莲',蘑菇:pantryGroups[2][1].filter(x=>x.includes('蘑菇')).join(' '),
  仙人掌:'仙人掌肉 仙人掌花',海鲜:'鳗鱼 冰鲷鱼 小鱼块 生鱼肉 鱼 藤壶 龙虾'
};
for(const [k,v] of Object.entries({鱼肉:'鱼',肉类:'肉',海鱼:'鱼',鱼类:'鱼',蔬菜类:'蔬菜',果类:'水果',蛋类:'蛋',奶制品:'奶',菌菇:'蘑菇',菇:'蘑菇',水果类:'水果'})) general[k]=general[v];

// 只从适合该菜的一小组同类食材展开替换，保留示例本身的优先级。
const mainMeats=splitWords('怪物肉 大肉 小肉 鸟腿 蛙腿');
const veg=splitWords('胡萝卜 番茄 玉米 南瓜 茄子 洋葱 大蒜 土豆 芦笋 仙人掌肉');
const mushrooms=splitWords('红蘑菇 绿蘑菇 蓝蘑菇 烤绿蘑菇');
const vegetables=[...veg,...mushrooms];
const fish=['鱼','小鱼块','生鱼肉','鳗鱼'];
const fill=['浆果','胡萝卜','冰'];
const seen=new Map();
function signature(items){return [...items].sort().join(',')}
for (const d of recipeList.slice(0,72)) for (const o of d.options) seen.set(signature(o.items),d.id);
function variants(id,...slots){
  const rec=byID(id);
  const visit=(n,a)=>{
    if(n===slots.length){
      const k=signature(a);
      if(seen.has(k))return;
      rec.options.push({kind:'~',items:a});
      seen.set(k,id);
      return;
    }
    for (const x of [slots[n]].flat()) visit(n+1,a.concat(x));
  };
  visit(0,[]);
}
for (const meat of mainMeats) {
  variants(1,meat,'浆果','浆果',['冰',...vegetables.filter(v=>!['茄子','芦笋'].includes(v)),'石榴','西瓜']);
  variants(1,meat,'浆果','冰',['胡萝卜',...mushrooms]);
  variants(1,meat,'胡萝卜','胡萝卜',['浆果','冰','胡萝卜']);
  if(meat==='小肉') continue;
  variants(1,meat,'冰','冰',fill);
}
variants(3,'鸟蛋',mainMeats.filter(m=>m!=='蛙腿'),vegetables,fill);
variants(4,'蝴蝶翅膀',vegetables,'树枝','树枝');
variants(5,fish,'树枝','浆果',['浆果','胡萝卜','冰']);
variants(6,mainMeats.filter(m=>m!=='蛙腿'),'树枝','浆果',['浆果','胡萝卜','冰']);
variants(8,'鸟蛋',veg.filter(v=>v!=='土豆'),'树枝','树枝');
variants(9,'大肉','大肉',['大肉','怪物肉'],[...fill,'番茄','玉米','土豆','南瓜']);
variants(10,'蜂蜜','大肉',['大肉','怪物肉'],fill);
variants(11,'鸟蛋','鸟蛋',['大肉','怪物肉'],['小肉','蛙腿','鸟腿']);
variants(12,'鸟腿','鸟腿',['大肉','小肉','怪物肉'],['浆果',...veg]);
variants(13,'蜂蜜',mainMeats,'浆果',fill);
variants(14,'小肉','冰','冰',['胡萝卜','番茄','玉米','土豆','南瓜']);
for(const v of veg){
  variants(15,'高脚鸟蛋',v,v,v);
  variants(15,'高脚鸟蛋','胡萝卜','胡萝卜',v);
  variants(23,'叶肉',v,v,v);
  variants(23,'叶肉','胡萝卜','胡萝卜',v);
  variants(34,'藤壶','藤壶',v,v);
  variants(37,'无花果',v,v,'树枝');
  variants(61,'叶肉','洋葱',v,v);
}
variants(16,['大肉','怪物肉'],'小肉','胡萝卜',[...veg,...mushrooms,'辣椒']);
variants(19,vegetables.filter(v=>v!=='茄子'),'浆果','浆果','浆果');
variants(21,'仙人掌花','红蘑菇','红蘑菇',vegetables);
variants(22,'茄子',veg,'树枝','树枝');
variants(24,'土豆','土豆','大蒜',['番茄','玉米','南瓜']);
variants(25,['大肉','怪物肉'],'生鱼肉','小鱼块','小鱼块');
variants(25,'大肉','小鱼块','小鱼块','小鱼块');
variants(26,'生鱼肉','生鱼肉','生鱼肉','生鱼肉');
variants(31,'海带叶','海带叶',fish,fish);
variants(32,fish,'玉米','树枝','树枝');
variants(33,'藤壶',vegetables.filter(x=>x!=='玉米'),'树枝','树枝');
variants(38,'无花果','树枝',['怪物肉','大肉'],'浆果');
variants(42,['带电的羊奶','黄油'],'蜂蜜','冰',['浆果','冰','蜂蜜']);
variants(48,['番茄','芦笋'],'胡萝卜',vegetables,'冰');
variants(57,'蛙腿',vegetables,'树枝','树枝');
variants(63,'辣椒',['小肉','怪物肉','大肉'],'浆果','浆果');
const preferred=[1,3,9,17,11,10,4,2,25,6,7,8,12,13,14,15,16,18,24,45,42];
const ordered=[...preferred,...recipeList.map(x=>x.id).filter(id=>!preferred.includes(id))].map(byID);

function parseSearch(raw){
  const tokens=raw.normalize('NFKC').trim().replace(/\s*([xX*×])\s*(\d+)/g,'$2').split(/[，,、+＋\s/;；|。]+/u).filter(Boolean);
  const want=[];
  for (const token of tokens) {
    let word=token.replace(/^(?:\d+)(?:个|份|块|根|颗|枚|只)?|(?:\d+)(?:个|份|块|根|颗|枚|只)?$/gu,'');
    const n=Number(token.match(/\d+/)?.[0]||1);
    if(!word||n<1||n>5)return {want:[],dish:'',bad:true};
    const key=aliasMap.get(word)||word;
    const found=Object.hasOwn(general,key)?splitWords(general[key]):allItems.includes(key)?[key]:allItems.filter(x=>x.includes(key));
    if (tokens.length===1 && !general[key]&&!allItems.includes(key)&&recipeList.some(d=>[d.name,...d.aliases].some(x=>x.includes(word)))) {
      return {want:[],dish:word,fuzzy:found.length?found:null};
    }
    if(!found.length)return {want:[],dish:'',bad:true};
    for(let i=0;i<n;i++) want.push({key,found});
    if(want.length>5)return {want:[],dish:'',bad:true};
  }
  return {want:want.sort((a,b)=>a.found.length-b.found.length),dish:''};
}
// 一份原料只能占用一格，避免“鱼 小鱼块”把同一格匹配两次。
function covers(items,request) {
  const used=new Set();
  const visit=n=>{
    if (n===request.length)return true;
    for(let i=0;i<items.length;i++){
      if(used.has(i)||!request[n].found.includes(items[i])) continue;
      used.add(i);
      if(visit(n+1))return true;
      used.delete(i);
    }
    return false;
  };
  if(!visit(0))return null;
  return {taken:items.filter((_,i)=>used.has(i)),missing:items.filter((_,i)=>!used.has(i))};
}
function findMatches(d,q) {
  if(q.bad)return [];
  if(q.dish && ![d.name,...d.aliases].some(name=>name.includes(q.dish))){
    if(!q.fuzzy)return [];
    return d.options.filter(o=>o.items.some(x=>q.fuzzy.includes(x)));
  }
  if(!q.want.length)return d.options;
  return d.options.filter(o=>covers(o.items,q.want));
}
function searchDishes(q,cat='',fav=null,sort='default'){
  const out=[];
  for (const d of ordered){
    if((cat&&d.cat!==cat)||(fav&&!fav.has(d.id)))continue;
    const options=findMatches(d,q);
    if(options.length)out.push({d,options,match:q.want.length?covers(options[0].items,q.want):null});
  }
  if (sort!=='default')out.sort((a,b)=>(b.d.values[+sort]??-Infinity)-(a.d.values[+sort]??-Infinity));
  else if(q.dish)out.sort((a,b)=>Number([b.d.name,...b.d.aliases].includes(q.dish))-Number([a.d.name,...a.d.aliases].includes(q.dish)));
  else if(q.want.length)out.sort((a,b)=>(a.d.cat==='特殊')-(b.d.cat==='特殊')||Number(a.options[0].kind==='~')-Number(b.options[0].kind==='~'));
  return out;
}
