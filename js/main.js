// Navigation, clicks, theme, installing.
let view='home',arg='';
const D=$('dlg');
function ask(h,cls=''){const was=D.open?picks(D):[];D.className=cls+(D.open?' new':'');D.innerHTML=h;glide(D,was);D.dataset.c=run?.c||P.c;if(!D.open)D.showModal()}
const isDark=()=>P.mode==='dark'||P.mode==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches;
// Android paints the strip under an installed app in the manifest's theme_color, which cannot depend on the theme. So the app
// links the manifest of the chosen theme (same id, still the same app); on "auto" there is no colour and the phone's own theme decides.
const MAN=document.querySelector('link[rel=manifest]'),MAN0=MAN?.getAttribute('href');
function theme(){const d=isDark(),mf=MAN0&&(['light','dark'].includes(P.mode)?MAN0.replace('manifest.',`manifest-${P.mode}.`):MAN0);if(mf&&MAN.getAttribute('href')!==mf)MAN.setAttribute('href',mf);document.documentElement.style.setProperty('--z',P.z||1);document.documentElement.dataset.theme=d?'dark':'light';document.querySelector('meta[name=theme-color]').content=d?'#132b3a':'#c3d6dc';$('themeBtn').innerHTML=ic(d?'sun':'moon');$('themeBtn').setAttribute('aria-label',t(d?'Світла тема':'Темна тема'))}
// the level the menu shows right now
const levelNow=()=>{const L=SH();return COURSES[view]&&view!=='w'?view:L.includes(P.c)?P.c:L[0]};
function shell(v){const n=due().length,k=cardsDue(),L=SH(),pc=levelNow(),up={theory:'theory',prep:'prep',step:'practice',answers:'theory'}[view],part=up||(COURSES[view]?PART[view]:''),at=up?pc:view;
 // phones: home, the levels, words, mistakes. Large screens: the level is chosen above, its parts are in the menu
 const T1=(go,i,s,l,o={})=>`<button data-go="${go}" ${o.a?`data-a="${o.a}"`:''} class="${o.cl||''}" ${(o.a?at===go&&part===o.a:v.tab===go&&!['tools','achievements','settings','find'].includes(view))?'aria-current="page"':''}>${i}<span class="sh">${s}</span><span class="lg">${l}</span>${o.n?`<i class="n">${o.n>99?'99+':o.n}</i>`:''}</button>`,
  part1=(a,i,l)=>T1(pc,ic(i),'',t(l),{a,cl:'do'}),pills=['tabs','extra'].map(x=>[x,pillAt(x)]);
 $('tabs').innerHTML=`<p class="glab">${t('Навчання')}</p>`+T1('home',ic('home'),t('Головна'),t('Головна'))+part1('practice','route','Маршрут')+part1('theory','book','Теорія')+L.map(c=>T1(c,badge(c),t(COURSES[c].tab),'',{cl:'mo'})).join('')+T1('words',ic('word'),t('Слова'),t('Слова'),{n:k})+T1('mistakes',ic('repeat'),t('Помилки'),t('Помилки'),{n})+part1('prep','exam','Іспит');
 $('tabs').style.setProperty('--n',L.length+3);$('tabs').classList.toggle('many',L.length>2);$('tabs').setAttribute('aria-label',t('Розділи'));$('extra').setAttribute('aria-label',t('Під рукою'));
 $('lvl').innerHTML=`${badge(pc)}<span class="sp"><b>${esc(COURSES[pc].name)}</b><small>${t('{0} з {1} тем',done(pc+'a'),B[pc+'a'].order.length)}</small></span>${ic('updown')}`;
 $('extra').innerHTML=`<p class="glab">${t('Під рукою')}</p>`+(pc==='lid'?'':part1('ref','table','Довідник'))+[['tools','link','Корисності'],['achievements','cup2','Досягнення'],['settings','set','Налаштування']].map(([k,i,l])=>`<button data-go="${k}" ${view===k?'aria-current="page"':''}>${ic(i)}<span class="lg">${t(l)}</span></button>`).join('')+(standalone()?'':`<button data-act="install">${ic('phone')}<span class="lg">${t('Встановити як додаток')}</span></button>`);
 $('findBtn').style.visibility=view==='find'?'hidden':'';$('findBtn').innerHTML=ic('find')+`<span>${t('Знайди слово, тему або правило')}</span>`;$('findBtn').setAttribute('aria-label',t('Пошук'));$('lead').innerHTML=v.back?`<button class="ico" data-act="back" aria-label="${t('Назад')}">${ic('back')}</button>`:`<button class="ico" data-act="menu" aria-label="${t('Меню')}">${ic('menu')}</button>`;
 pills.forEach(x=>pillGo(...x));$('ttl').textContent=v.title||'Integration App';document.title=(v.title?v.title+' · ':'')+'Integration App';document.documentElement.lang=LANGS.find(l=>l[0]===P.lang)[2];document.body.classList.toggle('quiz',!!v.quiz);theme()}
// a view slides in only the first time it is opened, later it just fades in; questions do neither
let now={},shown='',noFade=0,task=0,turn=0;const met=new Set();
// tab switchers: the marker slides from the old choice to the new one, and what the tab shows comes in from that side
const picks=R=>[...R.querySelectorAll('.seg,.modes')].map(s=>{const l=[...s.children],i=l.findIndex(b=>b.getAttribute('aria-pressed')==='true'),b=l[i];return{s,b,i,n:l.length,x:b?b.offsetLeft:0,w:b?b.offsetWidth:0}});
function glide(R,was,old){let turned=0;picks(R).forEach((p,k)=>{const o=was[k];if(!o||!o.b||!p.b||o.n!==p.n||o.i===p.i)return;
 if(p.s.matches('.seg')){p.b.style.setProperty('--dx',o.x-p.x+'px');p.b.style.setProperty('--sx',o.w/p.w);p.b.classList.add('glide')}
 if(p.b.dataset.go||p.b.dataset.rm){let e=p.s;while(e.parentElement!==R)e=e.parentElement;if(old&&!turned&&p.w){turned=1;slide(R,old,p.i>o.i?1:-1,[...R.children].indexOf(e)+1)}else{R.style.setProperty('--from',p.i>o.i?'1rem':'-1rem');R.classList.add('tab')}}});return turned}
// Neighbouring pages: the old one leaves to one side while the new one comes in from the other, edge to edge. n: how many first
// blocks (title, tab switcher) stay where they are. The old page is the real one, moved to a layer of its own under the bars.
let past=null;
const lift=M=>{const b=M.getBoundingClientRect(),el=M.cloneNode(false);el.removeAttribute('id');el.classList.remove('in','tab','swap','ask');el.append(...M.childNodes);return{b,el}};
function slide(M,{b,el},d,n=0){past?.();const L=document.createElement('div'),k={duration:460,easing:'cubic-bezier(.35,.1,.15,1)',fill:'both'},w=b.width;L.className='past';L.inert=true;L.setAttribute('aria-hidden','true');L.style.cssText=`left:${b.left}px;width:${w}px`;
 el.style.cssText+=`;position:absolute;left:0;top:${b.top}px;width:${w}px;min-height:0`;[...el.children].slice(0,n).forEach(e=>e.style.visibility='hidden');L.append(el);
 const a=[...M.children].slice(n).map(e=>e.animate([{transform:`translateX(${d*w}px)`},{transform:'none'}],k)),o=el.animate([{transform:'none'},{transform:`translateX(${-d*w}px)`}],k);
 M.classList.add('slide');past=()=>{past=null;clearTimeout(T);a.forEach(x=>x.cancel());o.cancel();L.remove();M.classList.remove('slide')};const T=setTimeout(()=>past?.(),k.duration+20);queueMicrotask(()=>document.body.append(L))}
function render(keep){now=VIEW[view](arg);const M=$('main'),same=view===shown,was=same?picks(M):[];shown=view;M.classList.remove('in','tab','swap','ask');const was0=task,bar0=same&&now.quiz&&M.querySelector('.qh .bar i')?.style.width;task=!!now.quiz;if(busyNow()&&$('toast').className==='on ach')$('toast').className='';if(now.c)M.dataset.c=now.c;else delete M.dataset.c;const y0=scrollY,old=(same||turn)&&!calm()&&!was0&&!now.quiz&&M.firstChild?lift(M):null;past?.();M.style.minHeight='';shell(now);M.innerHTML=now.h;
 if(!keep){if(!now.quiz&&!met.has(view)){met.add(view);M.classList.add('in')}else if(now.quiz&&!noFade)M.classList.add('ask');scrollTo(0,0)}
 const tabbed=glide(M,was,old);
 if(tabbed&&!keep&&y0){M.style.minHeight=y0+innerHeight-M.offsetTop+'px';scrollTo(0,y0)}else if(turn&&old&&!tabbed)slide(M,old,turn);
 // another page of the same section, or the end of a round
 if((!keep||was0)&&!now.quiz&&!noFade&&!M.matches('.in,.tab,.slide'))M.classList.add('swap');
 if(bar0&&!calm()){const b=M.querySelector('.qh .bar i');if(b&&b.style.width!==bar0)b.animate([{width:bar0},{width:b.style.width}],{duration:500,easing:'cubic-bezier(.3,.35,.15,1)'})}
 if(!M.querySelector('h1'))M.insertAdjacentHTML('afterbegin',`<h1 class="vh">${esc(now.title||'Integration App')}</h1>`);
 if(view==='home')drawMap();if($('res'))search();if(now.after)now.after()}
function go(v,a=''){const h='#'+v+(a?'/'+a:'');if(location.hash===h)render();else location.hash=h}
function route(){if(D.open)D.close();const [v,...r]=location.hash.slice(1).split('/');
 if(v==='home'&&view==='home'&&!run&&$('map')){arg=r.join('/');zoomMap(arg);return}
 if(v==='session'&&!run){history.replaceState(history.state,'',location.origin+location.pathname+'#home');return route()}
 if(v!=='session'&&run){clearInterval(tick);run=null}setTimeout(checkAch,600);
 leaveWords(v+'/'+r.join('/'));const pv=view;view=VIEW[v]?v:'home';arg=r.join('/');if(pv!==view)lq='';if(COURSES[view]&&P.c!==view&&SH().includes(view)){P.c=view;save()}render()}
// Every page of the browser history has a number: a higher one means forward, a lower one back. Going back returns to the place where the page was left.
history.scrollRestoration='manual';
let hist=history.state?.n||0,returning=0;const spots={},hashes={},spot0=JSON.parse(sessionStorage.getItem('place')||'null');
addEventListener('scroll',()=>{spots[hist]=scrollY},{passive:true});addEventListener('pagehide',()=>sessionStorage.setItem('place',JSON.stringify([hist,scrollY])));
function move(){const h=location.hash||'#home',last=hist;let n=history.state?.n,back=returning,y=0;returning=0;
 if(n===undefined){if(back)y=spots[Object.keys(hashes).filter(k=>hashes[k]===h).pop()]||0;n=last+1;history.replaceState({n},'')}else{back=n<last;y=spots[n]||0}
 hist=n;hashes[n]=h;spots[n]=y;return {back,y}}
// One picture of the page turns into the next. way: on, back (with a small step to the side) or melt (only a fade)
function morph(way,f,end){if(!document.startViewTransition||document.hidden){f();end?.();return}
 document.documentElement.dataset.way=calm()?'melt':way;const v=document.startViewTransition(()=>{noFade=1;try{f()}finally{noFade=0}});for(const p of [v.ready,v.updateCallbackDone,v.finished])p.catch(()=>{});if(end)v.finished.then(end,end)}
// On phones all pages lie side by side: in the order of the bottom menu, and what opens from a page lies to its right. The bars stay still.
// Large screens, tasks (they hide the top bar) and pages opened from a window melt instead.
const taskAt=/^#(session|words\/(cards|pick))/,phone=()=>matchMedia('(max-width:899px)').matches;
function travel(){const was=view,m=move(),show=()=>{route();if(m.y)scrollTo(0,m.y)},to=location.hash.slice(1).split('/')[0]||'home',
  tab=[...$('main').querySelectorAll('.seg>[data-go],.modes>[data-go]')].some(b=>b.offsetWidth&&'#'+b.dataset.go+(b.dataset.a?'/'+b.dataset.a:'')===location.hash);
 if(to==='home'&&was==='home'||to===was&&tab){show();return}
 if((to==='find')!==(was==='find')&&!D.open&&!taskAt.test(location.hash)){met.add(VIEW[to]?to:'home');const field=()=>$('main').querySelector('.find'),btn=()=>$('findBtn'),open=to==='find';linked('find',open?btn():field(),open?field:btn,(f,end)=>morph('melt',()=>f(show),end));return}
 if(phone()&&!calm()&&!D.open&&!task&&!taskAt.test(location.hash)){const l=[...$('tabs').children].filter(b=>b.offsetWidth).map(b=>b.dataset.go),a=l.indexOf(now.tab),z=l.indexOf(to);
  turn=a>=0&&z>=0&&a!==z?Math.sign(z-a):m.back?-1:1;met.add(VIEW[to]?to:'home');noFade=1;try{show()}finally{noFade=turn=0}return}
 if(document.startViewTransition&&!document.hidden)met.add(VIEW[to]?to:'home');
 linked('go',taskAt.test(location.hash)&&!D.open?justPressed():null,()=>$('main').querySelector('.qh .bar'),(f,end)=>morph(D.open?'melt':m.back?'back':'on',()=>f(show),end))}
addEventListener('hashchange',travel);
// a clip that cannot load (first time without network) gives way to the usual drawing
addEventListener('error',e=>{const c=e.target.closest?.('.clip');if(c&&window.CLIPS){const id=e.target.dataset.w,k=CLIPS[id];delete CLIPS[id];c.outerHTML=pic(id,'l');CLIPS[id]=k}},true);

const stepTopics=(c,i)=>i===''?B[c+'a'].order:STEPS[c][i].t;
// a passed topic: go through all of it again, only through the mistakes, or take tasks not seen yet
const onlyWrong=(k,xs)=>{const n=wrong(k,xs).length;return n?`<button class="btn line wide" data-act="wrong" data-k="${k}" data-t="${xs}">${t('Тільки помилки: {0}',n)}</button>`:`<p class="r mute sm">${ic('ok')}${t('Невиправлених помилок тут немає.')}</p>`};
const repeats=(k,xs,i)=>`<button class="btn wide" data-act="all" data-k="${k}" data-t="${xs[0]}">${t('Повторити всю тему: {0}',pl(i.n,word(k)))}</button>${onlyWrong(k,xs)}${i.n>i.seen?`<button class="btn line wide" data-act="fresh" data-k="${k}" data-t="${xs[0]}">${t('Ще не бачені: {0}',i.n-i.seen)}</button>`:''}`;
const taps={n:0,t:0};
let installEvent=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
addEventListener('appinstalled',()=>{P.inst=1;save();toast(t('Додаток встановлено'));if(view!=='session')render(1)});
const firstTour=()=>{if(!P.gd&&!started())setTimeout(guide,700)};
const ACT={
 back(){const h='#'+now.back;if(hashes[hist-1]===h)history.back();else{returning=1;go(now.back)}},menu(){ask(`<div class="r head"><button data-act="logo" class="lg-b" aria-label="Integration App">${LOGO}</button><b class="h2 sp">Integration App</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>
  ${row({c:levelNow(),n:t('Мої рівні'),s:t('Перемкнути, показати або сховати'),act:'data-act="levels"'})}${row({icon:'cup2',n:t('Досягнення'),s:t('{0} з {1} отримано',achN(),achAll()),act:'data-go="achievements"'})}${row({icon:'book',n:t('Довідник'),s:t('Таблиці форм і відмінків'),act:`data-go="${P.c!=='lid'&&SH().includes(P.c)?P.c:SH().find(c=>c!=='lid')||'b1'}" data-a="ref"`})}${row({icon:'link',n:t('Корисності'),s:t('Перевірка текстів, словники, новини'),act:'data-go="tools"'})}${row({icon:'set',n:t('Налаштування'),s:t('Мова, вигляд, копія прогресу'),act:'data-go="settings"'})}${standalone()?'':row({icon:'phone',n:t('Встановити як додаток'),s:t('Працює і без мережі'),act:'data-act="install"'})}
  <div class="card r"><span class="sp"><b>${t('Темна тема')}</b><small>${t('Легше для очей увечері')}</small></span>${switcher('dark',isDark(),t('Темна тема'))}</div><span class="grow"></span>${seg('data-lang',LANGS.map(l=>[l[0],l[1]]),P.lang,t('Мова інтерфейсу й підказок'))}`,'drawer')},
 shut(){D.close()},dark(){P.mode=isDark()?'light':'dark';save();morph('melt',()=>{theme();if(D.open)D.querySelector('[data-act=dark]')?.setAttribute('aria-checked',isDark())})},
 logo(){const n=Date.now();taps.n=n-taps.t<900?taps.n+1:1;taps.t=n;document.querySelectorAll('.lg-b .logo').forEach(e=>{e.classList.remove('hop');void e.getBoundingClientRect();e.classList.add('hop')});if(taps.n>=7){P.logo=1;save();if(D.open)D.close();checkAch()}},
 fact(){P.fact=(P.fact+1)%FACTS.length;save();document.querySelectorAll('.fact').forEach(e=>{e.outerHTML=fact()})},
 achievements(){go('achievements')},
 levels(){const b=$('lvl').getBoundingClientRect(),now=levelNow();D.style.setProperty('--x',b.left+'px');D.style.setProperty('--y',b.bottom+'px');
  ask(`<div class="r"><b class="h2 sp">${t('Мої рівні')}</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div><div class="lvs">${KS.map(c=>{const on=SH().includes(c),p=done(c+'a'),n=B[c+'a'].order.length;return `<div class="lvr${on?'':' off'}" data-c="${c}"><button class="to" data-act="toLevel" data-c="${c}" ${c===now?'aria-current="true"':''}>${badge(c)}<span class="sp"><b>${esc(COURSES[c].name)}</b><span class="r">${bar(p,n)}<small>${p} / ${n}</small></span></span></button><button class="sw" role="switch" data-act="level" data-c="${c}" aria-checked="${on}" aria-label="${esc(t('Показувати {0}',COURSES[c].name))}"><i></i></button></div>`}).join('')}</div><p class="mute sm">${t('Прихований рівень зникає з меню, карти, слів і помилок. Прогрес лишається.')}</p>`,'sheet drop')},
 // switch the course: a course page opens the same part of the other level, any other page stays where it is
 toLevel({c}){const part=COURSES[view]&&view!=='w'?PART[view]||'practice':{theory:'theory',prep:'prep',step:'practice',answers:'theory'}[view],a=SH();D.close();
  if(!a.includes(c)){P.lv=KS.filter(k=>a.includes(k)||k===c);if(P.lv.length===KS.length)P.lv=[]}P.lvd=1;P.c=c;save();
  if(view==='session'){if(run&&!run.over)leave('#'+c);else go(c,'practice')}else if(part||!matchMedia('(min-width:900px)').matches&&view!=='home')go(c,part==='ref'&&c==='lid'?'practice':part||'practice');else if(view==='home'&&arg)go('home',c);else render(1)},
 station(d){const {k,t:x}=d,i=info(k,x),th=theoryLink(k,x),lid=B[k].c==='lid';D.dataset.c=B[k].c;ask(`<div class="r">${badge(B[k].c)}<span class="sp"><b class="h2" lang="de">${esc(nameOf(k,x))}</b>${note(trOf(k,x),'mute sm')}</span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>${B[k].topics[x].sub?`<p class="mute sm">${esc(B[k].topics[x].sub)}</p>`:''}<p class="sm">${t('Знаєш {0} з {1}',i.ok,i.n)}${i.bad?' · '+pl(i.bad,'mistake'):''}</p>${bar(i.ok,i.n)}${i.done?repeats(k,[x],i):`<button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t(i.seen?'Продовжити':'Почати')}</button>${wrong(k,[x]).length?onlyWrong(k,[x]):''}`}${th?`<button class="btn line wide" data-go="${th}">${t(th[0]==='w'?'Усі слова':'Теорія')}</button>`:''}${lid?`<button class="btn line wide" data-go="answers" data-a="${k}/${x}">${t('Питання з відповідями')}</button>`:''}`,'sheet');D.dataset.c=B[k].c},
 steps(d){const k=d.c+'a',xs=stepTopics(d.c,d.i);ask(`<div class="r"><span class="sp"><b class="h2">${t(d.i===''?'Усі теми разом':STEPS[d.c][d.i].n)}</b></span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div><p class="mute sm">${t('Завдання з різних тем упереміш. Так легше навчитися розрізняти правила.')}</p><button class="btn wide" data-act="mix" data-c="${d.c}" data-i="${d.i}">${t('Упереміш: {0}',pl(Math.min(20,B[k].items.filter(i=>xs.includes(i.t)).length),word(k)))}</button>${onlyWrong(k,xs)}`,'sheet');D.dataset.c=d.c},
 mix(d){if(D.open)D.close();start(mix(d.c+'a',stepTopics(d.c,d.i),20),{k:d.c+'a'})},
 all(d){if(D.open)D.close();start(shuf(of(d.k,d.t)),{k:d.k,t:d.t})},
 fresh(d){if(D.open)D.close();start(shuf(of(d.k,d.t).filter(i=>!P.q[i.id])).slice(0,10),{k:d.k,t:d.t})},
 wrong(d){if(D.open)D.close();const xs=d.t.split(',');start(shuf(wrong(d.k,xs)).slice(0,20),{k:d.k,...(xs.length===1?{t:xs[0]}:{})})},
 again(){start(shuf(run.miss.map(q=>q.it)),{k:run.k,t:run.t,tab:run.tab,ret:run.ret})},
 topic(d){if(D.open)D.close();start(pick(d.k,d.t,10),{k:d.k,t:d.t})},
 review(d){if(COURSES[d.f]){start(due(d.f).slice(0,15),{tab:'mistakes'});return}const g=[...SH(),'w'].map(c=>due(c)),o=[];for(let i=0;o.length<15&&g.some(x=>x[i]);i++)for(const x of g)if(x[i]&&o.length<15)o.push(x[i]);start(shuf(o),{tab:'mistakes'})},
 reviewTopic(d){start(due().filter(i=>i.k===d.k&&i.t===d.t).slice(0,15),{k:d.k,tab:'mistakes'})},
 seq(){start([...LID.o.keys()].slice(0,20).map(i=>ALL['lidb:'+LID.o[(P.pos+i)%LID.o.length].n]),{k:'lidb',seq:1})},
 exam(d){const c=d.c;ask(`<h2>${t(COURSES[c].exam)}</h2><p>${t(c==='lid'?'33 питання: 30 загальних і 3 про Баден-Вюртемберг. 60 хвилин, без перекладу. Для тесту потрібно 15 правильних, для громадянства 17.':'20 завдань з усіх тем граматики упереміш. Пояснення будуть у кінці. Це перевірка тем, а не копія справжнього іспиту.')}</p><button class="btn wide" data-act="goExam" data-c="${c}">${t('Почати')}</button><button class="btn line wide" data-act="shut">${t('Не зараз')}</button>`,'sheet');D.dataset.c=c},
 goExam(d){D.close();const c=d.c;if(c==='lid'){const g=B.lidb.items;start([...shuf(g.filter(i=>i.t!=='c-bw')).slice(0,30),...shuf(g.filter(i=>i.t==='c-bw')).slice(0,3)],{k:'lidb',exam:1,min:60})}else start(shuf(B[c+'a'].items).slice(0,20),{k:c+'a',exam:1})},
 hint(){const q=run.L[run.i];q.hint=1;$('hint').innerHTML=hintText(q.it);document.querySelectorAll('.opt').forEach((b,i)=>b.innerHTML=optText(q.o[i],1))},
 rule(d,b){const r=document.querySelector('.fb .rule'),o=r.hidden;r.hidden=!o;b.setAttribute('aria-expanded',o);document.querySelector('.fb').classList.toggle('open',o);if(o)r.scrollIntoView({block:'nearest',behavior:smooth()})},
 next(){if(run.i<run.L.length-1){run.i++;render()}else finish()},fwd(){run.i++;render()},flag(){const q=run.L[run.i];q.m=!q.m;render(1)},
 submit(){const l=run.L.filter(q=>q.a===null).length;ask(`<h2>${t('Здати роботу?')}</h2><p>${l?t('Без відповіді: {0}. Вони зарахуються як помилки.',l):t('На всі питання є відповідь.')}</p><button class="btn wide" data-act="doSubmit">${t('Здати')}</button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,'sheet')},doSubmit(){D.close();finish()},
 quit(){leave(run.ret)},close(){location.hash=run.ret},leave(d){D.close();location.hash=d.h},
 toStep(){go('step',run.step)},
 peek(d){const [v,...a]=d.h.split('/'),x=document.createElement('div');x.innerHTML=VIEW[v](a.join('/')).h;x.querySelectorAll('.wide,#end').forEach(e=>e.remove());ask(`${x.innerHTML}<button class="btn dark wide stick" data-act="shut">${t('До завдання')}</button>`,'peek');D.scrollTop=0},
 did(d){if(P.did[d.id])delete P.did[d.id];else P.did[d.id]=Date.now();save();render(1)},
 hintAlways(){P.hint=P.hint?0:1;save();render(1)},
 sound(d,b){P.sound=P.sound?0:1;save();play('ok');if(view==='session')b.outerHTML=soundBtn();else render(1)},
 pickLevel(d,b){picked.has(d.c)?picked.delete(d.c):picked.add(d.c);b.setAttribute('aria-checked',picked.has(d.c));document.querySelector('[data-act=pickDone]').disabled=!picked.size},
 pickDone(){P.lv=picked.size===KS.length?[]:KS.filter(c=>picked.has(c));P.lvd=1;P.c=SH()[0];picked=null;save();render();firstTour()},pickAll(){P.lv=[];P.lvd=1;picked=null;save();render();firstTour()},
 level(d){const a=SH(),n=a.includes(d.c)?a.filter(c=>c!==d.c):KS.filter(c=>a.includes(c)||c===d.c);if(!n.length){toast(t('Хоча б один рівень має лишатися'),'x');return}P.lv=n.length===KS.length?[]:n;P.lvd=1;if(!n.includes(P.c))P.c=n[0];save();if(COURSES[view]&&view!=='w'&&!n.includes(view)){const x=PART[view]||'practice';view=P.c;arg=x==='ref'&&view==='lid'?'practice':x;history.replaceState(history.state,'','#'+view+'/'+arg)}
  if(run)shell(now);else render(1);const w=levelNow();D.querySelectorAll('.lvr').forEach(e=>{const on=n.includes(e.dataset.c),b=e.firstElementChild;e.classList.toggle('off',!on);e.lastElementChild.setAttribute('aria-checked',on);if(e.dataset.c===w)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})},
 showLevel(d){const a=SH();P.lv=KS.filter(c=>a.includes(c)||c===d.c);if(P.lv.length===KS.length)P.lv=[];P.lvd=1;P.c=d.c;save();if(run)go(d.c);else render();toast(t('Рівень показано: {0}',COURSES[d.c].name))},
 importOld(){const n=importOld();toast(t('Перенесено: {0}',pl(n,'task')));render(1);checkAch()},skipOld(){P.old=1;save();render(1)},
 async install(){if(installEvent){if(D.open)D.close();installEvent.prompt();installEvent=null;return}const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);ask(`<h2>${t('Встановити як додаток')}</h2><p>${t('Тренажер відкриватиметься як звичайний застосунок і працюватиме без мережі.')}</p><p>${t(standalone()?'Уже встановлено':ios?'Safari: кнопка «Поділитися» внизу екрана, потім «На початковий екран».':'Меню браузера, потім «Встановити застосунок» або «Додати на головний екран».')}</p><button class="btn dark wide" data-act="shut">${t('Зрозуміло')}</button>`,'sheet')},
 backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:'application/json'}));a.download='integration-app-'+dkey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},
 restore(){$('file').click()},
 wipe(){ask(`<h2>${t('Почати з нуля?')}</h2><p>${t('Увесь прогрес у цьому браузері буде видалено. Повернути його можна лише з копії.')} ${t('Твої слова, папки й фото теж.')}</p><button class="btn wide hold" data-act="doWipe">${ic('close')}<span>${t('Утримуй, щоб видалити')}</span></button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,'sheet')},
 doWipe(){const {lang,mode,hint,sound,inst,gd}=P;P={...blank(),lang,mode,hint,sound,inst,gd,old:1,wm:1,dv:1,z:P.z};save();forget(1);buildContent();D.close();go('home')}};
// leaving an unfinished exam loses the attempt, so ask first
function leave(h){if(run&&run.exam&&!run.over&&run.L.some(q=>q.a!==null))ask(`<h2>${t('Вийти без результату?')}</h2><p>${t('Відповіді цієї спроби не збережуться.')}</p><button class="btn dark wide" data-act="leave" data-h="${esc(h)}">${t('Вийти')}</button><button class="btn line wide" data-act="shut">${t('Продовжити')}</button>`,'sheet');else location.hash=h}
document.addEventListener('click',e=>{if(e.target===D){D.close();return}const b=e.target.closest('button,a,summary,[data-act]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.act)ACT[d.act](d,b);
 else if(d.woDir||d.woN){setOpt(d.woDir?{dir:d.woDir}:{n:+d.woN});optSheet()}
 else if(d.go&&b.closest('#tabs')&&location.hash==='#'+d.go+(d.a?'/'+d.a:'')&&scrollY)scrollTo({top:0,behavior:smooth()});
 else if(d.go){if(D.open)D.close();if(view==='session'&&!run?.over)leave('#'+d.go+(d.a?'/'+d.a:''));else go(d.go,d.a)}
 else if(d.o)answer(+d.o);else if(d.j){run.i=+d.j;render(1)}
 else if(d.rm){P.rm=d.rm;save();render(1)}
 else if(d.lang){P.lang=d.lang;save();buildContent();morph('melt',()=>{const m=D.open;render(1);if(m)ACT.menu()})}
 else if(d.z){P.z=+d.z;save();morph('melt',()=>{theme();mw=winSize();render(1)})}
 else if(d.mode){P.mode=d.mode;save();morph('melt',()=>render(1))}
 else if(b.id==='themeBtn')ACT.dark()});
document.addEventListener('input',e=>{if(e.target.id==='lq'){lq=e.target.value;search()}});
document.addEventListener('change',e=>{if(e.target.id!=='file'||!e.target.files[0])return;e.target.files[0].text().then(x=>{const o=JSON.parse(x);if(!o||typeof o.q!=='object'||typeof o.days!=='object')throw 0;P=cleanCopy(o);forget(1);buildContent();moveWords();keepPassed();save();render();toast(t('Прогрес відновлено'))}).catch(()=>toast(t('Це не схоже на копію прогресу'),'x'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view==='home'&&arg&&!D.open){go('home');return}
 if(view!=='session'||!run||run.over||D.open)return;const q=run.L[run.i];if(/^[1-4]$/.test(e.key)&&q.o[e.key-1])answer(e.key-1)});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);
const winSize=()=>innerWidth+' '+unit();let mw=winSize();addEventListener('resize',()=>{if(winSize()!==mw){mw=winSize();if(view==='home')drawMap()}});
addEventListener('offline',()=>toast(t('Немає мережі. Тренажер працює далі'),'cloud'));
document.querySelectorAll('.lg-b').forEach(e=>e.innerHTML=LOGO);
// first visit: the language chosen in the older trainer, otherwise the language of the device
function deviceLang(){const known={uk:'ua',ru:'ua',de:'de',en:'en'};for(const l of navigator.languages||[navigator.language]){const x=known[String(l).slice(0,2).toLowerCase()];if(x)return x}return 'en'}
const oldLang=read('dtLang',null),isLang=x=>LANGS.some(l=>l[0]===x);
if(!localStorage.getItem(KEY))P.lang=isLang(oldLang)?oldLang:deviceLang();else if(!isLang(P.lang))P.lang='ua';
// wide tables: a fade at the edge while there is more to see, and scrolling by keyboard
const seeTw=e=>{const more=e.scrollWidth>e.clientWidth+1;e.classList.toggle('scr',more);e.classList.toggle('end',e.scrollLeft+e.clientWidth>=e.scrollWidth-2);if(more){e.tabIndex=0;e.setAttribute('role','region');e.setAttribute('aria-label',t('Таблиця, можна гортати вбік'))}else{e.removeAttribute('tabindex');e.removeAttribute('role');e.removeAttribute('aria-label')}};
const twSize=new ResizeObserver(l=>l.forEach(x=>seeTw(x.target)));
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches('.tw'))twSize.observe(n);n.querySelectorAll('.tw').forEach(e=>twSize.observe(e))}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('scroll',e=>{if(e.target.classList?.contains('tw'))seeTw(e.target)},true);
Object.assign(ACT,WACT);buildContent();moveWords();keepPassed();hist||history.replaceState({n:hist=1},'');hashes[hist]=location.hash||'#home';route();if(spot0?.[0]===hist)scrollTo(0,spot0[1]);sharedText();
// The app opens from its saved copy. When a new version has arrived in the background it is shown at once if nothing was touched yet, otherwise when the app is left on the home screen, or at the next opening.
if(navigator.serviceWorker?.controller){let fresh=0,used=0;const calm=()=>view==='home'&&!document.querySelector('dialog[open]');for(const k of ['pointerdown','keydown','wheel'])addEventListener(k,()=>used=1,{capture:true,passive:true});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!used&&calm())location.reload();else fresh=1});
 let asked=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden){if(fresh&&calm())location.reload()}else if(Date.now()-asked>36e5){asked=Date.now();navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})}})}
// then the clips for the word cards, so that everything works without a connection; not while the phone saves data
if(navigator.serviceWorker)setTimeout(()=>{if(!navigator.connection?.saveData)navigator.serviceWorker.ready.then(r=>r.active?.postMessage('clips'))},8000);
// the older preview page (tools/preview) loads these files from the live site but has its own service worker
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register(document.baseURI.startsWith(location.origin)?'sw.js':new URL('sw.js',location.href)).catch(()=>{});
// a tap on a clip shows it on the whole screen, the next tap closes it
addEventListener('click',e=>{const i=e.target.closest?.('.back>.clip img,.wd .clip img');if(!i||$('fc')?.dataset.drag)return;e.stopPropagation();
 const z=document.createElement('dialog');z.className='zoom';z.style.cssText=i.parentElement.style.cssText;z.innerHTML=`<img src="${i.getAttribute('src')}" alt=""><button class="ico" aria-label="${t('Закрити')}">${ic('close')}</button>`;
 z.onclick=()=>z.close();z.onclose=()=>z.remove();document.body.append(z);z.showModal()},true);
