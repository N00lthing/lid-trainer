// Helpers, language, content, progress. No framework and no build step: plain scripts loaded in order.
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const plain=s=>String(s??'').replace(/\*\*/g,'');
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5,INT=[1,3,7];
const dkey=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const daysAgo=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return +d}; // noon, so clock changes don't shift a day
const eod=()=>{const d=new Date();d.setHours(23,59,59,999);return +d};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};

/* ---------- saved progress ---------- */
const KEY='deutsch-trainer-1';
const blank=()=>({v:1,q:{},days:{},read:{},ach:{},steps:{},did:{},ex:{},c:'a1',lang:'ua',mode:'auto',rm:'all',pos:0,fix:0,best:0,fact:0,sound:1,w:{},my:[],wf:[],wp:{},wo:{},wc:{},reps:0,dn:{},lv:[],lvd:0,gd:0});
let P={...blank(),...read(KEY,{})};if(!KS.includes(P.c))P.c='a1';
let fails=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){if(!fails++)toast(t('Не вдалося зберегти прогрес у цьому браузері'),'x')}};

/* ---------- language: Ukrainian is the source, texts.js holds the interface, data/i18n.js the lessons ---------- */
const LANGS=[['ua','Українська','uk'],['en','English','en'],['de','Deutsch','de']];
const li=()=>P.lang==='en'?1:P.lang==='de'?2:0;
function T(s){if(Array.isArray(s))return s[li()]??'';if(!s||P.lang==='ua'||!/[а-яіїєґ]/i.test(s))return s;const u=UI[s];return u?u[li()-1]:window.TR[P.lang][hash(s)]??s}
const t=(s,...a)=>T(s).replace(/\{(\d)\}/g,(_,i)=>a[i]);
// Topic names are always German, because that is how a lesson or an exam calls them; the translation goes into a small note under the name.
const DE=s=>Array.isArray(s)?s[2]:/[а-яіїєґ]/i.test(s||'')?UI[s]?.[1]??window.TR.de[hash(s)]??s:s;
function noteTo(n,tr){if(P.lang==='de'||!tr)return '';const bare=x=>x.replace(/^(das|der|die) /i,'').toLowerCase();return bare(tr)===bare(n)?'':tr}
const UNITS={task:['завдання','завдання','завдань','task','tasks','Aufgabe','Aufgaben'],question:['питання','питання','питань','question','questions','Frage','Fragen'],mistake:['помилка','помилки','помилок','mistake','mistakes','Fehler','Fehler'],day:['день','дні','днів','day','days','Tag','Tage'],topic:['тема','теми','тем','topic','topics','Thema','Themen'],table:['таблиця','таблиці','таблиць','table','tables','Tabelle','Tabellen'],card:['картка','картки','карток','card','cards','Karte','Karten'],word:['слово','слова','слів','word','words','Wort','Wörter'],min:['хвилина','хвилини','хвилин','minute','minutes','Minute','Minuten']};
function pl(n,u){const w=UNITS[u],d=n%10,h=n%100;return n+' '+(P.lang==='ua'?d===1&&h!==11?w[0]:d>=2&&d<=4&&(h<12||h>14)?w[1]:w[2]:w[(P.lang==='en'?3:5)+(n===1?0:1)])}

/* ---------- content: B = branches (a1a, b1a, b2a grammar, lida key facts, lidb catalogue, wb words, see words.js), ALL = task by id ---------- */
let B={},ALL={};
const V=window.VOCAB,LV=window.LEVELS,LID=window.LID,TH=window.TH;
function buildContent(){
 B={};ALL={};const de=P.lang==='de',en=P.lang==='en';
 const add=(k,c,topics,zones,items)=>{B[k]={k,c,topics,zones,items,order:zones.flatMap(z=>z.t)};for(const i of items){i.k=k;ALL[i.id]=i}};
 const exs=a=>(a||[]).map(x=>{const [d,u]=Array.isArray(x)?[x[0],[x[1],x[2],x[0]]]:x.split(' | ');return [d,de||!u?'':T(u)]});
 for(const c of ['a1','b1','b2']){
  const g=LV[c],a=c+'a';
  add(a,c,Object.fromEntries(Object.keys(g.topics).map(x=>[x,{n:DE(NAMES[x]),tr:noteTo(DE(NAMES[x]),T(GLOSS[x]||NAMES[x])),sub:T(g.topics[x].sub)}])),STEPS[c],
   g.q.map(q=>({id:a+':'+q[0]+'-'+hash(q[1]),t:q[0],de:q[1],tr:de?'':T(q[2]),o:q[3].map((x,j)=>({t:x,ok:!j,w:j?T((q[7]||[])[j-1]):''})),why:T(q[4]),rule:T(q[5]),ex:exs(q[6]),f:T(q[8]),nw:q[9]})));
 }
 const nm=z=>Object.fromEntries(z.flatMap(x=>x.t).map(k=>[k,{n:DE(NAMES[k]),tr:noteTo(DE(NAMES[k]),T(NAMES[k])),sub:''}]));
 add('lida','lid',nm(STEPS.lid),STEPS.lid,LID.s.map((q,i)=>({id:'lida:'+i,t:q[0],de:q[1],tr:de?'':en?q[5]:q[2],o:q[3].map((x,j)=>({t:x,ok:!j})),why:de?q[7]:en?q[6]:q[4]})));
 add('lidb','lid',nm(CATALOG),CATALOG,LID.o.map(o=>({id:'lidb:'+o.n,num:o.n,fix:1,t:o.n.startsWith('BW')?'c-bw':CAT_TOPIC[o.t],de:o.q,tr:de?'':en?o.qe:o.qu,o:o.a.map((x,j)=>({t:x,u:de?'':(en?o.ae:o.au)?.[j],ok:j===o.c})),why:de?o.ed:en?o.ee:o.e,img:o.img})));
 buildWords(add);
}
// tasks of a topic; the lists are sorted out once for each set of tasks, every screen asks for them many times
const byTopic=new WeakMap(),of=(k,x)=>{const a=B[k].items;let m=byTopic.get(a);if(!m){m=new Map();for(const i of a)m.has(i.t)?m.get(i.t).push(i):m.set(i.t,[i]);byTopic.set(a,m)}return [...m.get(x)||[]]};
const word=k=>B[k].c==='lid'?'question':'task';
const NOT_W=k=>k!=='wb';
// the levels a learner has chosen to see (P.lv, empty = all). Hidden ones keep their progress. Words follow their level; with only LiD chosen all words stay.
const SH=()=>{const a=KS.filter(c=>P.lv.includes(c));return a.length?a:KS};
const wordsOn=i=>{const a=SH();return a.every(c=>c==='lid')||a.includes(['a1','b1','b2'][i])};
// all chosen levels are finished: the one to offer next
const nextLv=()=>{const a=SH();if(a.length===KS.length||!a.every(courseDone))return null;const h=KS.filter(c=>!a.includes(c)&&!courseDone(c));return h.find(c=>KS.indexOf(c)>KS.indexOf(a.at(-1)))||h[0]||null};
const seenTask=i=>B[i.k].c==='w'?wordsOn(SETS[i.t]?.z):SH().includes(B[i.k].c);

/* ---------- progress of one task: s right in a row, l last answer, x still in the mistakes queue, d due date ---------- */
function mark(it,ok){
 const s=P.q[it.id]||{s:0},now=Date.now(),h=new Date().getHours();
 if(ok&&s.x&&s.l&&s.d>eod()); // repeated before its day: the return after 1, 3 and 7 days stays
 else if(ok){if(s.l===0)P.fix++;s.s++;s.l=1;if(s.x){if(s.s<=INT.length)s.d=now+INT[s.s-1]*DAY;else{delete s.x;delete s.d}}}
 else{s.s=0;s.l=0;s.x=1;s.d=now}
 P.q[it.id]=s;if(NOT_W(it.k)&&info(it.k,it.t).done)P.dn[it.k+':'+it.t]=1;P.days[dkey()]=(P.days[dkey()]||0)+1;P.best=Math.max(P.best,streak());
 if(h>=23||h<4)P.night=1;if(!navigator.onLine)P.off=1;if(ok&&s.x&&!Object.keys(P.q).some(id=>ALL[id]&&P.q[id].x&&P.q[id].d<=eod()))P.clear=1;save()}
function info(k,x){const a=of(k,x);let seen=0,ok=0,bad=0;for(const i of a){const s=P.q[i.id];if(!s)continue;seen++;s.l?ok++:bad++}
 return {n:a.length,seen,ok,bad,done:!!P.dn[k+':'+x]||passed(k,a.length,seen,ok)}}
// a grammar topic is passed with 80 % right answers in a dozen tasks, the rest is extra practice; once passed it stays passed
const goal=(k,n)=>B[k].c==='lid'?n:Math.min(n,12);
const passed=(k,n,seen,ok)=>n>0&&ok>=goal(k,n)*.8&&(B[k].c==='lid'||ok/seen>=.8);
// topics that were passed before more tasks were added (once)
function keepPassed(){if(P.dv)return;P.dv=1;for(const k in B)if(NOT_W(k))for(const x of B[k].order){const a=of(k,x).filter(i=>!i.nw);if(a.length&&a.filter(i=>P.q[i.id]?.l).length/a.length>=.8)P.dn[k+':'+x]=1}save()}
// mistakes that are not yet fixed for good, whatever their date
const wrong=(k,xs)=>B[k].items.filter(i=>xs.includes(i.t)&&P.q[i.id]?.x);
// a mix from several topics: one task from each in turn
function mix(k,xs,n){const g=shuf(xs).map(x=>pick(k,x,n)),o=[];for(let i=0;o.length<n&&g.some(a=>a[i]);i++)for(const a of g)if(a[i]&&o.length<n)o.push(a[i]);return o}
const cur=k=>B[k].order.find(x=>!info(k,x).done)||null;
const done=k=>B[k].order.filter(x=>info(k,x).done).length;
const doneAll=()=>Object.keys(B).filter(NOT_W).reduce((a,k)=>a+done(k),0);
const stepDone=(c,i)=>{const s=STEPS[c][i].t;return [s.filter(x=>info(c+'a',x).done).length,s.length]};
const courseDone=c=>done(c+'a')===B[c+'a'].order.length;
const know=k=>B[k].items.filter(i=>P.q[i.id]?.l).length;
const readN=c=>CHAPTERS[c].flat().filter(x=>P.read[c+'-'+x]).length;
const units=c=>{const p=[[readN(c),CHAPTERS[c].flat().length],[done(c+'a'),B[c+'a'].order.length]];if(c==='lid')p.push([done('lidb'),B.lidb.order.length]);return {p,a:p.reduce((s,x)=>s+x[0],0),n:p.reduce((s,x)=>s+x[1],0)}};
const due=(c,end=eod())=>Object.keys(P.q).filter(id=>ALL[id]&&P.q[id].x&&P.q[id].d<=end&&(c?B[ALL[id].k].c===c&&(c!=='w'||seenTask(ALL[id])):seenTask(ALL[id]))).sort((a,b)=>P.q[a].d-P.q[b].d).map(id=>ALL[id]);
const started=()=>Object.keys(P.q).length+Object.keys(P.w).length>0;
// Days in a row. One day off within any seven days does not break it; today counts only once something is done.
function streak(){const on=i=>P.days[dkey(daysAgo(i))]>0;let n=0,gap=-9,i=on(0)?0:1;for(;i<5000;i++){if(on(i))n++;else{if(i-gap<7||!on(i+1))break;gap=i}}return n}
// Tasks for a session: last answered wrong first, then new ones, then the rest.
function pick(k,x,n){const g=[[],[],[]];for(const i of of(k,x)){const s=P.q[i.id];g[!s?1:s.l?2:0].push(i)}return g.flatMap(shuf).slice(0,n)}
function checkAch(quiet){const got=[];if(!quiet&&busyNow())return got;if(!toastOn&&toasts.length)nextToast();for(const [,list] of ACH)for(const [id,n,,,f] of list){if(P.ach[id])continue;const [a,b]=f();if(a>=b){P.ach[id]=Date.now();save();got.push([id,n]);if(!quiet){play('ach');toast(t('Нове досягнення: {0}',T(n)),'cup2',()=>go('achievements'))}}}return got}
const achN=()=>Object.keys(P.ach).length,achAll=()=>ACH.reduce((a,x)=>a+x[1].length,0);

/* ---------- progress of the two older trainers (same address, so the same storage) ---------- */
function oldProgress(){const out={};
 for(const [key,pre] of [['dtS_b1','b1a:'],['dtS_b2','b2a:'],['dtS_b1v','b1b:'],['dtS_b2v','b2b:'],['lidS','lida:'],['lidO','lidb:']])for(const [k,s] of Object.entries(read(key,{})||{})){let id=pre+k;if(!ALL[id])id=HASHES[id.split('-').pop()]||id;if(s&&s.last!=null&&ALL[id]&&!P.q[id])out[id]=s.last?{s:Math.max(1,Math.min(s.r||1,2)),l:1}:{s:0,l:0,x:1,d:Date.now()}}
 return out}
function importOld(){const o=oldProgress(),r=read('dtRead',{})||{};Object.assign(P.q,o);for(const c of ['b1','b2'])for(const id in r[c]||{})P.read[c+'-'+id]=1;P.old=1;const c0=Object.keys(o).map(id=>B[ALL[id].k].c).find(c=>c!=='w');if(c0)P.c=c0;P.wm=0;moveWords();P.dv=0;keepPassed();for(const c of KS)STEPS[c].forEach((s,i)=>{const [a,b]=stepDone(c,i);if(a===b)P.steps[c+'-'+i]=1});save();return Object.keys(o).length}

/* ---------- small pieces of interface ---------- */
const ICON={route:'M6 17 A2 2 0 1 1 5.990 17 Z M18 3 A2 2 0 1 1 17.990 3 Z M8 19 H15 A3.500 3.500 0 0 0 15 12 H9 A3.500 3.500 0 0 1 9 5 H16',exam:'M7 4 H17 A2 2 0 0 1 19 6 V18 A2 2 0 0 1 17 20 H7 A2 2 0 0 1 5 18 V6 A2 2 0 0 1 7 4 Z M9 9 H15 M9 13 H15 M9 17 H12',table:'M6 5 H18 A2 2 0 0 1 20 7 V17 A2 2 0 0 1 18 19 H6 A2 2 0 0 1 4 17 V7 A2 2 0 0 1 6 5 Z M4 10 H20 M10 10 V19',warn:'M12 4 L21 20 H3 Z M12 10 V14.500 M12 17.200 V17.300',updown:'M8 10 L12 6 L16 10 M8 14 L12 18 L16 14',home:'M4 11 12 4 20 11 M6 9.5 V20 H18 V9.5 M10 20 V14 H14 V20',repeat:'M4 12 A8 8 0 0 1 18.5 7.5 M19 3.5 V8 H14.5 M20 12 A8 8 0 0 1 5.5 16.5 M5 20.5 V16 H9.500',back:'M15 5 L8 12 L15 19',next:'M9 5 L16 12 L9 19',close:'M6 6 L18 18 M18 6 L6 18',ok:'M5 12.5 L10 17.5 L19 7',x:'M7 7 L17 17 M17 7 L7 17',bell:'M6 16 V11 A6 6 0 0 1 18 11 V16 L20 18 H4 Z M10 21 H14',set:'M4 7 H13 M17 7 H20 M15 5 V9 M4 17 H7 M11 17 H20 M9 15 V19',moon:'M19 14.5 A8 8 0 1 1 9.5 5 A6.5 6.5 0 0 0 19 14.5 Z',sun:'M12 8 A4 4 0 1 1 11.99 8 Z M12 2.500 V4.500 M12 19.500 V21.500 M2.500 12 H4.500 M19.500 12 H21.500 M5.300 5.300 L6.700 6.700 M17.300 17.300 L18.700 18.700 M18.700 5.300 L17.300 6.700 M6.700 17.300 L5.300 18.700',find:'M10.5 4 A6.5 6.5 0 1 1 10.49 4 Z M15.5 15.5 L20 20',phone:'M8 3 H16 A2 2 0 0 1 18 5 V19 A2 2 0 0 1 16 21 H8 A2 2 0 0 1 6 19 V5 A2 2 0 0 1 8 3 Z M11 18 H13',cloud:'M7 18 A4 4 0 0 1 7 10 A5 5 0 0 1 16.5 9 A4.5 4.5 0 0 1 17 18 Z M4 4 L20 21',book:'M12 6 C10 4.5 7 4 4 4.5 V18.5 C7 18 10 18.5 12 20 C14 18.5 17 18 20 18.5 V4.5 C17 4 14 4.5 12 6 V20',clock:'M12 4 A8 8 0 1 1 11.99 4 Z M12 8 V12.5 L15 14.5',bulb:'M9 17 C9 14.5 6.5 13.5 6.5 10 A5.5 5.5 0 0 1 17.5 10 C17.5 13.5 15 14.5 15 17 Z M10 20.5 H14',fire:'M12 3.5 C13 7 17.5 9 17.5 14 A5.5 5.5 0 0 1 6.5 14 C6.5 12 7.5 10.5 8.5 9.5 C9 11 9.8 11.5 10.5 11.5 C11.5 9.5 11 6 12 3.5 Z',cup2:'M8 4 H16 V10 A4 4 0 0 1 8 10 Z M8 6 H4.5 C4.5 9 6 10.5 8.2 10.8 M16 6 H19.5 C19.5 9 18 10.5 15.8 10.8 M12 14 V19 M8.5 20 H15.5',ask:'M8.5 9 A3.5 3.5 0 1 1 13.5 12.2 C12.4 12.8 12 13.4 12 14.8 M12 18.6 V18.8',word:'M4 18 L8.5 6 L13 18 M5.7 14 H11.3 M20 11 V18 M20 14.5 A3 3 0 1 1 14 14.5 A3 3 0 1 1 20 14.5',flag:'M6 21 V4 H18 L15 8.5 L18 13 H6',menu:'M4 7 H20 M4 12 H20 M4 17 H14',spark:'M11 4 C11.6 9 13 10.4 18 11 C13 11.6 11.6 13 11 18 C10.4 13 9 11.6 4 11 C9 10.4 10.4 9 11 4 Z M18.5 16 V21 M16 18.5 H21',cup:'M5 9 H16 V14 A5 5 0 0 1 11 19 H10 A5 5 0 0 1 5 14 Z M16 10.5 H18 A2.5 2.5 0 0 1 18 15.5 H15.8 M8.5 3.5 V6 M12.5 3.5 V6',screen:'M4 5 H20 V17 H4 Z M8.5 20.5 H15.5 M10.5 8.5 L14.5 11 L10.5 13.5 Z',note:'M9 18 V6 L19 4 V16 M9 18 A2.5 2.5 0 1 1 4 18 A2.5 2.5 0 1 1 9 18 M19 16 A2.5 2.5 0 1 1 14 16 A2.5 2.5 0 1 1 19 16 M9 10 L19 8',vol:'M4 9.500 H7.500 L12 5.500 V18.500 L7.500 14.500 H4 Z M15 9 A4.200 4.200 0 0 1 15 15 M17.500 6.500 A7.800 7.800 0 0 1 17.500 17.500',mute:'M4 9.500 H7.500 L12 5.500 V18.500 L7.500 14.500 H4 Z M15.500 9.500 L20.500 14.500 M20.500 9.500 L15.500 14.500',link:'M10 5 H5 V19 H19 V14 M13 4.500 H19.500 V11 M19 5 L11 13',talk:'M4 5 H20 V16 H12 L7.500 20 V16 H4 Z M8 9 H16 M8 12 H13',plus:'M12 5 V19 M5 12 H19',folder:'M4 6 H10 L12 8.500 H20 V19 H4 Z',chart:'M5 20 V12 M12 20 V5 M19 20 V9',grid:'M4 4 H20 V20 H4 Z M4 12 H20 M12 4 V20',undo:'M9 5 L4.500 9.500 L9 14 M5 9.500 H14 A5 5 0 0 1 14 19.500 H9',key:'M3 6 H21 V18 H3 Z M7 10 H7.100 M11 10 H11.100 M15 10 H15.100 M8 14 H16',mic:'M12 3.500 A3 3 0 0 1 15 6.500 V11 A3 3 0 0 1 9 11 V6.500 A3 3 0 0 1 12 3.500 Z M6 11 A6 6 0 0 0 18 11 M12 17 V20.500',save:'M12 4 V15 M7.500 10.500 L12 15 L16.500 10.500 M5 19.500 H19'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const LOGO='<svg class="logo" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" fill="#000"/><g transform="translate(16 16)" fill="none" stroke="#fc0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path stroke="#d00" d="M22 86C22 66 48 70 48 50"/><path d="M74 86C74 66 48 70 48 50"/><path d="M48 54V44"/><circle cx="48" cy="20" r="10" stroke-width="8"/></g></svg>';
const badge=c=>`<span class="badge" data-c="${c}">${COURSES[c].badge}</span>`;
const bar=(a,n)=>`<span class="bar"><i style="width:${n?Math.max(a?4:0,a/n*100):0}%"></i></span>`;
// One list row: icon or badge, title, small text, arrow
const row=(o)=>`<${o.href?`a href="${esc(o.href)}" target="_blank" rel="noopener"`:'button'} class="row" ${o.act||''}>${o.icon?ic(o.icon,o.on?'on':''):o.c?badge(o.c):''}<span class="sp"><b>${o.n}</b>${o.s?`<small>${o.s}</small>`:''}</span>${ic('next','go')}</${o.href?'a':'button'}>`;
// one line of a plain list: icon or badge, title, small text, a number at the end
const li2=o=>`<button class="li" ${o.act||''}>${o.icon?`<span class="lw">${ic(o.icon)}</span>`:badge(o.c)}<span class="sp"><b>${o.n}</b>${o.s?`<small>${o.s}</small>`:''}</span>${o.x||''}${o.v!==undefined?`<span class="v">${o.v}</span>`:''}${ic('next','go')}</button>`;
const seg=(attr,opts,on,label)=>`<div class="seg" role="group" aria-label="${esc(label)}">${opts.map(([v,l])=>`<button ${attr}="${v}" aria-pressed="${String(v)===String(on)}">${l}</button>`).join('')}</div>`;
const table=(h,r,cls='')=>`<div class="tw"><table class="${cls||(h.length<4?'fit':'')}"><thead><tr>${h.map(x=>`<th>${fmt(T(x))}</th>`).join('')}</tr></thead><tbody>${r.map(y=>`<tr>${y.map(x=>`<td>${fmt(T(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
let toasts=[],toastOn=0;
function toast(text,icon='ok',act){toasts.push([text,icon,act]);if(!toastOn)nextToast()}
// Achievement notes wait until the exercise is over
const busyNow=()=>run&&!run.over||C&&view==='words'&&!cardsOver();
function nextToast(){const i=toasts.findIndex(x=>x[1]!=='cup2'||!busyNow()),x=i<0?0:toasts.splice(i,1)[0],el=$('toast');if(!x){toastOn=0;return}toastOn=1;el.innerHTML=`<button>${ic(x[1])}<span>${esc(x[0])}</span></button>`;el.firstChild.onclick=()=>{el.className='';x[2]&&x[2]()};el.className=x[1]==='cup2'?'on ach':'on';setTimeout(()=>{el.className='';setTimeout(nextToast,300)},3200)}
