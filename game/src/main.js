import {CARDS,cardById,RELICS,POTIONS,ARCHETYPES,ACTS} from './cards.js';
import {ENEMIES,BOSSES,ELITES} from './enemies.js';
import {makeMap} from './map.js';
import {render} from './render.js';
import {sfx} from './audio.js';

const cv=document.getElementById('game'),ctx=cv.getContext('2d');
let seed=Date.now()%100000;
const params=new URLSearchParams(location.search);
if(params.get('seed'))seed=+params.get('seed');
let s=seed; const rng=()=>{s=(Math.imul(s,1103515245)+12345)>>>0;return s/4294967296;};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.floor(rng()*a.length)];

export const G={screen:'title',hits:[],floaters:[],shake:0,msg:'',best:+(localStorage.getItem('wayang-best')||0),
  wins:+(localStorage.getItem('wayang-wins')||0),nemesis:localStorage.getItem('wayang-nemesis')||''};
let uid=1;
const inst=id=>({uid:uid++,id,up:false});
const hasRelic=id=>G.relics.some(r=>r.id===id);

function newRun(arch){
  G.arch=arch;G.maxHp=arch.hp;G.hp=arch.hp;G.gold=60;G.floor=-1;G.cur=null;
  G.deck=arch.deck.map(inst);G.relics=[];G.potions=[POTIONS[0]];G.map=makeMap(rng);
  G.screen='map';G.msg='Choose your path up the kelir. The Gunungan waits at floor 15.';
}
function startCombat(kind){
  const f=G.floor;
  let foes=[];
  if(kind==='boss')foes=[BOSSES[Math.floor(rng()*BOSSES.length)]];
  else if(kind==='elite')foes=[ENEMIES.find(e=>e.id===pick(ELITES))];
  else{const n=f<2?1:(rng()<.55?2:3);for(let i=0;i<n;i++)foes.push(pick(ENEMIES.slice(0,4+Math.min(8,f))));}
  G.enemies=foes.map(e=>({def:e,hp:Math.round(e.hp*(kind==='elite'?1.35:1)*(1+f*.045)),maxHp:0,block:0,
    weak:hasRelic('mask')?1:0,vuln:0,poison:0,str:0,turn:Math.floor(rng()*e.intents.length),flash:0,
    name:(G.nemesis===e.name?'★ ':'')+e.name}));
  G.enemies.forEach(e=>e.maxHp=e.hp);
  G.drawPile=shuffle(G.deck.map(c=>({...c})));G.hand=[];G.discard=[];G.exhaustPile=[];
  G.block=hasRelic('gong')?6:0;G.str=hasRelic('keris')?1:0;G.chain=0;G.chainNext=0;G.turn=1;
  G.energy=3+(hasRelic('drum')?1:0);G.selected=null;G.kind=kind;G.screen='combat';
  draw(5);G.msg=kind==='boss'?'The Gunungan rises. End the lakon!':'Play cards in Lakon order: Opener → War → Closer.';
  sfx.gong();
}
function draw(n){for(let i=0;i<n;i++){if(!G.drawPile.length){G.drawPile=shuffle(G.discard);G.discard=[];}
  if(G.drawPile.length&&G.hand.length<10)G.hand.push(G.drawPile.pop());}}
function floater(x,y,text,color){G.floaters.push({x,y,text,color,t:0});}
function damageEnemy(e,amount){
  if(e.vuln>0)amount=Math.round(amount*1.5);
  const blocked=Math.min(e.block,amount);e.block-=blocked;amount-=blocked;
  e.hp-=amount;e.flash=8;floater(e.x||800,(e.y||300)-90,'-'+amount,'#ffd166');sfx.hit();
  if(e.hp<=0)floater(e.x||800,(e.y||300)-130,'SLAIN','#ff5964');
}
function playCard(handIdx,target){
  const c=G.hand[handIdx];if(!c)return false;
  const def=cardById(c.id);
  if(def.cost>G.energy){G.msg='Not enough energy!';return false;}
  if(def.target==='enemy'&&!target){G.selected=handIdx;G.msg='Choose a target for '+def.name;return false;}
  G.energy-=def.cost;G.hand.splice(handIdx,1);G.selected=null;
  // Lakon Chain
  let mult=1;
  if(def.act===G.chainNext){G.chain++;mult=1+(hasRelic('saron')?.5:.25)*G.chain;
    G.chainNext=(def.act+1)%3;sfx.chain(G.chain);
    floater(640,150,'LAKON CHAIN ×'+G.chain+'  ('+ACTS[def.act]+')','#ffe66d');}
  else{G.chain=0;G.chainNext=(def.act+1)%3;}
  const up=c.up?1.5:1;
  const targets=def.all?G.enemies.filter(e=>e.hp>0):(target?[target]:[]);
  if(def.dmg)for(const e of targets)for(let h=0;h<(def.hits||1);h++)
    damageEnemy(e,Math.round((def.dmg*up+G.str)*mult));
  for(const e of targets){
    if(def.weak)e.weak+=def.weak+(c.up?1:0);
    if(def.vuln)e.vuln+=def.vuln+(c.up?1:0);
    if(def.poison)e.poison+=def.poison+(c.up?2:0);
  }
  if(def.block){G.block+=Math.round(def.block*up*mult);sfx.block();}
  if(def.str)G.str+=def.str+(c.up?1:0);
  if(def.energy)G.energy+=def.energy;
  if(def.heal)G.hp=Math.min(G.maxHp,G.hp+Math.round(def.heal*up));
  if(def.selfDmg)G.hp-=def.selfDmg;
  if(def.draw)draw(def.draw+(c.up?1:0));
  if(hasRelic('lamp')&&!G.lampUsed){G.lampUsed=true;draw(1);}
  (def.exhaust?G.exhaustPile:G.discard).push(c);
  sfx.card();checkCombatEnd();return true;
}
function checkCombatEnd(){
  if(G.hp<=0){G.screen='over';const killer=G.enemies.find(e=>e.hp>0);
    if(killer){localStorage.setItem('wayang-nemesis',killer.def.name);}
    saveBest();return;}
  if(G.enemies.every(e=>e.hp<=0)){
    if(G.kind==='boss'){G.screen='victory';G.wins++;localStorage.setItem('wayang-wins',G.wins);saveBest();sfx.gong();return;}
    if(hasRelic('batik'))G.hp=Math.min(G.maxHp,G.hp+4);
    let gold=Math.round((G.kind==='elite'?45:18+rng()*14)*(hasRelic('coin')?1.25:1));
    G.gold+=gold;G.rewardGold=gold;
    const pool=CARDS.filter(c=>c.rarity!=='starter');
    G.reward=shuffle([...pool]).slice(0,hasRelic('scroll')?4:3);
    G.rewardRelic=G.kind==='elite'?pick(RELICS.filter(r=>!G.relics.includes(r)))||null:null;
    if(rng()<.35&&G.potions.length<3)G.potions.push(pick(POTIONS));
    G.screen='reward';sfx.coin();
  }
}
function saveBest(){const f=G.floor+1;if(f>G.best){G.best=f;localStorage.setItem('wayang-best',f);}}
function endTurn(){
  if(G.screen!=='combat')return;
  G.discard.push(...G.hand);G.hand=[];G.selected=null;G.lampUsed=false;
  for(const e of G.enemies){
    if(e.hp<=0)continue;
    if(e.poison>0){e.hp-=e.poison;e.poison--;floater(e.x||800,(e.y||300)-110,'☠ -'+(e.poison+1),'#95d5b2');}
    if(e.hp<=0)continue;
    const [kind,val]=e.def.intents[e.turn%e.def.intents.length];e.turn++;
    if(kind==='attack'){let d=val+e.str;if(e.weak>0)d=Math.round(d*.75);
      const blocked=Math.min(G.block,d);G.block-=blocked;G.hp-=(d-blocked);
      floater(300,300,'-'+(d-blocked),'#ff5964');G.shake=6;sfx.hurt();}
    else if(kind==='block')e.block+=val;
    else if(kind==='buff')e.str+=val;
    else if(kind==='debuff'){G.weak=(G.weak||0)+val;}
    if(e.weak>0)e.weak--;if(e.vuln>0)e.vuln--;
  }
  G.turn++;G.energy=3;G.block=0;G.chain=0;G.chainNext=0;draw(5);
  G.msg='Turn '+G.turn+' — Lakon Chain resets. Opener first!';
  checkCombatEnd();
}
function enterNode(node){
  G.floor=node.floor;G.cur=node;node.done=true;saveBest();
  const t=node.type;
  if(t==='fight'||t==='elite'||t==='boss')startCombat(t);
  else if(t==='rest'){G.screen='rest';}
  else if(t==='shop'){G.shopCards=shuffle(CARDS.filter(c=>c.rarity!=='starter')).slice(0,4)
      .map(c=>({card:c,price:c.rarity==='rare'?110:c.rarity==='uncommon'?70:45}));
    G.shopRelic=pick(RELICS.filter(r=>!G.relics.includes(r)))||null;G.screen='shop';}
  else if(t==='treasure'){G.treasureRelic=pick(RELICS.filter(r=>!G.relics.includes(r)))||null;
    G.treasureGold=40+Math.floor(rng()*30);G.screen='treasure';}
  else if(t==='event'){G.event=pick(EVENTS);G.screen='event';}
}
const EVENTS=[
 {title:'The Old Dalang',text:'A retired dalang offers to sharpen one card — or share his jamu.',
  a:'Upgrade a random card',b:'Heal 15 HP',
  fa:()=>{const c=pick(G.deck.filter(x=>!x.up));if(c)c.up=true;return c?cardById(c.id).name+' upgraded!':'No card to upgrade.';},
  fb:()=>{G.hp=Math.min(G.maxHp,G.hp+15);return 'Warm jamu. +15 HP.';}},
 {title:'Gamelan Shrine',text:'Bronze keys hum in the dark. Offer gold, or take a chance.',
  a:'Pay 30 gold: gain a relic',b:'Risk it: lose 8 HP, gain 60 gold',
  fa:()=>{if(G.gold<30)return 'Not enough gold.';G.gold-=30;const r=pick(RELICS.filter(x=>!G.relics.includes(x)));
    if(r)gainRelic(r);return r?'Gained '+r.name:'The shrine is silent.';},
  fb:()=>{G.hp-=8;G.gold+=60;return 'The keys bite back. +60 gold, -8 HP.';}},
 {title:'Batik Merchant',text:'Mega mendung cloth, woven with river-clouds.',
  a:'Buy: +10 max HP for 50 gold',b:'Walk away healed 6',
  fa:()=>{if(G.gold<50)return 'Not enough gold.';G.gold-=50;G.maxHp+=10;G.hp+=10;return 'The cloth fits like armor.';},
  fb:()=>{G.hp=Math.min(G.maxHp,G.hp+6);return 'A kind nod. +6 HP.';}}];
function gainRelic(r){G.relics.push(r);if(r.id==='garuda'){G.maxHp+=8;G.hp+=8;}}
function usePotion(i){
  const p=G.potions[i];if(!p||G.screen!=='combat')return;
  if(p.id==='jamu')G.hp=Math.min(G.maxHp,G.hp+12);
  if(p.id==='oil')G.energy+=2;
  if(p.id==='arak'){const alive=G.enemies.filter(e=>e.hp>0);if(alive.length)damageEnemy(pick(alive),15);}
  G.potions.splice(i,1);sfx.coin();checkCombatEnd();
}
// ---- actions exposed to render hit-regions ----
G.act={
  archetype:a=>newRun(a),
  node:n=>enterNode(n),
  card:(i)=>{const def=cardById(G.hand[i].id);
    if(def.target==='enemy'&&G.enemies.filter(e=>e.hp>0).length>1)playCard(i,null);
    else playCard(i,G.enemies.find(e=>e.hp>0));},
  enemy:e=>{if(G.selected!==null)playCard(G.selected,e);},
  endTurn, potion:usePotion,
  rewardCard:c=>{if(c)G.deck.push(inst(c.id));if(G.rewardRelic)gainRelic(G.rewardRelic);
    G.rewardRelic=null;G.screen='map';G.msg='Deck now '+G.deck.length+' cards. Choose the next room.';},
  restHeal:()=>{G.hp=Math.min(G.maxHp,G.hp+Math.round(G.maxHp*.3));G.screen='map';},
  restUpgrade:()=>{G.screen='upgrade';},
  upgrade:c=>{c.up=true;G.screen='map';G.msg=cardById(c.id).name+' upgraded.';},
  shopBuy:item=>{if(G.gold>=item.price&&!item.sold){G.gold-=item.price;item.sold=true;G.deck.push(inst(item.card.id));sfx.coin();}},
  shopRelic:()=>{if(G.shopRelic&&G.gold>=120){G.gold-=120;gainRelic(G.shopRelic);G.shopRelic=null;sfx.coin();}},
  shopRemove:()=>{G.screen='remove';},
  remove:c=>{if(G.gold>=50){G.gold-=50;G.deck.splice(G.deck.indexOf(c),1);}G.screen='shop';},
  leave:()=>{G.screen='map';},
  treasure:()=>{G.gold+=G.treasureGold;if(G.treasureRelic)gainRelic(G.treasureRelic);G.screen='map';},
  event:which=>{G.msg=which==='a'?G.event.fa():G.event.fb();if(G.hp<=0){G.screen='over';saveBest();}else G.screen='map';},
  restart:()=>{G.screen='title';},
  viewMap:()=>{G.returnTo=G.screen;G.screen='mapview';},
  back:()=>{G.screen=G.returnTo||'combat';},
};
cv.addEventListener('click',ev=>{
  const r=cv.getBoundingClientRect();
  const x=(ev.clientX-r.left)*1280/r.width,y=(ev.clientY-r.top)*720/r.height;
  for(let i=G.hits.length-1;i>=0;i--){const h=G.hits[i];
    if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h){h.fn();return;}}
});
addEventListener('keydown',ev=>{
  if(G.screen==='combat'){
    if(ev.key>='1'&&ev.key<='9'){const i=+ev.key-1;if(G.hand[i])G.act.card(i);}
    if(ev.key==='e'||ev.key==='E'||ev.key===' ')endTurn();
    if(ev.key==='m'||ev.key==='M')G.act.viewMap();
  }else if(G.screen==='mapview'&&(ev.key==='m'||ev.key==='M'||ev.key==='Escape'))G.act.back();
});
// ---- deterministic shot / autotest hooks ----
const shot=params.get('shot');
if(shot){
  s=42;newRun(ARCHETYPES[0]);
  G.relics=[RELICS[0],RELICS[2],RELICS[6]];G.gold=145;G.hp=58;
  G.deck.push(inst('forge'),inst('storm'),inst('dance'),inst('veil'));
  G.floor=4;G.cur=G.map[4][0];
  if(shot==='map'){G.screen='map';}
  else if(shot==='draft'){G.reward=[cardById('forge'),cardById('avalanche'),cardById('dance')];
    G.rewardRelic=RELICS[3];G.rewardGold=32;G.screen='reward';}
  else{startCombat(shot==='boss'?'boss':'fight');
    if(shot==='cover'){G.enemies=G.enemies.slice(0,2);
      G.enemies[0].def=ENEMIES[0];G.enemies[0].name='Buta Brute';G.enemies[0].hp=31;G.enemies[0].maxHp=38;G.enemies[0].vuln=2;
      G.enemies[1].def=ENEMIES[6];G.enemies[1].name='Rangda Acolyte';G.enemies[1].hp=36;G.enemies[1].maxHp=36;G.enemies[1].block=6;
      G.hand=[inst('gong'),inst('slash'),inst('twin'),inst('veil'),inst('finale')];
      G.hand[1].up=true;G.chain=1;G.chainNext=1;G.block=8;G.str=2;}
    if(shot==='boss'){G.floor=14;G.cur=G.map[14][0];G.enemies[0].def=BOSSES[0];G.enemies[0].name=BOSSES[0].name;G.enemies[0].maxHp=150;G.hp=64;G.hand=[inst('gong'),inst('forge'),inst('storm'),inst('aegis'),inst('doom')];
      G.enemies[0].hp=118;G.block=12;G.chain=2;G.chainNext=2;}
  }
}
window.__game={G,playCard,endTurn,newRun,enterNode,startCombat,CARDS,ENEMIES,BOSSES,RELICS,ARCHETYPES};
function frame(){
  ctx.save();
  if(G.shake>0){ctx.translate((Math.random()-.5)*G.shake,(Math.random()-.5)*G.shake);G.shake*=.85;if(G.shake<.3)G.shake=0;}
  render(ctx,G);
  ctx.restore();
  G.floaters=G.floaters.filter(f=>f.t<70);
  for(const f of G.floaters){f.t++;f.y-=.7;}
  requestAnimationFrame(frame);
}
frame();
