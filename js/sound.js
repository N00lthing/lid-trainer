// Short sounds made in the browser, no audio files. Switched off in the settings or right in a session (P.sound).
// [frequency in Hz, start in s, length in s, volume, wave]
const TUNES={
 ok:[[659,0,.16,.13],[988,.09,.3,.13]],                                  // two notes up
 bad:[[262,0,.2,.1],[220,.12,.3,.09]],                                   // two soft low notes, not a buzzer
 done:[[523,0,.18,.12],[659,.12,.18,.12],[784,.24,.18,.12],[1047,.36,.6,.13]], // like a station chime
 ach:[[784,0,.14,.11],[1175,.1,.14,.11],[1568,.2,.5,.1]]};
function tune(ctx,name,at=ctx.currentTime){for(const [f,s,len,v,wave='triangle'] of TUNES[name]){const o=ctx.createOscillator(),g=ctx.createGain(),b=at+s;o.type=wave;o.frequency.value=f;
 g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(v,b+.012);g.gain.exponentialRampToValueAtTime(.0001,b+len);o.connect(g).connect(ctx.destination);o.start(b);o.stop(b+len+.02)}}
let audio=null;
// Browsers allow sound only after a tap, so the context is created with the first sound.
function play(name){if(!P.sound)return;try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume?.();tune(audio,name)}catch(e){}}
