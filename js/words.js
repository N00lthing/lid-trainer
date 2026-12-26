// The "Words" section: one dictionary for all levels, cards with spaced repetition, sets, folders, own words, exercises.
// Saved in P: w {word: {b step, d due time, n answers, k already known}}, my own cards, wf folders, wp own picture and note, wo options.
// Steps after a right answer: 90 s, 30 min, 12 h, 2 days, 2 weeks, 2 months. A wrong answer goes two steps back.
const WAIT=[9e4,18e5,432e5,2*DAY,14*DAY,60*DAY],LAST=WAIT.length;
const LEVELS_W=['A1','A2','B1','B2'];
const ZONES_W=[{id:'a',n:'Слова A1–A2',l:['A1','A2']},{id:'b1',n:'Слова B1',l:['B1']},{id:'b2',n:'Слова B2, робота',l:['B2']}];
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
let W={},SETS={},WL=[],HASHES={},PACKS=[],CORE=[];

/* ---------- content ---------- */
const META={},PIC0={};for(const l in window.WORD_META)for(const x of window.WORD_META[l].split(';')){const [w,p]=x.split('=');META[w]=l;if(p)PIC0[w]=p}
const bare=l=>l.split('|')[0].replace('·','');
function buildWords(add){
 W={};SETS={};WL=[];const L=li(),de=P.lang==='de',items=[],zones=ZONES_W.map(z=>({n:z.n,t:[]})),topics={};
 const put=(set,id,o)=>{if(!has(W,id)){W[id]={id,lvl:META[id],pic:PIC0[id],...o,set};WL.push(id)}if(!SETS[set].w.includes(id))SETS[set].w.push(id)};
 // tasks: the first set that has the word owns them, so no word is asked twice
 const tasks=(pre,v)=>{for(const q of v.q){const wd=q[9];if(W[wd].set!==q[0])continue;items.push({id:pre+q[0]+'-'+hash(q[1]),wd,t:q[0],de:q[1],sub:q[2],o:q[3].map((x,j)=>({t:x,ok:!j,w:j?(q[7]||[])[j-1]:''})),why:q[4],rule:q[5],ex:(q[6]||[]).map(x=>x.split(' | ')),f:q[8]})}};
 const zone=(i,id,n,tr,sub,th)=>{zones[i].t.push(id);SETS[id]={id,w:[],z:i,n,tr};topics[id]={n,tr,sub,th}};
 const parts=l=>{const p=l.split('|');return p};
 ['a1','b1','b2'].forEach((c,i)=>{const v=window.buildVocab(V[c],P.lang,T);
  for(const x in v.topics){const raw=V[c].topics[x],n=DE(raw.n);zone(i,x,n,noteTo(n,v.topics[x].n),v.topics[x].sub,v.topics[x].th);
   for(const l of raw.verbs||[]){const p=parts(l);put(x,bare(l),{kind:'v',w:bare(l),pr:p[1],pt:p[2],p2:p[3],aux:p[4],ua:T(p[5]),ex:p[6],exu:de?'':T(p[7])})}
   for(const l of raw.nouns||[]){const p=parts(l);put(x,p[0],{kind:'n',w:p[0],pl:p[1]==='—'?'':p[1],ua:T(p[2]),ex:p[3],exu:de?'':T(p[4])})}}
  tasks(c+'b:',v)});
 // words.js holds the translations in the line itself
 const raw={topics:{}};let s;
 for(const l of window.WORDS.trim().split('\n')){const p=parts(l);
  if(l[0]==='#'){const id=p[0].slice(1),n=p[4];s=raw.topics[id]={n,sub:'',verbs:[],nouns:[],other:[]};zone(p[1][0]==='A'?0:p[1]==='B1'?1:2,id,n,noteTo(n,p[2+L]),'',[]);s.id=id;continue}
  const k={12:'v',9:'n',8:'x'}[p.length],a=k==='v'?5:k==='n'?2:1,ua=p[a+L],ex=p[a+3],exu=de?'':p[a+4+L],id=bare(l);
  put(s.id,id,{kind:k,w:id,pic:p.at(-1),ua,ex,exu,...(k==='v'?{pr:p[1],pt:p[2],p2:p[3],aux:p[4]}:k==='n'?{pl:p[1]}:{})});
  s[k==='v'?'verbs':k==='n'?'nouns':'other'].push([...p.slice(0,a),ua,ex,exu].join('|'))}
 tasks('wb:',window.buildVocab(raw,P.lang));
 for(const c of P.my)W[c.id]={kind:'m',w:c.de,ua:c.ua,ex:c.ex||'',exu:c.exu||'',lvl:c.lvl||'',my:1,id:c.id};
 // meme packs: folders that come with the app, their words are copies with progress of their own
 PACKS=Object.entries(window.MEMES).map(([k,m])=>({id:k,n:t(m.n),w:m.w.map(([w,...m3])=>{const id=k+'_'+w,x=window.MEME_WORDS[w],me=[m3[0],de?'':m3[1+L]];
  W[id]=x?{...x,w,ua:x.tr[L],exu:de?'':x.et[L]}:{...W[w]};Object.assign(W[id],{id,set:'',me,pack:k});return id})}));
 for(const w in window.MEME_LINES)if(W[w]&&CLIPS[w]?.[3]){const m=window.MEME_LINES[w];W[w].me=[m[0],de?'':m[1+L]]}
 // the main words of each level as a folder; the level of the words does not depend on the levels of the courses
 CORE=LEVELS_W.map(l=>({id:'core_'+l,lvl:l,n:t('Основні слова {0}',l),w:WL.filter(id=>W[id].lvl===l)}));
 // for a while there was also a pack mm: its progress goes to the ordinary words
 for(const id in P.w)if(id.startsWith('mm_')){const w=id.slice(3);if(W[w]&&!P.w[w])P.w[w]=P.w[id];delete P.w[id]}if(P.wo?.f==='mm')P.wo.f='';
 P.wf=P.wf.filter(f=>!['memes','memesua'].includes(f.id));
 gapTasks(items);
 add('wb','w',topics,zones,items);
 HASHES={};for(const i of items)HASHES[i.id.split('-').pop()]??=i.id}
// "Fill the gap" tasks made from the example sentences. The translation (or the German meaning) leaves one right answer.
const formsOf=w=>w.kind==='v'?[w.p2,...[w.pr,w.pt].map(f=>f.split(' ')[0]),w.w,w.pr.split(' ')[0].replace(/t$/,'')+'e']:w.kind==='n'?[w.pl.replace(/^die /,''),w.w.replace(/^\w+ /,'')]:w.kind==='x'?[w.w,...['e','er','en','es','em'].map(e=>w.w+e)]:[];
const esr=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function findForm(w){for(const f of formsOf(w))if(f){const m=w.ex.match(new RegExp('(?<![\\p{L}])'+esr(f)+'(?![\\p{L}])','iu'));if(m)return [m[0],m.index]}return null}
function gapTasks(items){for(const id in SETS){const l=SETS[id].w.map(x=>W[x]).filter(w=>w.set===id).map(w=>[w,findForm(w)]).filter(x=>x[1]);
 for(const [w,[f,at]] of l){const up=/^\p{Lu}/u.test(f)&&at>0||w.kind==='n',o=[],first=at===0;
  for(let j=0,i=l.findIndex(x=>x[0]===w)+1;j<l.length&&o.length<3;j++,i++){const [x,[g]]=l[i%l.length],h=first?g[0].toUpperCase()+g.slice(1):x.kind==='n'?g:g[0].toLowerCase()+g.slice(1);if(x!==w&&x.kind===w.kind&&x.ua!==w.ua&&h!==f&&!o.some(y=>y.t===h)&&(up||first||!/^\p{Lu}/u.test(h)))o.push({t:h,ok:false,w:t('це форма слова «{0}»: {1}.',x.w,x.ua)})}
  if(o.length<3)continue;
  items.push({id:'wg:'+id+'-'+hash('gap '+w.id),wd:w.id,gap:1,t:id,de:w.ex.slice(0,at)+'___'+w.ex.slice(at+f.length),sub:w.exu||w.ua,o:[{t:f,ok:true,w:''},...o],why:`**${w.w}**: ${w.ua}.`,rule:'',ex:[[w.ex,w.exu]],f:formLine(w)})}}}
const formLine=w=>w.kind==='v'?`er ${w.pr} · er ${w.pt} · ${w.aux==='s'?'ist':'hat'} ${w.p2}`:w.kind==='n'?w.pl?w.w+' · '+w.pl:w.w:'';

/* ---------- progress of one word ---------- */
const st=id=>P.w[id];
const inDeck=id=>!!P.w[id]&&!P.w[id].k;
const status=id=>{const s=P.w[id];return !s?'':s.k||s.b>=LAST?'done':s.b>=4?'known':s.d?'learn':'new'};
const STAT={new:'Нове',learn:'Вчу',known:'Знаю',done:'Вивчено'};
const allIds=()=>[...P.my.map(c=>c.id),...WL];
const deck=()=>Object.keys(P.w).filter(id=>W[id]&&!P.w[id].k);
const wordsKnown=()=>Object.keys(P.w).filter(id=>W[id]&&(P.w[id].k||P.w[id].n>0)).length;
const learned=()=>Object.keys(P.w).filter(id=>W[id]&&['known','done'].includes(status(id))).length;
const opt=()=>({dir:'mix',ear:1,say:1,n:10,f:'',l:'',all:0,...P.wo});
const setOpt=o=>{P.wo={...opt(),...o};save();fresh()};
// words are gone or replaced: the open round and the exercises must not point at them
function forget(all){hStop();H=M=X=K=FORMS=null;if(all)C=sel=null}
// the address changes: stop what belongs to the page that is left
function leaveWords(to){if(to!=='words/dict')sel=null;if(view==='words'&&arg==='listen'){hStop();H=null}if(TTS&&view==='words'&&arg.startsWith('read'))speechSynthesis.cancel();if(!to.startsWith('words/pick/'))K=null;if(to!=='words/cards')C=null}
// a progress copy comes from a file, so take only what has the expected form
function cleanCopy(o){const b=blank(),r={...b,...o},obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},num=x=>+x||0,str=(x,n)=>typeof x==='string'?x.slice(0,n):'',ok=/^[\w-]{1,40}$/;
 for(const k in b)if(typeof b[k]==='number')r[k]=num(r[k]);else if(typeof b[k]==='object'&&!Array.isArray(b[k]))r[k]={...obj(r[k])};
 for(const k in r.days)r.days[k]=num(r.days[k]);for(const k in r.ex){const x=obj(r.ex[k]);r.ex[k]={g:num(x.g),n:num(x.n),t:num(x.t)}}
 if(!LANGS.some(l=>l[0]===r.lang))r.lang='ua';if(!KS.includes(r.c))r.c='a1';
 const arr=x=>Array.isArray(x)?x.filter(y=>y&&typeof y==='object'):[];
 r.my=arr(r.my).filter(x=>ok.test(x.id)&&/^my_/.test(x.id)&&x.de&&x.ua).map(x=>({id:x.id,de:str(x.de,120),ua:str(x.ua,200),ex:str(x.ex,300),exu:str(x.exu,300),lvl:LEVELS_W.includes(x.lvl)?x.lvl:''}));
 r.wf=arr(r.wf).filter(x=>ok.test(x.id)).map(x=>({id:x.id,n:str(x.n,60),w:Array.isArray(x.w)?x.w.filter(y=>typeof y==='string'):[]}));
 for(const k in r.w){const x=obj(r.w[k]);r.w[k]={b:Math.max(0,Math.min(LAST,num(x.b)|0)),...(x.d?{d:num(x.d)}:{}),...(x.n?{n:num(x.n)}:{}),...(x.k?{k:1}:{})}}
 for(const k in r.wp){const x=obj(r.wp[k]),p=str(x.p,2e5),n=str(x.n,200);r.wp[k]={...(p&&(isPhoto(p)||/^[a-z0-9 -]+$/.test(p))?{p}:{}),...(n?{n}:{})}}
 const q=r.wo;r.wo={};for(const [k,l] of [['dir',['mix','from','to']],['n',[5,10,20]],['l',LEVELS_W],['ear',[0,1]],['say',[0,1]],['all',[0,1]],['mic',[1]],['f',[...r.wf,...CORE,...PACKS].map(f=>f.id)]])if(l.includes(q[k]))r.wo[k]=q[k];
 r.wc=Object.fromEntries(LEVELS_W.filter(l=>obj(o.wc)[l]).map(l=>[l,1]));
 r.rt=str(r.rt,2e4);r.lv=Array.isArray(o.lv)?KS.filter(c=>o.lv.includes(c)):[];r.lvd=1;return r}
// cards of hidden levels wait until the level is shown again; own words, folders and levels taken as a whole (P.wc) are always there
const wordOn=id=>!W[id]?.pack&&(!!W[id]?.my||!!P.wc[W[id]?.lvl]||wordsOn(SETS[W[id]?.set]?.z));
const coreOf=id=>CORE.find(f=>f.id===id);
const folder=id=>coreOf(id)||PACKS.find(f=>f.id===id)||P.wf.find(f=>f.id===id);
const inFilter=id=>{const o=opt();return (o.f||wordOn(id))&&(!o.f||(folder(o.f)?.w||[]).includes(id))&&(!o.l||W[id].lvl===o.l)};
// what to show now: words that are due, then new ones
function queue(){const o=opt(),now=Date.now(),ids=deck().filter(inFilter),d=ids.filter(id=>P.w[id].d&&P.w[id].d<=now).sort((a,b)=>P.w[a].d-P.w[b].d),n=ids.filter(id=>!P.w[id].d);
 const k=o.all?Object.keys(P.w).filter(id=>W[id]&&inFilter(id)&&(P.w[id].k||P.w[id].d>now)):[];return {d,n,k,q:[...d.slice(0,30),...n.slice(0,o.n),...shuf(k).slice(0,20)]}}
const cardsDue=()=>{const now=Date.now();return deck().filter(id=>wordOn(id)&&P.w[id].d&&P.w[id].d<=now).length};
const addWord=id=>{if(!P.w[id])P.w[id]={b:0};else delete P.w[id].k};
function grade(id,ok){const s=P.w[id]||(P.w[id]={b:0}),now=Date.now();if(s.k){if(ok){count(1);return}delete s.k;s.b=2}
 if(ok){s.d=now+WAIT[Math.min(s.b,LAST-1)];s.b=Math.min(LAST,s.b+1)}else{s.b=Math.max(0,s.b-2);s.d=now}s.n=(s.n||0)+1;count(1)}
function count(n){const h=new Date().getHours();P.days[dkey()]=(P.days[dkey()]||0)+n;P.reps=(P.reps||0)+n;P.best=Math.max(P.best,streak());if(h>=23||h<4)P.night=1;if(!navigator.onLine)P.off=1;save()}
const when=ms=>{const m=ms/6e4;return m<1?t('зараз'):m<60?t('за {0} хв',Math.round(m)):m<1440?t('за {0} год',Math.round(m/60)):t('за {0} дн.',Math.round(m/1440))};
// answers given in the earlier word exercises become steps of the cards (once)
function moveWords(){if(P.wm)return;P.wm=1;const g={};
 for(const id of Object.keys(P.q)){if(!/^(a1|b1|b2)b:/.test(id))continue;let to=id;if(!ALL[id]){to=HASHES[id.split('-').pop()];if(to&&!P.q[to])P.q[to]=P.q[id];delete P.q[id]}if(to&&ALL[to])(g[ALL[to].wd]??=[]).push(P.q[to].l)}
 for(const wd in g){if(P.w[wd])continue;const l=g[wd],bad=l.some(x=>!x);P.w[wd]={b:bad?1:l.length>1?4:2,d:Date.now()+(bad||l.length<2?0:2*DAY),n:l.length}}save()}

/* ---------- sound ---------- */
const TTS='speechSynthesis' in window;let voice={};
const voices=()=>{if(!TTS)return;for(const l of ['de','uk','en']){const v=speechSynthesis.getVoices().filter(x=>x.lang.toLowerCase().startsWith(l));voice[l]=v.find(x=>x.localService)||v[0]}};
if(TTS){voices();speechSynthesis.addEventListener?.('voiceschanged',voices)}
function speak(text,slow,lang='de',end){if(!TTS){end&&end();return}if(!end)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang={de:'de-DE',uk:'uk-UA',en:'en-GB'}[lang];if(voice[lang])u.voice=voice[lang];u.rate=slow?.55:.92;if(end)u.onend=u.onerror=()=>end();speechSynthesis.speak(u)}
function sayBtn(id){return TTS?`<button class="ico say-b" data-act="say" data-w="${esc(id)}" aria-label="${t('Послухати')}">${ic('vol')}</button>`:''}

/* ---------- pieces ---------- */
const lv=w=>w.lvl?`<i class="lv" data-l="${esc(w.lvl[0]==='A'?'a1':w.lvl.toLowerCase())}">${esc(w.lvl)}</i>`:'';
const svgPic=n=>has(window.PICS,n)?`<svg viewBox="0 0 32 32" aria-hidden="true">${window.PICS[n]}</svg>`:'';
const isPhoto=p=>/^data:image\/(webp|jpeg|png);base64,[\w+/=]+$/.test(p||'');
const picOf=id=>P.wp[id]?.p??W[id]?.pic??'';
// a short funny clip in place of the drawing, only on large cards, unless the learner chose an own picture or wants less motion
const clipOf=id=>window.CLIPS?.[id]&&!P.wp[id]?.p&&(CLIPS[id][3]||!matchMedia('(prefers-reduced-motion:reduce)').matches)?CLIPS[id]:null;
function pic(id,cl=''){const c=cl==='l'&&clipOf(id);if(c)return `<span class="wp l clip"${c[3]?` style="--r:${+c[3]}"`:''}><img src="clips/${c[0]}.webp" alt="" data-w="${esc(id)}"></span>`;const p=picOf(id);return isPhoto(p)?`<span class="wp ${cl}"><img src="${p}" alt=""></span>`:`<span class="wp ${cl}">${String(p).split(' ').slice(0,2).map(svgPic).join('')||ic('word')}</span>`}
const wordHtml=w=>{const m=w.w.match(/^(der|die|das) (.+)$/);return m?`<span class="art-${m[1]}">${m[1]}</span> ${esc(m[2])}`:esc(w.w)};
let sel=null;
const wRow=id=>{const w=W[id],s=status(id),on=sel&&sel.has(id);return `<li class="wr${on?' on':''}"><button class="wr-m" data-act="${sel?'pickRow':'word'}" data-w="${esc(id)}" ${sel?`aria-pressed="${!!on}"`:''}>${pic(id,'s')}<span class="sp"><b lang="de">${wordHtml(w)}</b><small>${esc(w.ua)}</small></span>${s?`<small class="wst ${s}">${t(STAT[s])}</small>`:''}${lv(w)}</button>${sel?'':`<button class="ico" data-act="wToggle" data-w="${esc(id)}" aria-pressed="${!!s}" aria-label="${t(s?'Прибрати з карток':'Вчити це слово')}">${ic(s?'ok':'plus')}</button>`}</li>`};
const wList=l=>`<ul class="wl">${l.map(wRow).join('')}</ul>`;
const folderSel=o=>`<select id="${o.id}">${o.none?`<option value="">${o.none}</option>`:''}${[...o.all?[...CORE,...PACKS]:[],...P.wf].map(f=>`<option value="${esc(f.id)}" ${f.id===o.v?'selected':''}>${esc(f.n)}</option>`).join('')}</select>`;
const field=(id,l,v='',de)=>`<label class="fld"><small>${l}</small><input id="${id}" value="${esc(v)}" autocomplete="off" ${de?'lang="de" autocapitalize="off" spellcheck="false"':''}></label>`;
const topX=l=>`<div class="r"><b class="h2 sp">${l}</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>`;
const sheetW=(h,cl='sheet')=>{ask(h,cl);D.dataset.c='w'};

/* ---------- screens: cards, sets, dictionary, exercises ---------- */
const WTABS=[['learn','Картки'],['sets','Добірки'],['dict','Словник'],['play','Вправи']];
let wtab='learn';
const WV={};
VIEW.words=a=>{const [p,...r]=a.split('/'),x=r.join('/');if(p==='lid')return catalogue();
 if(WV[p]){const v=WV[p](x);if(v)return {tab:'words',c:'w',title:t('Слова'),...v}}
 if(WTABS.some(y=>y[0]===p))wtab=p;
 const n=Object.keys(W).filter(id=>!W[id].pack).length;
 return {tab:'words',c:'w',h:`<section class="hero"><h1>${t('Слова')}</h1><p class="sm">${t('{0} у словнику, {1} ти вже знаєш.',pl(n,'word'),learned())}</p></section>${seg('data-go="words" data-a',WTABS.map(([k,l])=>[k,t(l)]),wtab,t('Слова'))}<div class="part">${{learn:learnTab,sets:setsTab,dict:dictTab,play:playTab}[wtab]()}</div>`,after(){if(wtab==='dict')dictList()}}};
function learnTab(){const {d,n,q}=queue(),D0=deck(),c={learn:0,known:0,done:0};for(const id in P.w)if(W[id]){const s=status(id);c[s==='new'?'learn':s]++}
 if(!Object.keys(P.w).some(id=>W[id]))return `<section class="card"><h2>${t('Збери перші картки')}</h2><p class="mute">${t('Обери свій рівень: візьмемо 20 слів. Або сам переглянь добірки й відбери тільки незнайоме.')}</p><div class="quick">${LEVELS_W.filter((l,i)=>wordsOn([0,0,1,2][i])).map(l=>`<button class="btn" data-act="wQuick" data-l="${l}">${l}</button>`).join('')}</div><button class="btn line wide" data-go="words" data-a="sets">${t('Переглянути добірки')}</button></section>${how()}`;
 const o=opt(),nx=D0.filter(inFilter).map(id=>P.w[id]).filter(s=>s.d>Date.now()).map(s=>s.d).sort((a,b)=>a-b)[0],f=o.f&&folder(o.f);
 return `<section class="card"><p class="r"><b class="h2 sp">${q.length?t('На зараз: {0}',pl(q.length,'card')):t('На зараз усе повторено')}</b><button class="ico" data-act="wOpts" aria-label="${t('Налаштування карток')}">${ic('set')}</button></p>
 <p class="mute sm">${q.length?t('Повторити: {0}. Нових: {1}.',Math.min(30,d.length),Math.min(n.length,o.n)):nx?t('Наступна картка {0}.',when(nx-Date.now())):t('Додай нові слова з добірок.')}${f||o.l?' '+t('Фільтр: {0}.',esc([f?.n,o.l].filter(Boolean).join(', '))):''}</p>
 ${q.length?`<button class="btn wide" data-act="wStart">${t('Почати')}</button>`:`<button class="btn wide" data-act="wQuick" data-l="">${t('Додати ще 10 слів')}</button>`}</section>
 <div class="tri">${[['learn','Вчу'],['known','Знаю'],['done','Вивчено']].map(([k,l])=>`<button data-act="wStat" data-s="${k}"><b>${c[k]}</b><small>${t(l)}</small></button>`).join('')}</div>
 ${row({icon:'chart',n:t('Статистика слів'),s:t('Рівні, повторення на тиждень, серія днів'),act:'data-go="words" data-a="stats"'})}
 ${row({icon:'plus',n:t('Додати своє слово'),s:t('З перекладом, прикладом і картинкою'),act:'data-act="wNew"'})}${how()}`}
const how=()=>`<details class="acc"><summary><span class="sp"><b>${t('Як це працює')}</b></span></summary><div class="fold"><ul><li>${t('Перевернув картку, чесно оцінив: свайп праворуч «Знаю», ліворуч «Ще вчу».')}</li><li>${t('Знаєш: слово повернеться за 90 секунд, 30 хвилин, 12 годин, 2 дні, 2 тижні, 2 місяці.')}</li><li>${t('Не знаєш: картка відходить на два кроки назад і повернеться ще сьогодні.')}</li><li>${t('Слово питаємо в обидва боки, а інколи лише на слух.')}</li><li>${t('Рівні A1, A2, B1 взято зі списків слів Goethe-Institut. Інші слова мають рівень своєї добірки.')}</li></ul></div></details>`;
const setPart=l=>{const n=l.filter(id=>['known','done'].includes(status(id))).length;return [n,l.length]};
const setCard=(f,go,h,tr)=>{const [a,b]=setPart(f.w);return `<button class="set" data-go="words" data-a="${go}">${h}${tr}<span class="grow"></span>${bar(a,b)}<small>${a} / ${b}</small></button>`};
const setsTab=()=>`<p class="stepn">${t('Основні слова за рівнями')}</p><p class="mute sm">${t('Рівень слів може бути іншим, ніж рівень курсу. Обери той, який зараз твій.')}</p><div class="sets core">${CORE.map(f=>{const n=f.w.filter(id=>P.w[id]).length;return setCard(f,'folder/'+f.id,`<span class="r">${ic('folder')}<span class="sp"></span>${lv(f)}</span><b>${esc(f.n)}</b>`,`<small class="note">${n===f.w.length?t('Усі в картках'):n?t('У картках: {0}',n):pl(f.w.length,'word')}</small>`)}).join('')}</div>
 <div class="rows">${PACKS.map(f=>row({icon:'folder',n:esc(f.n),s:pl(f.w.length,'word'),act:`data-go="words" data-a="folder/${f.id}"`})).join('')}</div><p class="stepn">${t('Мої папки')}</p><div class="rows">${P.wf.map(f=>row({icon:'folder',n:esc(f.n),s:pl(f.w.filter(id=>W[id]).length,'word'),act:`data-go="words" data-a="folder/${esc(f.id)}"`})).join('')}${row({icon:'plus',n:t('Нова папка'),s:t('Збери слова до теми, уроку чи іспиту'),act:'data-act="wFolder"'})}</div>
 ${ZONES_W.map((z,i)=>!wordsOn(i)?'':`<p class="stepn">${t(z.n)}</p><div class="sets">${B.wb.zones[i].t.map(id=>{const s=SETS[id];return setCard(s,'set/'+id,`${pic(s.w[0],'mid')}<b lang="de">${esc(s.n)}</b>`,note(s.tr))}).join('')}</div>`).join('')}`;
WV.set=id=>{const s=has(SETS,id)&&SETS[id];if(!s)return null;const y=B.wb.topics[id],[a,b]=setPart(s.w),fresh=s.w.filter(x=>!P.w[x]).length;
 const th=y.th.filter(z=>!z.tbl);
 return {back:'words/sets',h:`<article class="art"><h1 lang="de">${esc(s.n)}</h1><p class="mute">${note(s.tr)}${esc(y.sub)}</p><section class="card"><p class="r"><b class="sp">${t('Знаєш {0} з {1}',a,b)}</b></p>${bar(a,b)}${fresh?`<button class="btn wide" data-go="words" data-a="pick/${id}">${t('Відібрати незнайомі: {0}',fresh)}</button><button class="btn line wide" data-act="wAddSet" data-s="${id}">${t('Додати всі до карток')}</button>`:''}<button class="btn line wide" data-act="wForms" data-s="${id}">${t('Вправи з цими словами')}</button></section>
 ${logicCard([id])}${th.length?`<section class="card">${th.map(z=>typeof z==='string'?`<p>${fmt(z)}</p>`:z.f?`<p class="fml">${fmt(z.f)}</p>`:z.ul?`<ul>${z.ul.map(q=>`<li>${fmt(q)}</li>`).join('')}</ul>`:'').join('')}</section>`:''}${wList(s.w)}</article>`}};
// a level folder: everything goes to the cards with one button, the list is split by theme
function coreView(f){const [a,b]=setPart(f.w),fresh=f.w.filter(x=>!P.w[x]).length,out=f.w.filter(x=>P.w[x]&&!P.w[x].n&&!P.w[x].k).length,by={};for(const x of f.w)(by[W[x].set]??=[]).push(x);
 // large themes first, themes with only a few words of this level together at the end
 const ks=Object.keys(by).sort((x,y)=>by[y].length-by[x].length),big=ks.filter(s=>by[s].length>3),rest=ks.filter(s=>by[s].length<4).flatMap(s=>by[s]),part=(h,l)=>`<details class="acc"><summary><span class="sp">${h}</span><small class="mute">${l.length}</small></summary><div class="fold">${wList(l)}</div></details>`;
 return {back:'words/sets',h:`<article class="art"><h1>${esc(f.n)}</h1><p class="mute">${t('Обери рівень за своїм словниковим запасом, а не за курсом. Нові слова приходитимуть порціями, по {0} за раз.',opt().n)}</p><section class="card"><p class="r"><b class="sp">${t('Знаєш {0} з {1}',a,b)}</b>${lv(f)}</p>${bar(a,b)}
 ${fresh?`<button class="btn wide" data-act="wAddCore" data-f="${f.id}">${ic('plus')}${t('Додати всі до карток: {0}',fresh)}</button><button class="btn line wide" data-go="words" data-a="pick/${f.id}">${t('Відібрати незнайомі: {0}',fresh)}</button>`:`<button class="btn wide" data-act="wLearnF" data-f="${f.id}">${t('Вчити цю папку')}</button>`}${out?`<button class="btn line wide" data-act="wDropCore" data-f="${f.id}">${t('Прибрати ще не початі: {0}',out)}</button>`:''}</section>
 ${big.map(s=>part(`<b lang="de">${esc(SETS[s].n)}</b>${note(SETS[s].tr)}`,by[s])).join('')}${rest.length?part(`<b>${t('Інші слова')}</b>`,rest):''}</article>`}}
WV.folder=id=>{const f=folder(id),own=P.wf.includes(f);if(!f)return null;if(f.lvl)return coreView(f);const l=f.w.filter(x=>W[x]);
 return {back:'words/sets',h:`<article class="art"><h1>${esc(f.n)}</h1><p class="mute">${pl(l.length,'word')}</p>${l.length?`<div class="r wrap"><button class="btn sp" data-act="wLearnF" data-f="${id}">${t('Вчити цю папку')}</button>${own?`<button class="btn line" data-act="wShare" data-f="${id}">${t('Поділитися')}</button>`:''}</div>${wList(l)}`:`<section class="card"><p>${t('Папка порожня. Відкрий слово у словнику й познач цю папку.')}</p><button class="btn wide" data-go="words" data-a="dict">${t('До словника')}</button></section>`}${own?`<div class="r wrap"><button class="mini" data-act="wFolder" data-f="${id}">${t('Перейменувати')}</button><button class="mini" data-act="wFolderDel" data-f="${id}">${t('Видалити папку')}</button></div>`:''}</article>`}};

/* ---------- dictionary ---------- */
let dq='',dl='',ds='',dn=40;
const dictTab=()=>`<label class="find">${ic('find')}<input id="dq" type="search" autocomplete="off" placeholder="${t('Німецькою або своєю мовою')}" aria-label="${t('Шукати слово')}" value="${esc(dq)}"></label>
 <div class="chips" role="group" aria-label="${t('Рівень')}">${LEVELS_W.map(l=>`<button data-act="wLvl" data-l="${l}" aria-pressed="${dl===l}">${l}</button>`).join('')}${[['learn','Вчу'],['known','Знаю'],['done','Вивчено'],['none','Не взяті'],['my','Мої']].map(([k,l])=>`<button data-act="wStat" data-s="${k}" aria-pressed="${ds===k}">${t(l)}</button>`).join('')}</div>
 <div class="r wrap"><button class="mini r" data-act="wNew">${ic('plus')}${t('Додати слово')}</button><button class="mini" data-act="wSel">${t(sel?'Скасувати вибір':'Вибрати кілька')}</button><button class="mini" data-act="wMore">${t('Імпорт і експорт')}</button></div><div id="dict"></div>`;
const norm=s=>String(s).toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/[ʼ'’`]/g,'').trim();
function dictFind(x=dq,lvl=dl,stat=ds){const q=norm(x),r=[[],[],[]];for(const id of allIds()){const w=W[id],s=status(id);if(lvl&&w.lvl!==lvl)continue;if(stat==='my'?!w.my:stat==='none'?s:stat&&(s==='new'?'learn':s)!==stat)continue;
  if(!q){r[0].push(id);continue}const a=norm(w.w.replace(/^(der|die|das|sich) /,'')),b=norm(w.ua);
  if(a.startsWith(q)||norm(w.w)===q)r[0].push(id);else if(b.split(/[ ,(]+/).some(x=>x.startsWith(q))||b.startsWith(q))r[1].push(id);else if(a.includes(q)||formsOf(w).some(f=>f&&norm(f).startsWith(q)))r[2].push(id)}
 return r.flat()}
function dictList(){const el=$('dict');if(!el)return;const l=dictFind();
 el.innerHTML=(l.length?`<p class="mute sm">${t('Знайдено: {0}',l.length)}</p>${wList(l.slice(0,dn))}${l.length>dn?`<button class="btn line wide" data-act="wMoreRows">${t('Показати ще')}</button>`:''}`:`<section class="card"><p>${t('Такого слова тут ще немає.')}</p>${dq.trim()?`<button class="btn wide" data-act="wNew" data-v="${esc(dq.trim())}">${t('Додати «{0}» як своє',esc(dq.trim()))}</button>`:''}</section>`)
 +(sel?`<div class="foot bulk"><b class="sp">${sel.size}</b><button class="btn" data-act="wBulk" data-b="learn">${t('Вчити')}</button><button class="btn line" data-act="wBulk" data-b="know">${t('Знаю')}</button><button class="btn line" data-act="wBulk" data-b="folder">${t('До папки')}</button><button class="btn line" data-act="wBulk" data-b="out">${t('Прибрати')}</button></div>`:'')}

/* ---------- one word: everything about it ---------- */
function wordSheet(id){const w=W[id];if(!w)return;const s=P.w[id],x=status(id),me=P.wp[id]||{},v=w.w.replace(/^(der|die|das|sich) /,'');
 sheetW(`<div class="r">${lv(w)}${x?`<small class="wst ${x}">${t(STAT[x])}${s.d&&!s.k?', '+when(Math.max(0,s.d-Date.now())):''}</small>`:''}<span class="sp"></span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>
 <div class="wd">${pic(id,'l')}<div class="sp"><b class="h2" lang="de">${wordHtml(w)}</b><p>${esc(w.ua)}</p><p class="r">${sayBtn(id)}${TTS?`<button class="mini" data-act="say" data-w="${esc(id)}" data-slow="1">${t('Повільно')}</button>`:''}</p></div></div>
 ${formLine(w)?`<p class="fml" lang="de">${esc(formLine(w))}</p>`:''}${w.ex?exs([...(w.me?[w.me]:[]),[w.ex,w.exu]]):''}
 <div class="r wrap">${inDeck(id)?`<button class="btn line sp" data-act="wOut" data-w="${esc(id)}">${t('Прибрати з карток')}</button>${s.d?`<button class="btn line sp" data-act="wReset" data-w="${esc(id)}">${t('Почати спочатку')}</button>`:''}`:`<button class="btn sp" data-act="wLearn" data-w="${esc(id)}">${t('Вчити')}</button>`}${x==='done'?'':`<button class="btn line sp" data-act="wKnow" data-w="${esc(id)}">${t('Уже знаю')}</button>`}</div>
 <label class="fld"><small>${t('Моя асоціація')}</small><input id="wnote" data-w="${esc(id)}" maxlength="200" value="${esc(me.n||'')}" placeholder="${t('На що схоже? Що спадає на думку?')}"></label>
 <div class="r wrap"><button class="mini" data-act="wPics" data-w="${esc(id)}">${t('Змінити картинку')}</button>${w.my?`<button class="mini" data-act="wEdit" data-w="${esc(id)}">${t('Змінити слово')}</button><button class="mini" data-act="wDel" data-w="${esc(id)}">${t('Видалити')}</button>`:!w.set?'':`<button class="mini" data-go="words" data-a="set/${w.set}">${t('Добірка: {0}',esc(SETS[w.set].n))}</button>`}<a class="mini r" target="_blank" rel="noopener" href="https://de.wiktionary.org/wiki/${encodeURIComponent(v)}">Wiktionary</a></div>
 ${P.wf.length?`<p class="stepn">${t('Папки')}</p><div class="chips">${P.wf.map(f=>`<button data-act="wInF" data-w="${esc(id)}" data-f="${esc(f.id)}" aria-pressed="${f.w.includes(id)}">${esc(f.n)}</button>`).join('')}</div>`:''}`)}
const near=id=>{wordSheet(id)};
// after a change: refresh what lies under the dialog
const fresh=()=>{if(view==='words'&&!C)render(1)};
function newWord(v={},id=''){sheetW(`${topX(t(id?'Змінити слово':'Нове слово'))}${field('nde',t('Німецькою, іменник з артиклем'),v.de,1)}<p id="nhas" class="sm"></p>${field('nua',t('Переклад'),v.ua)}<a class="sm lnk" id="ndl" target="_blank" rel="noopener" href="https://www.deepl.com/translator">${t('Перекласти в DeepL')}</a>${field('nex',t('Приклад німецькою'),v.ex,1)}${field('nexu',t('Переклад прикладу'),v.exu)}
 <div class="r wrap"><label class="fld sp"><small>${t('Рівень')}</small><select id="nl"><option value="">${t('Не знаю')}</option>${LEVELS_W.map(l=>`<option ${v.lvl===l?'selected':''}>${l}</option>`).join('')}</select></label>${P.wf.length&&!id?`<label class="fld sp"><small>${t('Папка')}</small>${folderSel({id:'nf',none:t('Без папки')})}</label>`:''}</div>
 <button class="btn wide" data-act="wSave" data-w="${esc(id)}">${t('Зберегти')}</button>`);newHint()}
function newHint(){const v=$('nde')?.value.trim();if(v===undefined)return;const q=norm(v),h=v&&WL.find(id=>norm(id)===q||norm(id.replace(/^(der|die|das|sich) /,''))===q);$('nhas').innerHTML=h?`<button class="lnk" data-act="word" data-w="${esc(h)}">${t('Це слово вже є у словнику: {0}',esc(h))}</button>`:'';$('ndl').href='https://www.deepl.com/translator#de/'+(P.lang==='en'?'en':'uk')+'/'+encodeURIComponent(v)}
const newId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function putMy(c){const id=newId('my_');P.my.unshift({id,de:c.de.slice(0,120),ua:c.ua.slice(0,200),ex:(c.ex||'').slice(0,300),exu:(c.exu||'').slice(0,300),lvl:LEVELS_W.includes(c.lvl)?c.lvl:''});const m=P.my[0];W[id]={kind:'m',w:m.de,ua:m.ua,ex:m.ex,exu:m.exu,lvl:m.lvl,my:1,id};addWord(id);return id}
function picPick(id){const cur=isPhoto(picOf(id))?'':picOf(id);sheetW(`${topX(t('Картинка-асоціація'))}<p class="mute sm">${t('Обери одну або дві. Чим дивніший звʼязок, тим краще запамʼятається.')}</p><div class="r wrap"><button class="mini" data-act="wPhoto" data-w="${esc(id)}">${t('Своє фото')}</button><button class="mini" data-act="wPicOff" data-w="${esc(id)}">${t('Як було')}</button><button class="btn" data-act="word" data-w="${esc(id)}">${t('Готово')}</button></div><div class="pics">${Object.keys(window.PICS).map(n=>`<button data-act="wPic" data-w="${esc(id)}" data-n="${n}" aria-label="${n.replace(/-/g,' ')}" aria-pressed="${cur.split(' ').includes(n)}">${svgPic(n)}</button>`).join('')}</div><input type="file" id="wphoto" data-w="${esc(id)}" accept="image/*" hidden>`,'peek')}
const setWp=(id,o)=>{const x={...P.wp[id],...o};for(const k in x)if(x[k]===''||x[k]===undefined)delete x[k];if(Object.keys(x).length)P.wp[id]=x;else delete P.wp[id];save()};
// a photo stays in this browser, reduced to about 10 KB
async function photo(file,id){try{const b=await createImageBitmap(file),k=Math.min(1,320/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);setWp(id,{p:c.toDataURL('image/jpeg',.72)});wordSheet(id);fresh()}catch(e){toast(t('Не вдалося відкрити це фото'),'x')}}

/* ---------- cards: one after another ---------- */
let C=null;
const cardsOver=()=>!C||C.i>=C.q.length;
function dirOf(id){const o=opt(),b=P.w[id]?.b||0;if(C.type)return 'to';if(o.dir!=='mix')return o.dir;if(!P.w[id]?.d)return 'from';return ['from','to',o.ear&&voice.de?'ear':'from'][b%3]}
function startCards(q){C={q:[...q],i:0,n:q.length,undo:[],ok:0,bad:0,open:0,type:C?.type||0,ret:location.hash||'#words'};if(!q.length){C=null;return}if(location.hash==='#words/cards')render();else go('words','cards')}
WV.cards=()=>{if(!C){return null}if(cardsOver())return {quiz:0,back:'words/learn',h:cardsEnd()};const id=C.q[C.i],w=W[id];C.dir=dirOf(id);C.open=0;C.typed=null;
 return {quiz:1,h:`<div class="qh"><button class="ico" data-act="wQuit" aria-label="${t('Вийти')}">${ic('close')}</button>${bar(C.i,C.q.length)}<b class="sm">${t('{0} з {1}',C.i+1,C.q.length)}</b><button class="ico" data-act="wOpts" aria-label="${t('Налаштування карток')}">${ic('set')}</button></div>
 <div class="deck">${nextCard(C.q[C.i+1]&&W[C.q[C.i+1]]?frontFace(C.q[C.i+1],dirOf(C.q[C.i+1])):'')}<div class="fc" id="fc" data-w="${esc(id)}">${frontFace(id,C.dir)}<div class="face back" hidden>${backSide(w,id)}</div><b class="stamp yes">${t('Знаю')}</b><b class="stamp no">${t('Ще вчу')}</b></div></div>
 ${C.type?`<form class="r typ" id="typ"><input id="tin" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t('Напиши німецькою')}" aria-label="${t('Напиши німецькою')}"><button class="btn">${t('Перевірити')}</button></form>`:''}
 <p id="heard" class="sm" role="status"></p>
 <div class="r rate"><button class="btn no sp" data-act="wNo">${ic('x')}${t('Ще вчу')}</button><button class="btn yes sp" data-act="wYes">${ic('ok')}${t('Знаю')}</button></div>
 <div class="tools"><button data-act="wUndo" ${C.undo.length?'':'disabled'}>${ic('undo')}<small>${t('Назад')}</small></button><button data-act="wType" aria-pressed="${!!C.type}">${ic('key')}<small>${t('Писати')}</small></button>${SR?`<button data-act="wMic">${ic('mic')}<small>${t('Вимовити')}</small></button>`:''}<button data-act="word" data-w="${esc(id)}">${ic('book')}<small>${t('Про слово')}</small></button><button data-act="wCardOut">${ic('close')}<small>${t('Прибрати')}</small></button></div>`,
 after(){swipe($('fc'));for(const k of [id,C.q[C.i+1]]){const c=clipOf(k);if(c)new Image().src=`clips/${c[0]}.webp`}if(C.type&&!matchMedia('(pointer:coarse)').matches)$('tin').focus();const o=opt();if(C.dir==='ear'||C.dir==='from'&&o.say)speak(w.w)}}};
const frontFace=(id,dir)=>{const w=W[id];return `<button class="face front" data-act="wFlip"><span class="r">${lv(w)}<small class="sp">${t(P.w[id]?.d||P.w[id]?.k?'Повторення':'Нове слово')}</small></span>${front(w,id,dir)}<small class="mute">${t('Торкнись, щоб перевернути')}</small></button>`};
const front=(w,id,dir)=>dir==='ear'?`<span class="big ear">${ic('vol')}</span><span class="mute">${t('Послухай і згадай значення')}</span>`:dir==='to'?`${pic(id,'l')}<b class="big">${esc(w.ua)}</b>`:`<b class="big" lang="de">${wordHtml(w)}</b>`;
const backSide=(w,id)=>`${pic(id,'l')}<div class="fcard"><div class="r">${lv(w)}<span class="sp"></span>${sayBtn(id)}</div><b class="big" lang="de">${wordHtml(w)}</b><p>${esc(w.ua)}</p>${formLine(w)?`<p class="sm forms" lang="de">${esc(formLine(w))}</p>`:''}${w.me?`<div class="exb"><b lang="de">${esc(w.me[0])}</b>${w.me[1]?`<small>${esc(w.me[1])}</small>`:''}</div>`:''}${w.ex?`<div class="exb"><b lang="de">${esc(w.ex)}</b>${w.exu?`<small>${esc(w.exu)}</small>`:''}</div>`:''}${P.wp[id]?.n?`<p class="sm asc">${ic('bulb')}<span>${esc(P.wp[id].n)}</span></p>`:''}</div>`;
function flip(){const f=$('fc');if(!f)return;C.open=!C.open;f.classList.remove('turn');void f.offsetWidth;f.classList.add('turn');f.querySelector('.front').hidden=!!C.open;f.querySelector('.back').hidden=!C.open;if(C.open&&opt().say&&C.dir!=='ear')speak(W[C.q[C.i]].w)}
// v: speed of a swipe; buttons and keys wait a moment, so that a double tap does not grade the next card unseen
function rate(ok,v){if(cardsOver()||C.busy&&v===undefined)return;const id=C.q[C.i],prev=P.w[id]?{...P.w[id]}:null,f=$('fc');C.undo.push({i:C.i,id,prev,q:[...C.q],ok:C.ok,bad:C.bad,day:P.days[dkey()]||0,reps:P.reps||0,out:ok?1:-1});if(C.undo.length>20)C.undo.shift();
 const first=!prev?.d&&!prev?.k;grade(id,ok);ok?C.ok++:C.bad++;play(ok?'ok':'bad');
 // a wrong card comes back after a few others, a new one once more at the end
 if(!ok)C.q.splice(Math.min(C.q.length,C.i+5),0,id);else if(first)C.q.push(id);
 flyOff(f,ok?1:-1,v);const c=C;C.busy=1;setTimeout(()=>c.busy=0,240);C.i++;if(cardsOver())play('done');render(1);checkAch()}
function undo(){if(!C||C.busy)return;const u=C.undo.pop();if(!u)return;rise=[0,u.out||0];if(u.prev)P.w[u.id]=u.prev;else delete P.w[u.id];C.q=u.q;C.i=u.i;C.ok=u.ok;C.bad=u.bad;P.days[dkey()]=u.day;P.reps=u.reps;save();render(1)}
function cardsEnd(){const nx=deck().filter(inFilter).map(id=>P.w[id]).filter(s=>s.d).map(s=>s.d).sort((a,b)=>a-b)[0],more=queue().q.length;
 return `<div class="sum">${ARRIVE}<h1>${t('Коло пройдено!')}</h1><p class="mute">${t('«Знаю»: {0}, «Ще вчу»: {1}.',C.ok,C.bad)}${nx?' '+t('Наступна картка {0}.',when(Math.max(0,nx-Date.now()))):''}</p></div>
 ${more?`<button class="btn wide" data-act="wStart">${t('Ще коло: {0}',pl(more,'card'))}</button>`:`<button class="btn wide" data-act="wQuick" data-l="">${t('Додати ще 10 слів')}</button>`}${C.undo.length?`<button class="btn line wide" data-act="wUndo">${ic('undo')}${t('Назад')}</button>`:''}<button class="btn line wide" data-go="words" data-a="play">${t('До вправ')}</button><button class="btn line wide" data-go="words" data-a="learn">${t('До карток')}</button>`}
// Drag to the side: right means "I know it", left "still learning". Under the finger the card follows it exactly.
// When released it either flies on with the speed of the finger, or a spring brings it back; both can be caught again.
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const nextCard=id=>id?`<div class="fc under" aria-hidden="true" inert>${id}</div>`:'';
let rise=null;
function swipe(el){if(!el)return;const under=el.parentElement.querySelector('.under'),yes=el.querySelector('.stamp.yes'),no=el.querySelector('.stamp.no'),W0=el.offsetWidth;
 let id=null,on=0,sx=0,sy=0,x=0,y=0,vx=0,tilt=1,log=[],raf=0;
 const put=()=>{const p=Math.min(1,Math.abs(x)/(W0*.45));el.style.transform=x||y?`translate3d(${x}px,${y}px,0) rotate(${Math.max(-14,Math.min(14,x/24))*tilt}deg)`:'';
  yes.style.opacity=Math.max(0,Math.min(1,(x-12)/70));no.style.opacity=Math.max(0,Math.min(1,(-x-12)/70));if(under){under.style.opacity=Math.min(1,p*2.5);under.style.transform=`scale(${.92+.08*p})`}el.p=p};
 const still=()=>{cancelAnimationFrame(raf);raf=0};
 const back=()=>{if(calm()){x=y=0;put();return}let vy=0,t0=performance.now();const step=t=>{let d=Math.min(.032,(t-t0)/1e3);t0=t;for(;d>0;d-=.004){const h=Math.min(d,.004);vx+=(-340*x-27*vx)*h;x+=vx*h;vy+=(-340*y-32*vy)*h;y+=vy*h}
   if(Math.abs(x)<.4&&Math.abs(vx)<8&&Math.abs(y)<.4){x=y=0;put();raf=0;return}put();raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 // the new card grows out of the place where it was waiting under the old one
 if(rise&&!calm()){const [p,side]=rise;el.animate([side?{transform:`translate3d(${side*(W0+60)}px,0,0) rotate(${side*12}deg)`}:{transform:`scale(${.92+.08*p})`,opacity:Math.min(1,.4+p*2.5)},{transform:'none',opacity:1}],{duration:side?520:420,easing:'cubic-bezier(.3,.35,.15,1)'})}rise=null;
 el.addEventListener('pointerdown',e=>{if(id!==null||e.button||e.target.closest('.say-b'))return;id=e.pointerId;on=0;if(raf){still();on=1;el.setPointerCapture(id)}sx=e.clientX-x;sy=e.clientY-y;const b=el.getBoundingClientRect();if(!on)tilt=e.clientY-b.top>b.height*.6?-1:1;log=[[e.timeStamp,e.clientX]]});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;
  if(!on){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;on=1;el.setPointerCapture(id);el.classList.remove('turn');el.getAnimations().forEach(a=>a.cancel());sx+=Math.sign(dx)*8;sy=e.clientY}
  x=e.clientX-sx;y=(e.clientY-sy)*.35;log.push([e.timeStamp,e.clientX]);while(log.length>2&&e.timeStamp-log[0][0]>90)log.shift();put()});
 const end=(e,off)=>{if(e.pointerId!==id)return;id=null;if(!on)return;const [t,q]=log[0],dt=e.timeStamp-t,v=dt>0?(e.clientX-q)/dt:0;vx=off?0:v*1e3;el.dataset.drag=1;setTimeout(()=>delete el.dataset.drag,60);
  const far=!off&&(Math.abs(x)>Math.min(110,W0*.3)&&v*Math.sign(x)>-.25||Math.abs(x)>14&&v*Math.sign(x)>.4);if(!far){back();return}
  still();const d=x>0?1:0;if(el.dataset.act2)ACT[el.dataset.act2]({v:d,vx:Math.abs(v)});else rate(d,Math.abs(v))};
 el.addEventListener('dragstart',e=>e.preventDefault());el.addEventListener('pointerup',e=>end(e));el.addEventListener('pointercancel',e=>end(e,1))}
// The old card flies away on a layer of its own, so the next one is ready at once. v: speed of the finger in px per ms, 0 for a button.
function flyOff(el,side,v=0){rise=[el?.p||0,0];if(!el||calm())return;const b=el.parentElement.getBoundingClientRect(),pad=parseFloat(getComputedStyle(el.parentElement).paddingLeft),top=b.top+parseFloat(getComputedStyle(el.parentElement).paddingTop),from=el.style.transform||'none',m=new DOMMatrix(getComputedStyle(el).transform),w=el.offsetWidth,to=side*(innerWidth/2+w*.75),dist=Math.abs(to-m.e);
 const L=document.createElement('div');L.className='fly';L.setAttribute('aria-hidden','true');L.inert=true;el.removeAttribute('id');el.classList.remove('turn');Object.assign(el.style,{position:'absolute',left:b.left+pad+'px',top:top+'px',width:w+'px',transition:'none'});const s=el.querySelector(side>0?'.stamp.yes':'.stamp.no');if(s)s.style.opacity=1;L.append(el);document.body.append(L);
 const ms=v?Math.max(300,Math.min(560,3*dist/Math.max(v,.9))):540,a=el.animate([{transform:from==='none'?'translate3d(0,0,0) rotate(0deg)':from},{transform:`translate3d(${to}px,${m.f*2.2}px,0) rotate(${side*16*(Math.sign(m.b||side)===side?1:-1)}deg)`}],{duration:ms,easing:v?'cubic-bezier(.25,.65,.5,1)':'cubic-bezier(.45,.05,.4,1)',fill:'forwards'});a.onfinish=a.oncancel=()=>L.remove();setTimeout(()=>L.remove(),ms+300)}
const same=(a,w)=>{const x=norm(a).replace(/[.!?,]/g,''),y=norm(w).replace(/[.!?,]/g,''),z=y.replace(/^(der|die|das|sich) /,'');return x===y?2:x===z?1:0};
function typed(){const v=$('tin').value;if(!v.trim()||C.typed!==null)return;const w=W[C.q[C.i]],r=same(v,w.w);C.typed=r;if(!C.open)flip();$('heard').innerHTML=r===2?`<b class="good">${t('Правильно!')}</b>`:r?`<b class="good">${t('Правильно, але вчи разом з артиклем: {0}',esc(w.w))}</b>`:`<b class="badt">${t('Ти: «{0}». Треба: «{1}».',esc(v),esc(w.w))}</b>`;document.querySelector(r?'.rate .yes':'.rate .no').focus()}
// speech recognition is done by the browser, in Chrome on Google's servers
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function mic(){if(!P.wo?.mic){sheetW(`${topX(t('Перевірка вимови'))}<p>${t('Скажи слово німецькою, а браузер його розпізнає. Для цього запис твого голосу може піти на сервери розробника браузера, наприклад Google.')}</p><button class="btn wide" data-act="wMicOk">${t('Дозволити й почати')}</button><button class="btn line wide" data-act="shut">${t('Не зараз')}</button>`);return}
 const h=$('heard'),w=W[C.q[C.i]],r=new SR();r.lang='de-DE';r.maxAlternatives=5;h.textContent=t('Слухаю…');
 r.onresult=e=>{const a=[...e.results[0]].map(x=>x.transcript),ok=a.some(x=>same(x,w.w)||norm(x).split(' ').includes(norm(w.w.replace(/^(der|die|das|sich) /,''))));if(!$('heard'))return;$('heard').innerHTML=ok?`<b class="good">${t('Чую «{0}». Чудово!',esc(a[0]))}</b>`:`<b class="badt">${t('Чую «{0}». Послухай і спробуй ще.',esc(a[0]))}</b>`;if(!ok)speak(w.w,1)};
 r.onerror=()=>{if($('heard'))$('heard').textContent=t('Не вийшло почути. Перевір мікрофон і мережу.')};r.onend=()=>{if($('heard')?.textContent===t('Слухаю…'))$('heard').textContent=''};try{r.start()}catch(e){}}

/* ---------- choosing words from a set ---------- */
let K=null;
WV.pick=id=>{const s=has(SETS,id)?SETS[id]:coreOf(id),at=(s?.lvl&&s.id?'folder/':'set/')+id;if(!s)return null;if(K?.s!==id)K={s:id,q:s.w.filter(x=>!P.w[x]),i:0,a:0};const w=K.q[K.i];
 if(!w)return {back:'words/'+at,h:`<section class="card"><h2>${t('Добірку переглянуто')}</h2><p>${t('До карток додано: {0}.',K.a)}</p>${K.a?`<button class="btn wide" data-act="wStart">${t('Почати вчити')}</button>`:''}<button class="btn line wide" data-go="words" data-a="sets">${t('До добірок')}</button></section>`};
 const x=W[w];return {quiz:1,h:`<div class="qh"><button class="ico" data-go="words" data-a="${at}" aria-label="${t('Вийти')}">${ic('close')}</button>${bar(K.i,K.q.length)}<b class="sm">${t('{0} з {1}',K.i+1,K.q.length)}</b></div>
 <p class="mute sm">${t('Знаєш це слово?')}</p><div class="deck">${nextCard(K.q[K.i+1]?`<div class="face back">${backSide(W[K.q[K.i+1]],K.q[K.i+1])}</div>`:'')}<div class="fc" id="fc" data-act2="wPick"><div class="face back">${backSide(x,w)}</div><b class="stamp yes">${t('Знаю')}</b><b class="stamp no">${t('Вчити')}</b></div></div><div class="r rate"><button class="btn sp" data-act="wPick" data-v="0">${ic('plus')}${t('Вчити')}</button><button class="btn line sp" data-act="wPick" data-v="1">${ic('ok')}${t('Уже знаю')}</button></div>`,after(){swipe($('fc'));if(opt().say)speak(x.w)}}};

/* ---------- exercises ---------- */
// the first level among the shown ones
const topLvl=()=>LEVELS_W.find((l,i)=>wordsOn([0,0,1,2][i]));
const pool=(min=0)=>{const d=deck().filter(inFilter);if(d.length>=Math.max(min,8))return d;const l=opt().l||topLvl(),x=allIds().filter(id=>!d.includes(id)&&wordOn(id)&&W[id].lvl===l);return [...d,...shuf(x).slice(0,30)]};
const playTab=()=>`<p class="mute sm">${t(deck().length>=8?'Вправи беруть слова з твоїх карток.':'Карток поки мало, тож додаємо слова зі словника.')}</p><div class="rows">${[['word','Форми й артиклі','der, die чи das, множина, минулий час','data-act="wForms"'],['ask','Речення з пропуском','Постав слово туди, де йому місце','data-act="wGaps"'],['repeat','Пари','Зʼєднай слово з перекладом','data-go="words" data-a="pairs"'],['vol','Слухати в дорозі','Слово, пауза, переклад. Руки вільні','data-go="words" data-a="listen"'],['grid','Кросворд','Зі слів, які ти вчиш','data-go="words" data-a="cross"'],['book','Читати й збирати слова','Торкнись слова в тексті, щоб узяти його в картки','data-go="words" data-a="read"']].map(([i,n,s,a])=>row({icon:i,n:t(n),s:t(s),act:a})).join('')}</div>`;
function wTasks(ids,gap){const s=new Set(ids),g=[[],[],[]];for(const i of B.wb.items){if(!s.has(i.wd)||!!i.gap!==gap)continue;const q=P.q[i.id];g[!q?1:q.l?2:0].push(i)}
 // not more than two tasks about one word
 const n={};return shuf(g.flatMap(shuf).filter(i=>(n[i.wd]=(n[i.wd]||0)+1)<=(gap?1:2)).slice(0,10))}
// words of one's own have no such tasks, so the dictionary helps out
function poolTasks(gap){const l=wTasks(pool(),gap);if(l.length>=5)return l;const lv=opt().l||topLvl(),s=new Set(l.map(i=>i.id));return [...l,...wTasks(WL.filter(id=>wordOn(id)&&W[id].lvl===lv),gap).filter(i=>!s.has(i.id))].slice(0,10)}
// pairs
let M=null;
WV.pairs=()=>{if(!M||M.over)newPairs();const c=(l,s)=>l.map(id=>`<button class="opt" data-act="wPair" data-s="${s}" data-w="${esc(id)}" ${M.ok.has(id)?'disabled':''} ${s==='a'?'lang="de"':''}>${s==='a'?wordHtml(W[id]):esc(W[id].ua)}</button>`).join('');return {back:'words/play',title:t('Пари'),h:`<p class="mute">${t('Зʼєднай слово з перекладом')}</p><div class="pairs"><div>${c(M.a,'a')}</div><div>${c(M.b,'b')}</div></div>`}};
function newPairs(){const l=[],m=new Set();for(const id of shuf(pool(5))){if(l.length<5&&!m.has(W[id].ua)){m.add(W[id].ua);l.push(id)}}M={a:shuf(l),b:shuf(l),ok:new Set(),p:{},over:0}}
function pair(d,b){const o=d.s==='a'?'b':'a';document.querySelectorAll(`.pairs [data-s="${d.s}"]`).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');M.p[d.s]=d.w;if(d.s==='a')speak(W[d.w].w);if(!M.p[o])return;
 const good=M.p.a===M.p.b,els=[...document.querySelectorAll('.pairs .sel')];els.forEach(e=>{e.classList.remove('sel');e.classList.add(good?'ok':'bad');if(good)e.disabled=true;else setTimeout(()=>e.classList.remove('bad'),500)});play(good?'ok':'bad');if(good){M.ok.add(d.w);count(1);checkAch()}M.p={};
 if(M.ok.size===M.a.length){M.over=1;play('done');document.querySelector('.pairs').insertAdjacentHTML('afterend',`<button class="btn wide" data-act="wPairs">${t('Ще пари')}</button>`)}}
// hands-free listening
let H=null;
WV.listen=()=>{if(!TTS)return {back:'words/play',h:`<section class="card"><p>${t('Цей браузер не вміє озвучувати слова.')}</p></section>`};if(!H)H={l:shuf(pool()).slice(0,40),i:0,on:0,t:0,run:0};const id=H.l[H.i],w=W[id];return {back:'words/play',title:t('Слухати в дорозі'),h:`<section class="card lis">${pic(id,'l')}<b class="big" lang="de">${wordHtml(w)}</b><p id="lm" ${H.on===1?'style="visibility:hidden"':''}>${esc(w.ua)}</p>${w.ex?`<small lang="de">${esc(w.ex)}</small>`:''}<p class="mute sm">${t('{0} з {1}',H.i+1,H.l.length)}</p></section><div class="r"><button class="btn sp" data-act="wPlay">${t(H.on?'Пауза':'Слухати')}</button><button class="btn line sp" data-act="wSkip">${t('Далі')}</button></div><p class="mute sm">${t('Екран має лишатися ввімкненим.')}</p>`}};
function hStop(){if(!H)return;H.on=0;H.run++;clearTimeout(H.t);H.lock?.release?.().catch(()=>{});H.lock=null;if(TTS)speechSynthesis.cancel()}
function hStep(){if(!H?.on||view!=='words'||arg!=='listen')return hStop();const h=H,n=h.run,w=W[h.l[h.i]],nat=P.lang==='ua'?'uk':P.lang,wait=(ms,f)=>{if(H!==h||h.run!==n)return;h.t=setTimeout(()=>{if(H===h&&h.run===n)f()},ms)};
 h.on=1;render(1);speak(w.w,0,'de',()=>wait(1800,()=>{const m=$('lm');if(m)m.style.visibility='';const ex=()=>wait(700,()=>w.ex?speak(w.ex,0,'de',()=>wait(1400,nextH)):nextH());voice[nat]?speak(w.ua,0,nat,ex):ex()}))}
function hGo(){const h=H,n=h.run;h.on=1;navigator.wakeLock?.request('screen').then(l=>{if(H===h&&h.run===n)h.lock=l;else l.release().catch(()=>{})},()=>{});hStep()}
function nextH(){H.i=(H.i+1)%H.l.length;count(1);hStep()}
// crossword: words cross at common letters, the clue is the translation
let X=null;
function newCross(){const src=shuf(pool(12)).map(id=>({id,w:W[id].w.replace(/^(der|die|das|sich) /,'').toUpperCase().replace(/ß/g,'ẞ')})).filter(x=>/^[A-ZÄÖÜẞ]{3,10}$/.test(x.w));let best=null;
 for(let k=0;k<30;k++){const g={},L=[],l=shuf(src).slice(0,24).sort((a,b)=>b.w.length-a.w.length),at=(x,y)=>g[x+','+y];
  const fits=(w,x,y,v)=>{let c=0;const s=(a,b)=>at(a,b);if(v?s(x,y-1)||s(x,y+w.length):s(x-1,y)||s(x+w.length,y))return 0;for(let i=0;i<w.length;i++){const X1=v?x:x+i,Y1=v?y+i:y,z=s(X1,Y1);if(z){if(z!==w[i])return 0;c++}else if(v?s(X1-1,Y1)||s(X1+1,Y1):s(X1,Y1-1)||s(X1,Y1+1))return 0}return c};
  const lay=(o,x,y,v)=>{L.push({...o,x,y,v});[...o.w].forEach((c,i)=>g[(v?x:x+i)+','+(v?y+i:y)]=c)};
  const box=()=>{const p=Object.keys(g).map(s=>s.split(',').map(Number));return [Math.min(...p.map(q=>q[0])),Math.max(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[1]))]};
  if(!l.length)break;lay(l[0],0,0,0);for(const o of l.slice(1)){if(L.length>=8||L.some(z=>z.w===o.w))continue;let done=0;for(const p of L){for(let i=0;i<p.w.length&&!done;i++)for(let j=0;j<o.w.length&&!done;j++)if(p.w[i]===o.w[j]){const v=!p.v,x=p.v?p.x-j:p.x+i,y=p.v?p.y+i:p.y-j;if(fits(o.w,x,y,v)){const [a,b,c,d]=box(),nx=Math.max(b,v?x:x+o.w.length-1)-Math.min(a,x),ny=Math.max(d,v?y+o.w.length-1:y)-Math.min(c,y);if(nx<10&&ny<13){lay(o,x,y,v);done=1}}}if(done)break}}
  if(!best||L.length>best.L.length){const [a,b,c,d]=box();best={L:L.map(q=>({...q,x:q.x-a,y:q.y-c})),w:b-a+1,h:d-c+1}}if(best.L.length>=8)break}
 if(!best||best.L.length<3)return null;best.L.sort((a,b)=>a.y-b.y||a.x-b.x);let n=0;const num={};for(const q of best.L)q.n=num[q.x+','+q.y]??=++n;best.L.sort((a,b)=>a.v-b.v||a.n-b.n);return {...best,ok:new Set(),s:0}}
WV.cross=()=>{X=X&&!X.end?X:newCross();if(!X)return {back:'words/play',h:`<section class="card"><p>${t('Для кросворда замало слів. Додай ще кілька карток.')}</p></section>`};const g={};X.L.forEach((q,k)=>[...q.w].forEach((c,i)=>{const p=(q.v?q.x:q.x+i)+','+(q.v?q.y+i:q.y),o=g[p]??={c};if(!i)o.n=q.n;if(X.ok.has(k))o.o=1;if(k===X.s)o.s=1}));
 const S=X.L[X.s],clue=(q,k)=>`<li><button data-act="wClue" data-k="${k}" aria-pressed="${k===X.s}" class="${X.ok.has(k)?'ok':''}"><b>${q.n}</b> ${esc(W[q.id].ua)} (${q.w.length})</button></li>`,all=X.ok.size===X.L.length;if(all)X.end=1;
 return {back:'words/play',title:t('Кросворд'),h:`<div class="cw" style="--n:${X.w}">${Array.from({length:X.w*X.h},(_,i)=>{const o=g[i%X.w+','+Math.floor(i/X.w)];return o?`<i class="${o.o?'ok':''}${o.s?' s':''}">${o.n?`<sup>${o.n}</sup>`:''}${o.o?o.c:''}</i>`:'<u></u>'}).join('')}</div>
 ${all?`<h2>${t('Кросворд розгадано!')}</h2><button class="btn wide" data-act="wCross">${t('Новий кросворд')}</button>`:`<section class="card"><p><b>${S.n}.</b> ${esc(W[S.id].ua)}, ${t('літер: {0}',S.w.length)}</p><form class="r typ" id="cwf"><input id="cwi" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="${S.w.length+1}" aria-label="${t('Напиши німецькою')}" placeholder="${t('Без артикля')}"><button class="btn">${t('Вписати')}</button></form><p class="r uml">${['ä','ö','ü','ß'].map(c=>`<button class="mini" data-act="wUml" data-c1="${c}">${c}</button>`).join('')}<button class="mini" data-act="wTell">${t('Підказати слово')}</button></p></section>`}
 ${[0,1].map(v=>`<p class="stepn">${t(v?'Згори вниз':'Зліва направо')}</p><ol class="clues">${X.L.map((q,k)=>!!q.v===!!v?clue(q,k):'').join('')}</ol>`).join('')}`}};
function crossTry(tell){const q=X.L[X.s],v=$('cwi').value;if(!tell&&norm(v)!==norm(q.w.replace(/ẞ/g,'ß'))){play('bad');$('cwi').select();toast(t('Ще не те слово'),'x');return}X.ok.add(X.s);if(!tell){play(X.ok.size===X.L.length?'done':'ok');count(1)}const n=X.L.findIndex((_,k)=>!X.ok.has(k));if(n>=0)X.s=n;render(1);checkAch();if($('cwi')&&!matchMedia('(pointer:coarse)').matches)$('cwi').focus()}
// reading: known words can be tapped
const TEXTS=[['A1','Mein Samstag','Am Samstag stehe ich spät auf. Ich trinke Kaffee und lese die Zeitung. Dann gehe ich in die Stadt und kaufe Brot, Käse und Tomaten. Das Wetter ist schön, die Sonne scheint. Am Nachmittag treffe ich einen Freund. Wir spielen Fußball im Park. Am Abend koche ich eine Suppe und höre Musik.'],
 ['A2','Der neue Nachbar','Gestern hat ein Mann an unsere Tür geklopft. Er heißt Marek und ist unser neuer Nachbar. Sein Umzug war schwer, denn der Aufzug ist kaputt. Meine Schwester hat ihm geholfen und einen Schrank nach oben getragen. Als Geschenk hat er uns einen Kuchen gebracht. Jetzt haben wir einen neuen Freund im Haus.'],
 ['B1','Ein Brief vom Amt','Frau Demir hat einen Brief vom Amt bekommen. Sie hat einen Antrag gestellt, aber eine Bescheinigung fehlt. Die Frist endet schon am Freitag, deshalb ist sie nervös. Ihre Kollegin rät ihr, sofort anzurufen. Am Telefon ist der Mann sehr freundlich. Er erklärt alles geduldig und sagt, dass sie das Dokument auch per E-Mail senden kann. Endlich kann sie wieder ruhig schlafen.'],
 ['B2','Die Besprechung','In der Besprechung geht es um die steigende Nachfrage. Die Abteilung schlägt vor, neue Fachkräfte einzustellen. Der Vorgesetzte weist jedoch darauf hin, dass die Kosten erheblich sind. Nach einer sachlichen Diskussion finden alle eine Lösung: Zuerst wird eine Schulung durchgeführt, danach überprüft das Team die Ergebnisse. Eine Mitarbeiterin übernimmt die Verantwortung für das Protokoll.']];
let FORMS=null;
// nouns are found only when written with a capital letter
function lookup(tok){if(!FORMS){FORMS={n:{},o:{}};const add=(f,id)=>{f=f.toLowerCase();if(f.length>1)FORMS[W[id].kind==='n'?'n':'o'][f]??=id};
  for(const id of allIds()){const w=W[id];if(w.kind==='m')add(w.w.replace(/^(der|die|das|sich) /,''),id);else for(const f of formsOf(w))if(f)add(f,id)}
  for(const id of WL){const w=W[id];if(w.kind==='v'){const s=w.w.replace(/^sich /,'').replace(/e?n$/,'');if(!/ /.test(w.pr))['e','st','est','en','t','et'].forEach(e=>add(s+e,id));const [a]=w.pt.split(' ');['n','en','st','t'].forEach(e=>add(a+e,id));if(w.p2.endsWith('t')||w.p2.endsWith('n'))['e','er','en','es','em'].forEach(e=>add(w.p2+e,id))}
   if(w.kind==='n'){const s=w.w.replace(/^\w+ /,'');if(s.length>2)['s','es','n','en'].forEach(e=>add(s+e,id));if(w.pl)add(w.pl.replace(/^die /,'')+'n',id)}}}
 const k=tok.toLowerCase(),f=o=>has(o,k)?o[k]:undefined;return (/^\p{Lu}/u.test(tok)?f(FORMS.n):undefined)??f(FORMS.o)}
// a word and the punctuation around it stay on one line
const tokens=s=>s.split(/(\s+)/).map(x=>/\S/.test(x)?`<span class="nw">${x.split(/([\p{L}]+(?:-[\p{L}]+)*)/u).map((y,i)=>{if(i%2===0)return esc(y);const id=lookup(y);return `<button class="tk${id?P.w[id]?' in':' has':''}" data-act="wTok" data-v="${esc(y)}">${esc(y)}</button>`}).join('')}</span>`:x).join('');
WV.read=x=>{const own=x==='own',i=own?-1:/^[0-3]$/.test(x)?+x:-2;FORMS=null;if(i===-2&&!own)return {back:'words/play',title:t('Читати й збирати слова'),h:`<div class="rows">${TEXTS.map(([l,n],k)=>row({icon:'book',n:`<span lang="de">${n}</span>`,s:l,act:`data-go="words" data-a="read/${k}"`})).join('')}</div><section class="card"><h3>${t('Свій текст')}</h3><p class="mute sm">${t('Встав лист, новину чи оголошення. Текст лишається у твоєму браузері.')}</p><textarea id="rt" rows="6" lang="de" aria-label="${t('Свій текст')}">${esc(P.rt||'')}</textarea><button class="btn wide" data-act="wRead">${t('Читати')}</button></section>`};
 const [l,n,s]=own?['',t('Свій текст'),P.rt||'']:TEXTS[i];return {back:'words/read',title:t('Читати'),h:`<article class="art"><h1 lang="de">${esc(n)}</h1><p class="r">${l?lv({lvl:l}):''}${TTS?`<button class="mini r" data-act="wReadSay">${ic('vol')}${t('Послухати')}</button>`:''}</p><section class="card txt" id="rtx" lang="de">${s.split(/\n+/).map(p=>`<p>${tokens(p)}</p>`).join('')}</section><p class="mute sm">${t('Підкреслені слова є у словнику. Торкнись будь-якого, щоб побачити переклад або додати його.')}</p></article>`}};

/* ---------- statistics ---------- */
WV.stats=()=>{const day=i=>{const d=new Date();d.setHours(23,59,59,999);return +d+i*DAY},D0=deck().filter(id=>P.w[id].d),n=[0,1,2,3,4,5,6].map(i=>D0.filter(id=>P.w[id].d<=day(i)&&(!i||P.w[id].d>day(i-1))).length),mx=Math.max(1,...n),loc=LANGS.find(l=>l[0]===P.lang)[2];
 return {back:'words/learn',title:t('Статистика слів'),h:`<section class="card" data-act="achievements">${pill()}<p>${t('Повторень усього: {0}. Сьогодні: {1}.',P.reps||0,P.days[dkey()]||0)}</p><p class="mute sm">${t('Один день відпочинку на тиждень не збиває стрік.')}</p></section>
 <section class="card"><h2>${t('Скільки слів знаєш')}</h2>${LEVELS_W.map(l=>{const a=WL.filter(id=>W[id].lvl===l),k=a.filter(id=>['known','done'].includes(status(id))).length;return `<p class="mr"><span>${lv({lvl:l})}</span>${bar(k,a.length)}<b>${k} / ${a.length}</b></p>`}).join('')}</section>
 <section class="card"><h2>${t('Повторення на тиждень')}</h2><div class="fore">${n.map((x,i)=>`<div><b>${x}</b><i style="height:${(x/mx*70+3)/16}rem"></i><small>${i?new Date(Date.now()+i*DAY).toLocaleDateString(loc,{weekday:'short'}):t('сьог.')}</small></div>`).join('')}</div></section>`}};

/* ---------- import, export, sharing ---------- */
function parseTable(s){const out=[];for(const line of s.replace(/^\uFEFF/,'').split(/\r?\n/)){if(!line.trim())continue;const sep=line.includes('\t')?'\t':line.includes(';')?';':',',c=[];let q=0,x='';
  for(let i=0;i<line.length;i++){const h=line[i];if(h==='"'){if(q&&line[i+1]==='"'){x+='"';i++}else q=!q}else if(h===sep&&!q){c.push(x);x=''}else x+=h}c.push(x);const [de,ua,ex,exu]=c.map(y=>y.trim());if(de&&ua)out.push({de,ua,ex,exu})}return out.slice(0,1000)}
function importWords(s,folder){const l=parseTable(s);if(!l.length){toast(t('Не бачу пар «слово і переклад»'),'x');return}let n=0;const ids=[];for(const c of l){const h=WL.find(id=>norm(id)===norm(c.de))||P.my.find(m=>norm(m.de)===norm(c.de))?.id;if(h){if(!P.w[h])addWord(h);ids.push(h)}else{ids.push(putMy(c));n++}}
 const f=P.wf.find(x=>x.id===folder);if(f)f.w=[...new Set([...f.w,...ids])];save();if(D.open)D.close();fresh();toast(t('Додано слів: {0}',ids.length))}
// a leading = + - @ would run as a formula in a spreadsheet
const cell=x=>{x=String(x||'');if(/^[=+\-@]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'};
const csv=ids=>'\uFEFF'+ids.map(id=>[W[id].w,W[id].ua,W[id].ex,W[id].exu].map(cell).join(';')).join('\n');
function saveFile(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
const pipe=async(b,S)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
async function shareFolder(f){const o={n:f.n,w:f.w.filter(id=>W[id]&&!W[id].my),m:P.my.filter(c=>f.w.includes(c.id)).map(c=>[c.de,c.ua,c.ex,c.exu,c.lvl])};let u;
 try{const z=await pipe(new TextEncoder().encode(JSON.stringify(o)),CompressionStream);let s='';z.forEach(b=>s+=String.fromCharCode(b));u=location.href.split(/[?#]/)[0]+'#words/add/'+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}catch(e){toast(t('Цей браузер не вміє створити посилання'),'x');return}
 if(navigator.share){try{await navigator.share({title:f.n,url:u});return}catch(e){if(e.name==='AbortError')return}}
 sheetW(`${topX(t('Поділитися папкою'))}<p class="mute sm">${t('Хто відкриє посилання, зможе додати ці слова собі. Фото й нотатки в нього не потрапляють.')}</p><textarea id="shl" rows="4" readonly>${esc(u)}</textarea><button class="btn wide" data-act="wCopy">${t('Скопіювати')}</button>`)}
let got=null;
WV.add=x=>({back:'words/sets',title:t('Слова за посиланням'),h:`<section class="card" id="gotw"><p>${t('Відкриваю…')}</p></section>`,async after(){let o=null;try{const s=atob(x.replace(/-/g,'+').replace(/_/g,'/'));if(s.length<2e5){const o1=JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(s,c=>c.charCodeAt(0)),DecompressionStream)));if(typeof o1.n==='string'&&Array.isArray(o1.w)&&Array.isArray(o1.m))o={n:o1.n.slice(0,60),w:o1.w.filter(id=>typeof id==='string'&&has(W,id)&&!W[id].my),m:o1.m.filter(c=>Array.isArray(c)&&c.every(y=>typeof y==='string')&&c[0]&&c[1]).slice(0,1000)}}}catch(e){}
 const el=$('gotw');if(!el)return;got=o;el.innerHTML=o?`<h2>${esc(o.n)}</h2><p>${pl(o.w.length+o.m.length,'word')}</p><ul>${[...o.w,...o.m.map(c=>c[0])].slice(0,12).map(y=>`<li lang="de">${esc(y)}</li>`).join('')}</ul><button class="btn wide" data-act="wGot">${t('Додати собі')}</button>`:`<p>${t('Посилання пошкоджене або неповне.')}</p>`}});

/* ---------- actions ---------- */
const optSheet=()=>{const o=opt(),sw=(k,l,s)=>`<div class="card r"><span class="sp"><b>${l}</b>${s?`<small>${s}</small>`:''}</span>${switcher('wo-'+k,o[k],l)}</div>`;sheetW(`${topX(t('Налаштування карток'))}<p class="stepn">${t('Що спочатку')}</p>${seg('data-wo-dir',[['mix',t('Упереміш')],['from',t('Німецьке')],['to',t('Переклад')]],o.dir,t('Що спочатку'))}<p class="stepn">${t('Нових слів за коло')}</p>${seg('data-wo-n',[[5,5],[10,10],[20,20]],o.n,t('Нових слів за коло'))}
 ${sw('say',t('Озвучувати слова'))}${sw('ear',t('Картки на слух'),voice.de?'':t('Потрібен німецький голос у пристрої'))}${sw('all',t('Повторювати й вивчене'),t('Перевір себе перед іспитом'))}
 <div class="r wrap"><label class="fld sp"><small>${t('Рівень')}</small><select id="wol"><option value="">${t('Усі')}</option>${LEVELS_W.map(l=>`<option ${o.l===l?'selected':''}>${l}</option>`).join('')}</select></label>${`<label class="fld sp"><small>${t('Папка')}</small>${folderSel({id:'wof',all:1,none:t('Усі'),v:o.f})}</label>`}</div>`)};
const WACT={
 word(d){wordSheet(d.w)},say(d){speak(W[d.w].w,d.slow)},
 wToggle(d,b){const s=P.w[d.w];if(s&&(s.n||s.k)){wordSheet(d.w);return}if(s)delete P.w[d.w];else addWord(d.w);save();const li=b.closest('li'),at=[...li.parentElement.children].indexOf(li),ul=li.parentElement;li.outerHTML=wRow(d.w);if(!s)pour(ul.children[at])},
 wLearn(d){const s=P.w[d.w];if(s?.k||s?.b>=LAST)P.w[d.w]={b:2,d:Date.now(),n:s.n};else addWord(d.w);save();toast(t('Додано до карток'));near(d.w);fresh()},
 wKnow(d){P.w[d.w]={...(P.w[d.w]||{b:0}),k:1};save();near(d.w);fresh()},
 wOut(d){if(C&&C.q[C.i]===d.w){D.close();WACT.wCardOut();return}if(C)C.q=C.q.filter((x,i)=>i<C.i||x!==d.w);delete P.w[d.w];save();near(d.w);fresh()},wReset(d){P.w[d.w]={b:0};save();near(d.w);fresh()},
 wQuick(d){let l=d.l;const n=l?20:10,free=x=>WL.filter(id=>W[id].lvl===x&&!P.w[id]&&wordOn(id));if(!l){const u=deck().filter(id=>!W[id].my&&wordOn(id)).map(id=>W[id].lvl).sort();l=[opt().l||u[u.length>>1]||topLvl(),...LEVELS_W].find(x=>free(x).length)}if(!l)return go('words','sets');if(opt().f||opt().l&&opt().l!==l)P.wo={...opt(),f:'',l:''};const a=free(l).slice(0,n);a.forEach(addWord);save();toast(t('Додано слів: {0}',a.length));if(view==='words'&&arg==='cards'){C=null;go('words','learn')}else render(1)},
 wStart(){K=null;const q=queue().q;if(q.length)startCards(q);else{toast(t('На зараз усе повторено'));go('words','learn')}},wQuit(){C=null;if(TTS)speechSynthesis.cancel();go('words','learn')},
 wFlip(){if($('fc')?.dataset.drag)return;flip()},wYes(){rate(1)},wNo(){rate(0)},wUndo(){undo()},
 wType(){C.type=C.type?0:1;render(1)},wMic(){mic()},wMicOk(){setOpt({mic:1});D.close();mic()},
 wCardOut(){if(cardsOver()||C.busy)return;const id=C.q[C.i],s=P.w[id];delete P.w[id];save();C.undo.push({i:C.i,id,prev:s,q:[...C.q],ok:C.ok,bad:C.bad,day:P.days[dkey()]||0,reps:P.reps||0});C.q=C.q.filter((x,i)=>i<C.i||x!==id);toast(t('Прибрано з карток. «Назад» поверне.'));render(1)},
 wOpts(){optSheet()},wStat(d){ds=view==='words'&&wtab==='dict'&&ds===d.s?'':d.s;dn=40;if(wtab==='dict')render(1);else go('words','dict')},wLvl(d){dl=dl===d.l?'':d.l;dn=40;render(1)},wMoreRows(){dn+=60;dictList()},
 wSel(){sel=sel?null:new Set();render(1)},pickRow(d,b){if(!sel)return;sel.has(d.w)?sel.delete(d.w):sel.add(d.w);b.closest('li').outerHTML=wRow(d.w);const n=document.querySelector('.bulk b');if(n)n.textContent=sel.size},
 wBulk(d){if(!sel.size)return;if(d.b==='folder'){if(!P.wf.length)return newFolder('',[...sel]);sheetW(`${topX(t('До якої папки?'))}<div class="rows">${P.wf.map(f=>row({icon:'folder',n:esc(f.n),act:`data-act="wBulkF" data-f="${esc(f.id)}"`})).join('')}${row({icon:'plus',n:t('Нова папка'),act:'data-act="wBulkF"'})}</div>`);return}
  for(const id of sel)if(d.b==='learn')addWord(id);else if(d.b==='know')P.w[id]={...(P.w[id]||{b:0}),k:1};else delete P.w[id];save();toast(t('Готово: {0}',pl(sel.size,'word')));sel=null;render(1)},
 wBulkF(d){if(!d.f)return newFolder('',[...sel]);const f=P.wf.find(x=>x.id===d.f);f.w=[...new Set([...f.w,...sel])];save();sel=null;D.close();render(1);toast(t('Додано до папки'))},
 wNew(d){newWord({de:d.v||''})},wEdit(d){newWord(P.my.find(c=>c.id===d.w),d.w)},
 wSave(d){const v=k=>$(k)?.value.trim()||'',c={de:v('nde'),ua:v('nua'),ex:v('nex'),exu:v('nexu'),lvl:v('nl')};if(!c.de||!c.ua){toast(t('Потрібні слово й переклад'),'x');return}let id=d.w;if(id){Object.assign(P.my.find(x=>x.id===id),c);Object.assign(W[id],{w:c.de,ua:c.ua,ex:c.ex,exu:c.exu,lvl:c.lvl})}else{id=putMy(c);const f=P.wf.find(x=>x.id===v('nf'));if(f)f.w.push(id)}save();toast(t('Збережено'));fresh();picPick(id)},
 wDel(d){sheetW(`<h2>${t('Видалити «{0}»?',esc(W[d.w].w))}</h2><p>${t('Слово, його картинка й прогрес зникнуть.')}</p><button class="btn wide hold" data-act="wDelOk" data-w="${esc(d.w)}">${ic('close')}<span>${t('Утримуй, щоб видалити')}</span></button><button class="btn line wide" data-act="word" data-w="${esc(d.w)}">${t('Повернутися')}</button>`)},
 wDelOk(d){const id=d.w;P.my=P.my.filter(c=>c.id!==id);P.wf.forEach(f=>f.w=f.w.filter(x=>x!==id));delete P.w[id];delete P.wp[id];delete W[id];forget();if(C){C.q=C.q.filter((x,i)=>i<C.i||x!==id);C.undo=[]}save();D.close();render(1)},
 wPics(d){picPick(d.w)},wPic(d,b){let l=isPhoto(picOf(d.w))||!P.wp[d.w]?.p?[]:picOf(d.w).split(' ').filter(Boolean);l=l.includes(d.n)?l.filter(x=>x!==d.n):[...l,d.n].slice(-2);setWp(d.w,{p:l.join(' ')});D.querySelectorAll('.pics button').forEach(x=>x.setAttribute('aria-pressed',l.includes(x.dataset.n)));fresh()},
 wPicOff(d){setWp(d.w,{p:''});near(d.w);fresh()},wPhoto(){$('wphoto').click()},
 wInF(d,b){const f=P.wf.find(x=>x.id===d.f);f.w=f.w.includes(d.w)?f.w.filter(x=>x!==d.w):[...f.w,d.w];save();b.setAttribute('aria-pressed',f.w.includes(d.w));fresh()},
 wFolder(d){newFolder(d.f)},wFolderSave(d){const n=$('fn').value.trim().slice(0,60);if(!n)return;let f=P.wf.find(x=>x.id===d.f);if(f)f.n=n;else{f={id:newId('f'),n,w:folderAdd||[]};P.wf.push(f)}folderAdd=null;sel=null;save();D.close();render(1)},
 wFolderDel(d){sheetW(`<h2>${t('Видалити папку?')}</h2><p>${t('Слова й прогрес залишаться, зникне лише папка.')}</p><button class="btn wide hold" data-act="wFolderDelOk" data-f="${esc(d.f)}">${ic('close')}<span>${t('Утримуй, щоб видалити')}</span></button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`)},wFolderDelOk(d){P.wf=P.wf.filter(f=>f.id!==d.f);if(opt().f===d.f)P.wo.f='';save();D.close();go('words','sets')},
 wLearnF(d){const c0=coreOf(d.f);if(c0)P.wc[c0.lvl]=1;folder(d.f).w.forEach(id=>{if(W[id]&&!P.w[id])addWord(id)});setOpt({f:d.f});const q=queue().q;if(q.length)startCards(q);else{toast(t('На зараз усе повторено'));go('words','learn')}},
 wShare(d){shareFolder(P.wf.find(f=>f.id===d.f))},wCopy(){const e=$('shl');e.select();navigator.clipboard?.writeText(e.value).then(()=>toast(t('Скопійовано')),()=>document.execCommand('copy'))},
 wGot(){const o=got;if(!o)return;const ids=[...o.w,...o.m.map(([de,ua,ex,exu,lvl])=>P.my.find(m=>norm(m.de)===norm(de))?.id||putMy({de,ua,ex,exu,lvl}))];o.w.forEach(id=>{if(!P.w[id])addWord(id)});const f={id:newId('f'),n:o.n||t('Нова папка'),w:[...new Set(ids)]};P.wf.push(f);got=null;save();go('words','folder/'+f.id)},
 wAddCore(d){const f=coreOf(d.f),l=f.w.filter(id=>!P.w[id]);l.forEach(addWord);P.wc[f.lvl]=1;save();toast(t('Додано слів: {0}',l.length));morph('melt',()=>render(1))},
 wDropCore(d){const f=coreOf(d.f),l=f.w.filter(id=>P.w[id]&&!P.w[id].n&&!P.w[id].k);l.forEach(id=>delete P.w[id]);if(!f.w.some(id=>P.w[id]))delete P.wc[f.lvl];save();toast(t('Прибрано слів: {0}',l.length));morph('melt',()=>render(1))},
 wAddSet(d){const l=SETS[d.s].w.filter(id=>!P.w[id]);l.forEach(addWord);save();toast(t('Додано слів: {0}',l.length));morph('melt',()=>render(1))},
 wPick(d){const id=K.q[K.i];flyOff($('fc'),+d.v?1:-1,d.vx);if(+d.v)P.w[id]={b:0,k:1};else{addWord(id);K.a++;const f=coreOf(K.s);if(f)P.wc[f.lvl]=1}save();K.i++;render(1);checkAch()},
 wForms(d){start(d.s?wTasks(SETS[d.s].w,false):poolTasks(false),{k:'wb'})},wGaps(){start(poolTasks(true),{k:'wb'})},
 wPair(d,b){pair(d,b)},wPairs(){newPairs();render(1)},wPlay(){if(H.on){hStop();render(1)}else hGo()},wSkip(){const on=H.on;hStop();H.i=(H.i+1)%H.l.length;on?hGo():render(1)},
 wCross(){X=newCross();render(1)},wClue(d){X.s=+d.k;render(1);$('cwi')?.focus()},wUml(d){const e=$('cwi');e.value+=d.c1;e.focus()},wTell(){crossTry(1)},
 wRead(){P.rt=$('rt').value.slice(0,2e4);save();if(P.rt.trim())go('words','read/own')},wReadSay(){const s=speechSynthesis.speaking;speechSynthesis.cancel();if(!s)$('rtx').innerText.replace(/\s+/g,' ').split(/(?<=[.!?])\s/).forEach(x=>speak(x,0,'de',()=>{}))},
 wTok(d){const id=lookup(d.v);if(id)return wordSheet(id);newWord({de:d.v,ex:sentence(d.v)})},
 wMore(){sheetW(`${topX(t('Імпорт і експорт'))}<p class="mute sm">${t('Скопіюй стовпці з Excel або вибери файл CSV чи TXT. Порядок: німецьке слово, переклад, приклад, переклад прикладу.')}</p><textarea id="imp" rows="5" placeholder="der Hammer; молоток" aria-label="${t('Слова для імпорту')}"></textarea>${P.wf.length?`<label class="fld"><small>${t('Папка')}</small>${folderSel({id:'impf',none:t('Без папки')})}</label>`:''}<div class="r wrap"><button class="btn sp" data-act="wImp">${t('Додати слова')}</button><button class="btn line sp" data-act="wImpF">${t('Вибрати файл')}</button></div><input type="file" id="impfile" accept=".csv,.txt,.tsv,text/plain,text/csv" hidden><hr>${row({icon:'save',n:t('Зберегти мої картки як CSV'),s:pl(deck().length,'word'),act:'data-act="wExp"'})}`)},
 wImp(){importWords($('imp').value,$('impf')?.value)},wImpF(){$('impfile').click()},wExp(){saveFile('woerter-'+dkey()+'.csv',csv(deck()),'text/csv')}};
for(const k of ['say','ear','all'])WACT['wo-'+k]=(d,b)=>{setOpt({[k]:opt()[k]?0:1});b.setAttribute('aria-checked',!!opt()[k])};
let folderAdd=null;
function newFolder(id='',add=null){folderAdd=add;const f=P.wf.find(x=>x.id===id);sheetW(`${topX(t(f?'Перейменувати':'Нова папка'))}${field('fn',t('Назва папки'),f?.n||'')}<button class="btn wide" data-act="wFolderSave" data-f="${esc(id||'')}">${t('Зберегти')}</button>`);$('fn').focus()}
const sentence=v=>($('rtx')?.innerText||'').split(/(?<=[.!?])\s+|\n+/).find(s=>new RegExp('(?<!\\p{L})'+esr(v)+'(?!\\p{L})','u').test(s))?.trim().slice(0,300)||'';
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='typ')typed();if(e.target.id==='cwf')crossTry()});
document.addEventListener('input',e=>{const i=e.target.id;if(i==='dq'){dq=e.target.value;dn=40;dictList()}else if(i==='nde')newHint();else if(i==='wnote')setWp(e.target.dataset.w,{n:e.target.value.trim()})});
document.addEventListener('change',e=>{const x=e.target,i=x.id;if(i==='wol')setOpt({l:x.value});else if(i==='wof')setOpt({f:x.value});else if(i==='wphoto'&&x.files[0])photo(x.files[0],x.dataset.w);else if(i==='impfile'&&x.files[0]){const f=$('impf')?.value;x.files[0].text().then(s=>importWords(s,f))}});
document.addEventListener('keydown',e=>{if(view!=='words'||D.open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(arg==='cards'&&C&&!cardsOver()){const k=e.key;if(k===' '){if(e.target.closest('button:not(.front)'))return;flip()}else if(k==='ArrowRight')C.open?rate(1):flip();else if(k==='ArrowLeft')C.open?rate(0):flip();else if(k==='ArrowDown')WACT.wCardOut();else if(k==='Backspace'||k==='z'&&(e.ctrlKey||e.metaKey))undo();else if(k==='k'&&!e.ctrlKey&&!e.metaKey)WACT.wType();else return;e.preventDefault()}
 else if(arg.startsWith('pick/')&&K?.q[K.i]&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))WACT.wPick({v:e.key==='ArrowRight'?1:0})});
// press and hold the loudspeaker: slow speech
let hold=0;document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.say-b');if(!b)return;hold=setTimeout(()=>{hold=0;speak(W[b.dataset.w].w,1);b.dataset.held=1},450)});
document.addEventListener('pointerup',()=>{clearTimeout(hold)});document.addEventListener('click',e=>{const b=e.target.closest?.('.say-b');if(b?.dataset.held){delete b.dataset.held;e.stopPropagation();e.preventDefault()}},true);
// text shared from another app (Android, installed version) opens as a new word
function sharedText(){const s=new URLSearchParams(location.search).get('text');if(!s)return;history.replaceState(history.state,'',location.origin+location.pathname+'#words/dict');const v=s.trim().split(/\s+https?:/)[0].trim().replace(/^["„“”«]+|["“”»]+$/g,'').trim();route();v.split(/\s+/).length<=4?newWord({de:v}):(P.rt=v.slice(0,2e4),save(),go('words','read/own'))}
