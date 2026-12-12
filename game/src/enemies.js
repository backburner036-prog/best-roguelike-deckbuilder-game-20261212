// 12 enemy types + 3 bosses, each with an intent cycle.
const E=(id,name,hp,color,horns,intents)=>({id,name,hp,color,horns,intents});
export const ENEMIES=[
E('buta','Buta Brute',38,'#7a2e2e',2,[['attack',9],['attack',7],['buff',2]]),
E('leyak','Leyak Shade',30,'#3d5a80',1,[['attack',6],['debuff',1],['attack',10]]),
E('tuyul','Tuyul Trickster',26,'#588157',0,[['attack',5],['attack',5],['block',8]]),
E('gendruwo','Gendruwo',46,'#4a3728',2,[['attack',11],['block',10],['attack',8]]),
E('kunti','Kuntilanak',34,'#e8e3d9',0,[['debuff',1],['attack',12],['attack',7]]),
E('barong','Barong Cub',42,'#bc6c25',2,[['block',9],['attack',10],['buff',2]]),
E('rangda','Rangda Acolyte',36,'#6d3b8a',1,[['attack',8],['debuff',1],['attack',8]]),
E('celuluk','Celuluk',40,'#386641',3,[['attack',7],['attack',7],['attack',13]]),
E('jenglot','Jenglot',28,'#8a5a2b',1,[['buff',3],['attack',9],['block',7]]),
E('babi','Babi Ngepet',44,'#5f4b32',2,[['attack',10],['attack',6],['block',12]]),
E('sundel','Sundel Bolong',36,'#9d4edd',0,[['attack',11],['debuff',1],['attack',6]]),
E('garuda-wild','Wild Garuda',48,'#b07d2b',1,[['attack',12],['block',8],['attack',9]])];
export const BOSSES=[
E('gunungan','GUNUNGAN, Tree of Life',150,'#c99700',5,[['attack',14],['buff',2],['attack',10],['block',16],['attack',18]]),
E('raksasa-king','Raksasa King',135,'#8d0801',4,[['attack',16],['attack',10],['buff',3],['attack',12]]),
E('rangda-queen','Rangda, Witch Queen',125,'#5a189a',3,[['debuff',2],['attack',15],['block',14],['attack',11]])];
export const ELITES=['barong','garuda-wild','gendruwo','celuluk'];
