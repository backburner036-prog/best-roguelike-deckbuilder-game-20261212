// 44 unique cards. act: 0=Opener,1=War,2=Closer (Lakon Chain order).
const R=(id,name,cost,type,act,rarity,o)=>({id,name,cost,type,act,rarity,target:o.all?'all':(o.dmg||o.weak||o.vuln||o.poison?'enemy':'self'),...o});
export const CARDS=[
R('strike','Keris Strike',1,'attack',1,'starter',{dmg:6,art:'keris'}),
R('guard','Kelir Guard',1,'skill',0,'starter',{block:5,art:'kelir'}),
R('gong','Opening Gong',0,'skill',0,'starter',{draw:1,art:'gong'}),
R('finale','Curtain Finale',2,'attack',2,'starter',{dmg:11,art:'gunungan'}),
R('slash','Kujang Slash',1,'attack',1,'common',{dmg:8,art:'keris'}),
R('parry','Bamboo Parry',1,'skill',0,'common',{block:7,art:'bamboo'}),
R('drum','Kendang Beat',1,'skill',0,'common',{draw:2,art:'gamelan'}),
R('ember','Blencong Ember',1,'attack',1,'common',{dmg:5,poison:2,art:'lamp'}),
R('spear','Tombak Thrust',2,'attack',1,'common',{dmg:14,art:'spear'}),
R('chant','Dalang Chant',1,'skill',0,'common',{str:1,art:'dalang'}),
R('shadow','Shadow Feint',0,'attack',0,'common',{dmg:4,draw:1,art:'wayang'}),
R('twin','Twin Keris',1,'attack',1,'common',{dmg:4,hits:2,art:'keris'}),
R('wall','Batik Wall',2,'skill',0,'common',{block:13,art:'batik'}),
R('trip','Puppet Trip',1,'skill',1,'common',{weak:2,art:'wayang'}),
R('mark','Gunungan Mark',1,'skill',0,'common',{vuln:2,art:'gunungan'}),
R('sweep','Garuda Sweep',1,'attack',1,'common',{dmg:5,all:1,art:'garuda'}),
R('breath','Gamelan Breath',0,'skill',0,'common',{energy:1,exhaust:1,art:'gamelan'}),
R('jab','Punakawan Jab',0,'attack',1,'common',{dmg:3,art:'wayang'}),
R('veil','Mega Mendung Veil',1,'skill',2,'common',{block:6,draw:1,art:'batik'}),
R('sting','Scorpion Kris',1,'attack',2,'common',{dmg:7,poison:1,art:'keris'}),
R('rally','Village Rally',1,'power',0,'uncommon',{str:2,art:'dalang'}),
R('storm','Gong Storm',2,'attack',1,'uncommon',{dmg:7,all:1,art:'gong'}),
R('dance','Srimpi Dance',1,'skill',1,'uncommon',{block:4,draw:2,art:'dancer'}),
R('curse','Buta Curse',1,'skill',1,'uncommon',{weak:2,vuln:1,art:'raksasa'}),
R('forge','Ninth Forge Keris',2,'attack',2,'uncommon',{dmg:18,art:'keris'}),
R('echo','Gamelan Echo',1,'skill',2,'uncommon',{draw:3,art:'gamelan'}),
R('iron','Ironwood Stance',2,'power',0,'uncommon',{block:10,str:1,art:'bamboo'}),
R('venom','Upas Venom',1,'skill',1,'uncommon',{poison:5,art:'lamp'}),
R('leap','Garuda Leap',1,'attack',0,'uncommon',{dmg:6,energy:1,art:'garuda'}),
R('mirror','Kelir Mirror',1,'skill',1,'uncommon',{block:8,weak:1,art:'kelir'}),
R('flurry','Wayang Flurry',2,'attack',1,'uncommon',{dmg:3,hits:4,art:'wayang'}),
R('offering','Frangipani Offering',0,'skill',2,'uncommon',{heal:5,exhaust:1,art:'flower'}),
R('blood','Blood Pact Lakon',0,'skill',0,'uncommon',{energy:2,selfDmg:3,exhaust:1,art:'lamp'}),
R('thunder','Kilat Thunder',2,'attack',2,'uncommon',{dmg:12,vuln:2,art:'gunungan'}),
R('serenade','Saron Serenade',1,'power',2,'uncommon',{heal:3,draw:1,art:'gamelan'}),
R('avalanche','Merapi Avalanche',3,'attack',2,'rare',{dmg:16,all:1,art:'volcano'}),
R('immortal','Arjuna Focus',2,'power',0,'rare',{str:3,art:'wayang'}),
R('eclipse','Gerhana Eclipse',2,'skill',2,'rare',{weak:3,vuln:3,all:1,art:'gunungan'}),
R('phoenix','Garuda Rebirth',3,'skill',2,'rare',{heal:14,block:10,exhaust:1,art:'garuda'}),
R('doom','Final Lakon',3,'attack',2,'rare',{dmg:30,exhaust:1,art:'gunungan'}),
R('tempest','Bonang Tempest',2,'attack',1,'rare',{dmg:6,hits:3,art:'gamelan'}),
R('aegis','Candi Aegis',2,'skill',0,'rare',{block:20,art:'candi'}),
R('time','Dalang Timebend',0,'skill',0,'rare',{energy:2,draw:2,exhaust:1,art:'dalang'}),
R('soul','Soul Puppet',1,'attack',1,'rare',{dmg:9,heal:4,art:'wayang'}),
];
export const cardById=id=>CARDS.find(c=>c.id===id);
export function describe(c,up){
  const m=up?1.5:1, p=[];
  if(c.dmg)p.push(`Deal ${Math.round(c.dmg*m)}${c.hits?'×'+c.hits:''}${c.all?' to ALL':''}`);
  if(c.block)p.push(`Gain ${Math.round(c.block*m)} Block`);
  if(c.draw)p.push(`Draw ${c.draw+(up?1:0)}`);
  if(c.energy)p.push(`Gain ${c.energy} Energy`);
  if(c.str)p.push(`Gain ${c.str+(up?1:0)} Strength`);
  if(c.weak)p.push(`Apply ${c.weak+(up?1:0)} Weak${c.all?' to ALL':''}`);
  if(c.vuln)p.push(`Apply ${c.vuln+(up?1:0)} Vulnerable${c.all?' to ALL':''}`);
  if(c.poison)p.push(`Apply ${c.poison+(up?2:0)} Poison`);
  if(c.heal)p.push(`Heal ${Math.round(c.heal*m)}`);
  if(c.selfDmg)p.push(`Lose ${c.selfDmg} HP`);
  if(c.exhaust)p.push('Exhaust');
  return p.join('. ')+'.';
}
export const ACTS=['Opener','War','Closer'];
export const RELICS=[
{id:'gong',name:'Bronze Gong',desc:'Start each combat with 6 Block.'},
{id:'lamp',name:'Blencong Lamp',desc:'First card each turn draws 1.'},
{id:'keris',name:'Heirloom Keris',desc:'+1 Strength in every combat.'},
{id:'batik',name:'Mega Mendung Cloth',desc:'Heal 4 after each fight.'},
{id:'coin',name:'Majapahit Coin',desc:'Gain 25% more gold.'},
{id:'garuda',name:'Garuda Feather',desc:'+8 max HP.'},
{id:'saron',name:'Saron Keys',desc:'Lakon Chain bonus doubled.'},
{id:'mask',name:'Raksasa Mask',desc:'Enemies start Weak 1.'},
{id:'scroll',name:'Lontar Scroll',desc:'Draft offers 4 cards.'},
{id:'drum',name:'Kendang Drum',desc:'+1 Energy on turn 1.'}];
export const POTIONS=[
{id:'jamu',name:'Jamu Tonic',desc:'Heal 12 HP.'},
{id:'arak',name:'Fire Arak',desc:'Deal 15 to a random enemy.'},
{id:'oil',name:'Frangipani Oil',desc:'Gain 2 Energy.'}];
export const ARCHETYPES=[
{id:'dalang',name:'The Dalang',hp:72,desc:'Balanced storyteller. Lakon Chain master.',deck:['strike','strike','strike','strike','guard','guard','guard','gong','finale','chant']},
{id:'empu',name:'The Empu Smith',hp:82,desc:'Forge-strong. Heavy keris, iron block.',deck:['strike','strike','slash','slash','guard','guard','wall','parry','forge','gong']},
{id:'penari',name:'The Penari Dancer',hp:64,desc:'Swift dancer. Draws and flurries.',deck:['jab','jab','twin','twin','shadow','guard','guard','drum','dance','veil']}];
