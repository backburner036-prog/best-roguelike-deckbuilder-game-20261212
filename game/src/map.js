// Branching DAG map: 15 floors, boss on top. Run ends at the boss.
export function makeMap(rng){
  const floors=[];
  for(let f=0;f<15;f++){
    const n=f===0||f===14?1:2+Math.floor(rng()*3); // 2-4 nodes
    const nodes=[];
    for(let i=0;i<n;i++){
      let type='fight';
      if(f===14)type='boss';
      else if(f===0)type='fight';
      else if(f===7)type='treasure';
      else if(f===13)type='rest';
      else{const r=rng();type=r<.48?'fight':r<.62?'elite':r<.72?'event':r<.82?'rest':r<.92?'shop':'treasure';}
      nodes.push({floor:f,i,type,x:n===1?.5:(i+0.5)/n,edges:[],done:false});
    }
    floors.push(nodes);
  }
  for(let f=0;f<14;f++)for(const node of floors[f]){
    const next=floors[f+1];
    const sorted=[...next].sort((a,b)=>Math.abs(a.x-node.x)-Math.abs(b.x-node.x));
    node.edges=[sorted[0].i];
    if(next.length>1&&rng()<.55&&sorted[1]&&!node.edges.includes(sorted[1].i))node.edges.push(sorted[1].i);
  }
  // guarantee every node reachable-ish: connect orphans from nearest below
  for(let f=1;f<15;f++)for(const node of floors[f]){
    if(!floors[f-1].some(p=>p.edges.includes(node.i))){
      const near=[...floors[f-1]].sort((a,b)=>Math.abs(a.x-node.x)-Math.abs(b.x-node.x))[0];
      near.edges.push(node.i);
    }
  }
  return floors;
}
export const NODE_LABEL={fight:'Fight',elite:'ELITE',rest:'Rest',shop:'Shop',event:'Event',treasure:'Treasure',boss:'BOSS'};
export const NODE_ICON={fight:'⚔',elite:'☠',rest:'🔥',shop:'◉',event:'?',treasure:'◆',boss:'▲'};
