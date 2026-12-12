import {cardById,describe,ACTS,ARCHETYPES} from './cards.js';
import {NODE_LABEL,NODE_ICON} from './map.js';
const W=1280,H=720;
const ACT_COLOR=['#2ec4b6','#ff5964','#ffe66d'];
const RARITY={starter:'#8d99ae',common:'#e8e3d9',uncommon:'#4cc9f0',rare:'#ffd166'};
const ART={keris:'⚔',kelir:'▭',gong:'◎',gunungan:'▲',bamboo:'🎋',gamelan:'♫',lamp:'🔥',spear:'†',
 dalang:'☾',wayang:'♟',batik:'≋',garuda:'🦅',dancer:'✿',raksasa:'☠',flower:'❀',volcano:'🌋',candi:'♜'};
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function text(c,t,x,y,size,color='#fff3d6',align='center',bold=true){
  c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px Georgia,serif';c.textAlign=align;c.textBaseline='middle';
  c.fillText(t,x,y);}
function bg(c){
  const g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#2b1055');g.addColorStop(.55,'#4a1942');g.addColorStop(1,'#1a0b2e');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  // kelir screen glow + blencong lamp
  const glow=c.createRadialGradient(640,300,60,640,300,620);
  glow.addColorStop(0,'rgba(255,190,90,.34)');glow.addColorStop(1,'rgba(255,190,90,0)');
  c.fillStyle=glow;c.fillRect(0,0,W,H);
  c.fillStyle='#ffd166';c.beginPath();c.ellipse(640,86,10,20,0,0,7);c.fill();
  c.strokeStyle='rgba(255,209,102,.5)';c.lineWidth=2;
  c.beginPath();c.moveTo(640,0);c.lineTo(640,66);c.stroke();
  // batik mega mendung arcs along edges
  c.lineWidth=5;
  for(let i=0;i<9;i++)for(const y0 of [26,H-26]){
    c.strokeStyle=i%2?'rgba(76,201,240,.30)':'rgba(255,209,102,.30)';
    c.beginPath();c.arc(80+i*140,y0,52,Math.PI,0);c.stroke();
    c.beginPath();c.arc(80+i*140,y0,34,Math.PI,0);c.stroke();}
  // wayang border posts
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,14,H);c.fillRect(W-14,0,14,H);
}
export function wayang(c,x,y,s,color,horns=0,flip=1,flash=0){
  c.save();c.translate(x,y);c.scale(flip*s,s);
  c.fillStyle=flash>0?'#ffffff':color;c.strokeStyle='rgba(255,209,102,.85)';c.lineWidth=2.2/s;
  // skirt / kain
  c.beginPath();c.moveTo(-16,0);c.lineTo(20,0);c.lineTo(10,-86);c.lineTo(-8,-86);c.closePath();c.fill();c.stroke();
  // torso
  c.beginPath();c.moveTo(-9,-84);c.lineTo(11,-84);c.lineTo(7,-128);c.lineTo(-6,-128);c.closePath();c.fill();c.stroke();
  // long arms with jointed sticks
  c.lineWidth=5;c.strokeStyle=flash>0?'#fff':color;c.lineCap='round';
  c.beginPath();c.moveTo(4,-122);c.lineTo(38,-92);c.lineTo(58,-118);c.stroke();
  c.beginPath();c.moveTo(-4,-122);c.lineTo(-34,-96);c.lineTo(-52,-70);c.stroke();
  c.lineWidth=2;c.strokeStyle='rgba(255,209,102,.8)';
  c.beginPath();c.moveTo(58,-118);c.lineTo(58,-40);c.stroke();
  c.beginPath();c.moveTo(-52,-70);c.lineTo(-52,-16);c.stroke();
  // head profile with long nose + headdress
  c.fillStyle=flash>0?'#fff':color;
  c.beginPath();c.arc(2,-142,15,0,7);c.fill();c.stroke();
  c.beginPath();c.moveTo(14,-146);c.lineTo(34,-138);c.lineTo(14,-134);c.closePath();c.fill();
  c.beginPath();c.moveTo(-12,-152);c.lineTo(6,-186);c.lineTo(18,-154);c.closePath();c.fill();c.stroke();
  for(let i=0;i<horns;i++){const hx=-8+i*9;
    c.beginPath();c.moveTo(hx,-158);c.quadraticCurveTo(hx-4,-186,hx+8,-196);
    c.quadraticCurveTo(hx+6,-176,hx+9,-160);c.closePath();c.fill();}
  // eye
  c.fillStyle='#ffe66d';c.beginPath();c.arc(9,-144,2.6,0,7);c.fill();
  c.restore();
}
function gunungan(c,x,y,s,flash){
  c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle=flash>0?'#fff':'#7a5c00';c.strokeStyle='#ffd166';c.lineWidth=3;
  c.beginPath();c.moveTo(0,-260);c.quadraticCurveTo(95,-150,70,0);c.lineTo(-70,0);
  c.quadraticCurveTo(-95,-150,0,-260);c.fill();c.stroke();
  c.strokeStyle='rgba(255,230,150,.9)';c.lineWidth=4;
  c.beginPath();c.moveTo(0,0);c.lineTo(0,-235);c.stroke();
  for(let i=0;i<5;i++){const yy=-40-i*38;
    c.beginPath();c.moveTo(0,yy);c.quadraticCurveTo(-45,yy-16,-58+i*4,yy-42);c.stroke();
    c.beginPath();c.moveTo(0,yy);c.quadraticCurveTo(45,yy-16,58-i*4,yy-42);c.stroke();}
  c.fillStyle='#ff5964';c.beginPath();c.arc(0,-205,13,0,7);c.fill();
  c.fillStyle='#2ec4b6';c.beginPath();c.arc(-32,-120,9,0,7);c.arc(32,-120,9,0,7);c.fill();
  c.restore();
}
function card(c,G,inst,x,y,w,h,opts={}){
  const def=cardById(inst.id),sel=opts.selected;
  c.save();c.translate(x+w/2,y+h/2);c.rotate(opts.rot||0);c.translate(-w/2,-h/2);
  if(sel){c.shadowColor='#ffe66d';c.shadowBlur=26;}
  rr(c,0,0,w,h,12);c.fillStyle=opts.dim?'#3a3348':'#241536';c.fill();
  c.lineWidth=sel?5:3.5;c.strokeStyle=ACT_COLOR[def.act];c.stroke();c.shadowBlur=0;
  // batik arcs on card
  c.strokeStyle='rgba(76,201,240,.35)';c.lineWidth=2.5;
  for(let i=0;i<3;i++){c.beginPath();c.arc(18+i*(w/2.6),h-8,20,Math.PI,0);c.stroke();}
  // cost orb
  c.fillStyle='#ff9f1c';c.beginPath();c.arc(20,20,16,0,7);c.fill();
  c.strokeStyle='#fff3d6';c.lineWidth=2;c.stroke();
  text(c,def.cost,20,21,19,'#241536');
  text(c,def.name+(inst.up?'+':''),w/2+13,20,Math.min(13,w/10.5),'#ffe9b0');
  // art medallion
  const ag=c.createRadialGradient(w/2,h*.38,4,w/2,h*.38,w*.34);
  ag.addColorStop(0,'rgba(255,190,90,.85)');ag.addColorStop(1,'rgba(74,25,66,.15)');
  c.fillStyle=ag;c.beginPath();c.arc(w/2,h*.38,w*.32,0,7);c.fill();
  text(c,ART[def.art]||'✦',w/2,h*.39,w*.34,'#fff3d6');
  text(c,ACTS[def.act]+' · '+def.type,w/2,h*.60,12.5,ACT_COLOR[def.act]);
  c.fillStyle=RARITY[def.rarity];c.fillRect(12,h*.645,w-24,3);
  // description wrapped
  c.font='13px Georgia,serif';c.fillStyle='#f2e8cf';c.textAlign='center';
  const words=describe(def,inst.up).split(' ');let line='',ly=h*.72;
  for(const wd of words){if((line+' '+wd).length>24){c.fillText(line,w/2,ly);ly+=16;line=wd;}
    else line=line?line+' '+wd:wd;}
  c.fillText(line,w/2,ly);
  c.restore();
  if(opts.fn)G.hits.push({x,y,w,h,fn:opts.fn});
}
function button(c,G,x,y,w,h,label,fn,color='#7a2e2e',size=19){
  rr(c,x,y,w,h,12);c.fillStyle=color;c.fill();
  c.strokeStyle='#ffd166';c.lineWidth=2.5;c.stroke();
  text(c,label,x+w/2,y+h/2,size,'#fff3d6');
  G.hits.push({x,y,w,h,fn});
}
function hud(c,G){
  c.fillStyle='rgba(10,4,24,.72)';c.fillRect(0,0,W,56);
  text(c,'WAYANG DECK',26,28,19,'#ffd166','left');
  if(G.arch){
    text(c,'❤ '+Math.max(0,G.hp)+'/'+G.maxHp,215,28,21,G.hp<G.maxHp*.3?'#ff5964':'#ff8fa3','left');
    text(c,'◉ '+G.gold,355,28,20,'#ffe66d','left');
    text(c,'Floor '+(G.floor+1)+'/15',445,28,19,'#e8e3d9','left');
    text(c,'Deck '+G.deck.length,565,28,18,'#a8dadc','left');
    G.relics.forEach((r,i)=>text(c,'✦',660+i*30,28,22,'#ffd166'));
    if(G.relics.length)text(c,G.relics.map(r=>r.name).join(' · '),660,48,11,'rgba(255,243,214,.75)','left',false);
    G.potions.forEach((p,i)=>{const x=1050+i*52;
      rr(c,x,8,44,40,9);c.fillStyle='#173a2e';c.fill();c.strokeStyle='#95d5b2';c.stroke();
      text(c,'⚗',x+22,29,20,'#95d5b2');
      G.hits.push({x,y:8,w:44,h:40,fn:()=>G.act.potion(i)});});
  }
  if(G.msg&&!['combat','map','mapview'].includes(G.screen))text(c,G.msg,640,700,16,'rgba(255,243,214,.92)');
}
function miniMapStrip(c,G){
  const x0=1152;c.fillStyle='rgba(10,4,24,.66)';rr(c,x0,64,112,430,12);c.fill();
  c.strokeStyle='rgba(255,209,102,.5)';c.stroke();
  text(c,'MAP',x0+56,84,15,'#ffd166');
  if(!G.map)return;
  for(let f=14;f>=0;f--){
    const y=472-f*26.5,nodes=G.map[f];
    c.strokeStyle='rgba(255,243,214,.28)';c.lineWidth=1.5;
    for(const n of nodes)for(const ei of n.edges){
      const t=G.map[f+1]&&G.map[f+1][ei];if(!t)continue;
      c.beginPath();c.moveTo(x0+14+n.x*84,y);c.lineTo(x0+14+t.x*84,472-(f+1)*26.5);c.stroke();}
    for(const n of nodes){
      const x=x0+14+n.x*84,cur=G.cur===n;
      c.fillStyle=n.type==='boss'?'#ffd166':cur?'#ff5964':n.done?'#2ec4b6':'#5a4a72';
      c.beginPath();c.arc(x,y,n.type==='boss'?9:6,0,7);c.fill();
      if(cur){c.strokeStyle='#fff';c.lineWidth=2;c.stroke();}
    }
  }
  text(c,'▲ BOSS',x0+56,116,12,'#ffd166');
}
function intentBubble(c,e,x,y){
  const [kind,val]=e.def.intents[e.turn%e.def.intents.length];
  const label=kind==='attack'?'⚔ '+((e.weak>0?Math.round((val+e.str)*.75):val+e.str))
    :kind==='block'?'🛡 '+val:kind==='buff'?'↑ STR +'+val:'☠ Weak '+val;
  rr(c,x-52,y-24,104,42,14);c.fillStyle=kind==='attack'?'#8d0801':'#173a5e';c.fill();
  c.strokeStyle='#fff3d6';c.lineWidth=2;c.stroke();
  c.beginPath();c.moveTo(x-8,y+18);c.lineTo(x+8,y+18);c.lineTo(x,y+32);c.closePath();
  c.fillStyle=kind==='attack'?'#8d0801':'#173a5e';c.fill();
  text(c,label,x,y-3,19,'#ffffff');
}
function combat(c,G){
  miniMapStrip(c,G);
  // stage floor
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(560,478,520,42,0,0,7);c.fill();
  // dalang player
  wayang(c,270,472,1.25,'#173a5e',0,1);
  text(c,G.arch.name,270,496,16,'#a8dadc');
  if(G.block>0){c.fillStyle='#4cc9f0';c.beginPath();c.arc(348,392,24,0,7);c.fill();
    text(c,'🛡'+G.block,348,393,16,'#10243e');}
  if(G.str)text(c,'STR +'+G.str,270,518,14,'#ffe66d');
  // Lakon Chain meter
  rr(c,430,64,420,44,12);c.fillStyle='rgba(10,4,24,.75)';c.fill();
  c.strokeStyle='#ffd166';c.lineWidth=2;c.stroke();
  text(c,'LAKON CHAIN ×'+G.chain,545,86,19,'#ffe66d');
  ACTS.forEach((a,i)=>{const x=655+i*62;
    c.fillStyle=i===G.chainNext?ACT_COLOR[i]:'rgba(255,255,255,.14)';
    rr(c,x,72,56,28,8);c.fill();
    text(c,a,x+28,87,12.5,i===G.chainNext?'#1a0b2e':'#cfc4ae');});
  // enemies
  const alive=G.enemies;
  alive.forEach((e,i)=>{
    const x=alive.length===1?760:600+i*(300/Math.max(1,alive.length-1));
    e.x=x;e.y=472;
    if(e.hp<=0){c.globalAlpha=.25;}
    if(e.def.id==='gunungan')gunungan(c,x,472,1.05,e.flash);
    else wayang(c,x,472,e.def.hp>100?1.55:1.18,e.def.color,e.def.horns,-1,e.flash);
    c.globalAlpha=1;if(e.flash>0)e.flash--;
    if(e.hp>0){
      intentBubble(c,e,x,196);
      text(c,e.name,x,486,16,'#ffb3ab');
      rr(c,x-70,498,140,17,8);c.fillStyle='#3a0d12';c.fill();
      rr(c,x-70,498,140*Math.max(0,e.hp/e.maxHp),17,8);c.fillStyle='#e63946';c.fill();
      text(c,Math.max(0,e.hp)+' / '+e.maxHp,x,507,13,'#ffffff');
      const st=[];if(e.block)st.push('🛡'+e.block);if(e.str)st.push('STR+'+e.str);
      if(e.weak)st.push('Weak '+e.weak);if(e.vuln)st.push('Vuln '+e.vuln);
      if(e.poison)st.push('☠ '+e.poison);
      if(st.length)text(c,st.join('  '),x,532,14,'#ffe66d');
      G.hits.push({x:x-85,y:210,w:170,h:270,fn:()=>G.act.enemy(e)});
    }
  });
  // energy orb giant
  const eg=c.createRadialGradient(86,596,6,86,612,54);
  eg.addColorStop(0,'#ffe66d');eg.addColorStop(1,'#ff7b00');
  c.fillStyle=eg;c.beginPath();c.arc(86,612,50,0,7);c.fill();
  c.strokeStyle='#fff3d6';c.lineWidth=3;c.stroke();
  text(c,G.energy+'/3',86,604,34,'#3a1c00');
  text(c,'ENERGY',86,634,13,'#3a1c00');
  // deck + discard piles
  for(const [x,label,n,col] of [[168,'DECK',G.drawPile.length,'#173a5e'],[1052,'DISCARD',G.discard.length,'#4a3728']]){
    rr(c,x,562,74,100,10);c.fillStyle=col;c.fill();c.strokeStyle='#ffd166';c.lineWidth=2.5;c.stroke();
    text(c,'▲',x+37,596,30,'#ffd166');
    text(c,n,x+37,630,24,'#ffffff');
    text(c,label,x+37,652,12,'#ffe9b0');
  }
  // hand fan
  const n=G.hand.length,cw=142,ch=196;
  G.hand.forEach((inst,i)=>{
    const spread=Math.min(134,760/Math.max(1,n));
    const x=640-(n-1)*spread/2-cw/2+i*spread;
    const y=512+Math.abs(i-(n-1)/2)*9-(G.selected===i?34:0);
    card(c,G,inst,x,y,cw,ch,{rot:(i-(n-1)/2)*.045,selected:G.selected===i,fn:()=>G.act.card(i)});
    text(c,i+1,x+cw-14,y+14,13,'rgba(255,243,214,.8)');
  });
  button(c,G,946,404,168,58,'END TURN ▸',()=>G.act.endTurn(),'#8d0801',21);
  button(c,G,946,342,168,46,'🗺 MAP (M)',()=>G.act.viewMap(),'#173a5e',17);
  text(c,G.msg||('Click a card (keys 1-'+n+'), then a target · E = end turn'),640,124,14.5,'rgba(255,243,214,.85)','center',false);
}
function fullMap(c,G,viewOnly){
  text(c,'THE KELIR ROAD — 15 FLOORS TO THE GUNUNGAN',640,88,27,'#ffd166');
  text(c,viewOnly?'Press M / click BACK to return':'Choose a glowing room. Every road ends at the boss.',640,118,16,'#e8e3d9','center',false);
  const reachable=new Set();
  if(!viewOnly){
    if(G.floor<0)G.map[0].forEach(n=>reachable.add(n));
    else if(G.cur)G.cur.edges.forEach(i=>reachable.add(G.map[G.floor+1][i]));
  }
  const pos=n=>[210+n.x*860,656-n.floor*34];
  c.lineWidth=2.5;
  for(let f=0;f<14;f++)for(const n of G.map[f])for(const ei of n.edges){
    const [x1,y1]=pos(n),[x2,y2]=pos(G.map[f+1][ei]);
    c.strokeStyle=n.done?'rgba(46,196,182,.75)':'rgba(255,243,214,.30)';
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
  for(let f=0;f<15;f++)for(const n of G.map[f]){
    const [x,y]=pos(n),can=reachable.has(n),cur=G.cur===n;
    if(can){c.shadowColor='#ffe66d';c.shadowBlur=20;}
    c.fillStyle=n.type==='boss'?'#ffd166':cur?'#ff5964':n.done?'#2ec4b6':can?'#ff9f1c':'#3d2c56';
    c.beginPath();c.arc(x,y,n.type==='boss'?24:17,0,7);c.fill();c.shadowBlur=0;
    c.strokeStyle='#fff3d6';c.lineWidth=can||cur?3:1.5;c.stroke();
    text(c,NODE_ICON[n.type],x,y+1,n.type==='boss'?22:16,n.type==='boss'?'#3a1c00':'#ffffff');
    if(can||n.type==='boss')text(c,NODE_LABEL[n.type],x,y-30,13,'#ffe9b0');
    if(can)G.hits.push({x:x-26,y:y-26,w:52,h:52,fn:()=>G.act.node(n)});
  }
  text(c,'⚔ Fight   ☠ Elite (relic)   🔥 Rest   ◉ Shop   ? Event   ◆ Treasure   ▲ Boss',640,690,16,'#cfc4ae');
  if(viewOnly)button(c,G,1060,120,150,50,'◂ BACK',()=>G.act.back(),'#173a5e');
}
function title(c,G){
  gunungan(c,640,470,1.15,0);
  wayang(c,205,500,1.5,'#173a5e',0,1);
  wayang(c,1075,500,1.5,'#7a2e2e',3,-1);
  text(c,'WAYANG DECK',640,120,76,'#ffd166');
  text(c,"Dalang's Run — 44 Cards · 12 Foes · 3 Bosses · 10 Relics · One Gunungan",640,172,21,'#ffe9b0');
  text(c,'Lakon Chain: play Opener → War → Closer to multiply every card.',640,204,17,'#a8dadc','center',false);
  ARCHETYPES.forEach((a,i)=>{
    const x=190+i*310,y=486;
    rr(c,x,y,280,168,16);c.fillStyle='rgba(16,8,36,.88)';c.fill();
    c.strokeStyle=['#2ec4b6','#ff9f1c','#ff5964'][i];c.lineWidth=3;c.stroke();
    wayang(c,x+52,y+132,.62,['#173a5e','#8a5a2b','#6d3b8a'][i],i,1);
    text(c,a.name,x+168,y+36,20,'#ffe9b0');
    text(c,'❤ '+a.hp+' HP · '+a.deck.length+' cards',x+168,y+66,15,'#ff8fa3');
    c.font='14px Georgia,serif';c.fillStyle='#e8e3d9';c.textAlign='center';
    const words=a.desc.split(' ');let line='',ly=y+94;
    for(const wd of words){if((line+' '+wd).length>26){c.fillText(line,x+168,ly);ly+=19;line=wd;}else line=line?line+' '+wd:wd;}
    c.fillText(line,x+168,ly);
    text(c,'▶ PLAY',x+168,y+146,17,'#ffe66d');
    G.hits.push({x,y,w:280,h:168,fn:()=>G.act.archetype(a)});
  });
  if(G.best)text(c,'Best floor: '+G.best+'/15 · Runs won: '+G.wins+(G.nemesis?' · Nemesis: ★ '+G.nemesis:''),640,462,16,'#cfc4ae');
}
function reward(c,G){
  text(c,'VICTORY!',640,110,52,'#ffd166');
  text(c,'+'+G.rewardGold+' gold'+(G.rewardRelic?'  ·  Relic: '+G.rewardRelic.name+' — '+G.rewardRelic.desc:''),640,158,19,'#ffe9b0');
  text(c,'Draft 1 card into your deck ('+G.deck.length+' cards):',640,196,19,'#e8e3d9');
  const n=G.reward.length;
  G.reward.forEach((def,i)=>{
    const x=640-(n*196)/2+i*196;
    card(c,G,{id:def.id,up:false},x,232,176,244,{fn:()=>G.act.rewardCard(def)});
  });
  button(c,G,545,520,190,52,'SKIP CARD',()=>G.act.rewardCard(null),'#3d2c56');
}
function gridPick(c,G,titleText,sub,filter,fn){
  text(c,titleText,640,100,36,'#ffd166');text(c,sub,640,140,17,'#e8e3d9','center',false);
  const list=G.deck.filter(filter).slice(0,14);
  list.forEach((inst,i)=>{
    const x=120+(i%7)*158,y=180+Math.floor(i/7)*218;
    card(c,G,inst,x,y,142,196,{fn:()=>fn(inst)});
  });
}
function panel(c,titleText,lines){
  rr(c,340,150,600,330,20);c.fillStyle='rgba(16,8,36,.92)';c.fill();
  c.strokeStyle='#ffd166';c.lineWidth=3;c.stroke();
  text(c,titleText,640,205,34,'#ffd166');
  lines.forEach((l,i)=>text(c,l,640,258+i*34,18,'#f2e8cf','center',false));
}
export function render(c,G){
  G.hits=[];bg(c);
  const s=G.screen;
  if(s==='title')title(c,G);
  else if(s==='map')fullMap(c,G,false);
  else if(s==='mapview')fullMap(c,G,true);
  else if(s==='combat')combat(c,G);
  else if(s==='reward')reward(c,G);
  else if(s==='rest'){panel(c,'🔥 REST SITE',['The blencong lamp burns low.','Heal, or sharpen a card for the road ahead.']);
    button(c,G,400,510,220,58,'HEAL 30%',()=>G.act.restHeal(),'#173a2e');
    button(c,G,660,510,220,58,'UPGRADE CARD',()=>G.act.restUpgrade(),'#173a5e');}
  else if(s==='upgrade')gridPick(c,G,'UPGRADE A CARD','Upgraded cards hit half again as hard.',x=>!x.up,x=>G.act.upgrade(x));
  else if(s==='remove'){gridPick(c,G,'REMOVE A CARD — 50 GOLD','A thinner deck draws its best lakon more often.',()=>true,x=>G.act.remove(x));
    button(c,G,1060,620,150,50,'◂ BACK',()=>G.act.leave&& (G.screen='shop'),'#173a5e');}
  else if(s==='shop'){
    text(c,'◉ BATIK MARKET',640,96,38,'#ffd166');
    text(c,'Gold: '+G.gold+'   ·   Remove a card: 50   ·   Relic: 120',640,136,18,'#ffe66d');
    G.shopCards.forEach((item,i)=>{
      const x=190+i*200;
      card(c,G,{id:item.card.id,up:false},x,170,176,244,{dim:item.sold,fn:()=>G.act.shopBuy(item)});
      text(c,item.sold?'SOLD':'◉ '+item.price,x+88,438,19,item.sold?'#8d99ae':'#ffe66d');});
    if(G.shopRelic)button(c,G,330,486,300,54,'✦ '+G.shopRelic.name+' — 120',()=>G.act.shopRelic(),'#5a189a',16);
    button(c,G,660,486,220,54,'REMOVE CARD 50',()=>G.act.shopRemove(),'#7a2e2e',16);
    button(c,G,545,566,190,52,'LEAVE ▸',()=>G.act.leave(),'#173a2e');
  }
  else if(s==='treasure'){panel(c,'◆ TREASURE',['A carved teak chest under the kelir.',
      '+'+G.treasureGold+' gold',G.treasureRelic?'✦ '+G.treasureRelic.name+' — '+G.treasureRelic.desc:'']);
    button(c,G,540,510,200,58,'TAKE ALL',()=>G.act.treasure(),'#7a5c00');}
  else if(s==='event'){panel(c,'? '+G.event.title,[G.event.text]);
    button(c,G,300,510,320,58,G.event.a,()=>G.act.event('a'),'#173a5e',15.5);
    button(c,G,660,510,320,58,G.event.b,()=>G.act.event('b'),'#7a2e2e',15.5);}
  else if(s==='over'){wayang(c,640,520,1.8,'#2b2b3a',2,1);
    text(c,'THE LAKON ENDS',640,150,58,'#ff5964');
    text(c,'You fell on floor '+(G.floor+1)+' of 15. Best: '+G.best+'/15',640,208,21,'#e8e3d9');
    text(c,'Your killer will wear a ★ next run. The dalang remembers.',640,242,17,'#cfc4ae','center',false);
    button(c,G,520,560,240,60,'NEW RUN',()=>G.act.restart(),'#8d0801',22);}
  else if(s==='victory'){gunungan(c,640,540,1.3,0);
    text(c,'🏆 THE GUNUNGAN FALLS!',640,140,52,'#ffd166');
    text(c,'15 floors, '+G.deck.length+' cards, '+G.relics.length+' relics, '+G.gold+' gold. Runs won: '+G.wins,640,196,20,'#ffe9b0');
    button(c,G,520,580,240,60,'NEW RUN',()=>G.act.restart(),'#173a2e',22);}
  if(s!=='title')hud(c,G);
  for(const f of G.floaters){
    c.globalAlpha=Math.max(0,1-f.t/70);
    text(c,f.text,f.x,f.y,26,f.color);c.globalAlpha=1;}
}
