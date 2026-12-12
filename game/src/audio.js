// Synthesised gamelan: pentatonic metallophone + gong, no audio files.
let ctx=null;
const SCALE=[261.6,293.7,329.6,392,440,523.3,587.3,659.3];
export function tone(step=0,vol=.12,dur=.5){
  try{
    ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume();
    const t=ctx.currentTime,f=SCALE[step%SCALE.length];
    for(const [mult,g] of [[1,1],[2.76,.35],[5.4,.12]]){
      const o=ctx.createOscillator(),gn=ctx.createGain();
      o.type='sine';o.frequency.value=f*mult;
      gn.gain.setValueAtTime(vol*g,t);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);
      o.connect(gn).connect(ctx.destination);o.start(t);o.stop(t+dur);
    }
  }catch(e){}
}
export const sfx={card:()=>tone(3,.1,.35),hit:()=>tone(1,.16,.3),block:()=>tone(5,.08,.4),
  gong:()=>tone(0,.2,1.6),chain:n=>tone(2+n,.13,.6),hurt:()=>tone(0,.18,.4),coin:()=>tone(7,.1,.3)};
