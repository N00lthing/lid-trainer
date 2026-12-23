// Navigation, clicks, theme, installing.
let view='home',arg='';
const D=$('dlg');
function ask(h,cls=''){D.className=cls;D.innerHTML=h;D.dataset.c=run?.c||P.c;if(!D.open)D.showModal()}
const isDark=()=>P.mode==='dark'||P.mode==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches;
function theme(){const d=isDark();document.documentElement.style.setProperty('--z',P.z||1);document.documentElement.dataset.theme=d?'dark':'light';document.querySelector('meta[name=theme-color]').content=d?'#17191c':'#e2e1dc';$('themeBtn').innerHTML=ic(d?'sun':'moon');$('themeBtn').setAttribute('aria-label',t(d?'Світла тема':'Темна тема'))}
function shell(v){const n=due().length,T1=(k,i,s,l)=>`<button data-go="${k}" ${COURSES[k]?`data-c="${k}"`:''} ${v.tab===k?'aria-current="page"':''} aria-label="${l}">${i}<span class="sh">${s}</span><span class="lg">${l}</span>${k==='mistakes'&&n?`<i class="n">${n}</i>`:''}</button>`;
 $('tabs').innerHTML=T1('home',ic('home'),t('Головна'),t('Головна'))+KS.map(c=>T1(c,badge(c),t(COURSES[c].tab),t(COURSES[c].side))).join('')+T1('words',ic('word'),t('Слова'),t('Слова'))+T1('mistakes',ic('repeat'),t('Помилки'),t('Помилки'));
;{const b=$('tabs').querySelector('[data-go=words]'),k=cardsDue();b.dataset.c='w';if(k)b.insertAdjacentHTML('beforeend',`<i class="n">${k>99?'99+':k}</i>`)}
 $('extra').innerHTML=[['tools','link','Корисності'],['achievements','cup2','Досягнення'],['settings','set','Налаштування']].map(([k,i,l])=>`<button data-go="${k}" ${view===k?'aria-current="page"':''}>${ic(i)}<span class="lg">${t(l)}</span></button>`).join('')+(standalone()?'':`<button data-act="install">${ic('phone')}<span class="lg">${t('Встановити як додаток')}</span></button>`);
 $('sideFact').innerHTML=fact();$('lead').innerHTML=v.back?`<button class="ico" data-act="back" aria-label="${t('Назад')}">${ic('back')}</button>`:`<button class="ico" data-act="menu" aria-label="${t('Меню')}">${ic('menu')}</button>`;
 $('ttl').textContent=v.title||'Integration App';document.title=(v.title?v.title+' · ':'')+'Integration App';document.documentElement.lang=LANGS.find(l=>l[0]===P.lang)[2];document.body.classList.toggle('quiz',!!v.quiz);theme()}
let now={};
function render(keep){now=VIEW[view](arg);const M=$('main');if(now.c)M.dataset.c=now.c;else delete M.dataset.c;shell(now);M.innerHTML=now.h;
 if(!keep){M.classList.remove('in');void M.offsetWidth;M.classList.add('in');scrollTo(0,0)}
 if(view==='home')drawMap();if($('res'))search();if(now.after)now.after()}
function go(v,a=''){const h='#'+v+(a?'/'+a:'');if(location.hash===h)render();else location.hash=h}
function route(){if(D.open)D.close();const [v,...r]=location.hash.slice(1).split('/');
 if(v==='home'&&view==='home'&&!run&&$('map')){arg=r.join('/');zoomMap(arg);return}
 if(v==='session'&&!run){history.replaceState(null,'','#home');return route()}
 if(v!=='session'&&run){clearInterval(tick);run=null}
 leaveWords(v+'/'+r.join('/'));const pv=view;view=VIEW[v]?v:'home';arg=r.join('/');if(pv!==view)lq='';if(COURSES[view]&&P.c!==view){P.c=view;save()}render()}
addEventListener('hashchange',route);

const stepTopics=(c,i)=>i===''?B[c+'a'].order:STEPS[c][i].t;
// a passed topic: go through all of it again, only through the mistakes, or take tasks not seen yet
const onlyWrong=(k,xs)=>{const n=wrong(k,xs).length;return n?`<button class="btn line wide" data-act="wrong" data-k="${k}" data-t="${xs}">${t('Тільки помилки: {0}',n)}</button>`:`<p class="r mute sm">${ic('ok')}${t('Невиправлених помилок тут немає.')}</p>`};
const repeats=(k,xs,i)=>`<button class="btn wide" data-act="all" data-k="${k}" data-t="${xs[0]}">${t('Повторити всю тему: {0}',pl(i.n,word(k)))}</button>${onlyWrong(k,xs)}${i.n>i.seen?`<button class="btn line wide" data-act="fresh" data-k="${k}" data-t="${xs[0]}">${t('Ще не бачені: {0}',i.n-i.seen)}</button>`:''}`;
const taps={n:0,t:0};
let installEvent=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
addEventListener('appinstalled',()=>{P.inst=1;save();toast(t('Додаток встановлено'));if(view!=='session')render(1)});
const ACT={
 back(){go(now.back)},menu(){ask(`<div class="r head"><button data-act="logo" class="lg-b" aria-label="Integration App">${LOGO}</button><b class="h2 sp">Integration App</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>
  ${row({icon:'cup2',n:t('Досягнення'),s:t('{0} з {1} отримано',achN(),achAll()),act:'data-go="achievements"'})}${row({icon:'book',n:t('Довідник'),s:t('Таблиці форм і відмінків'),act:`data-go="${P.c==='lid'?'b1':P.c}" data-a="ref"`})}${row({icon:'link',n:t('Корисності'),s:t('Перевірка текстів, словники, новини'),act:'data-go="tools"'})}${row({icon:'set',n:t('Налаштування'),s:t('Мова, вигляд, копія прогресу'),act:'data-go="settings"'})}${standalone()?'':row({icon:'phone',n:t('Встановити як додаток'),s:t('Працює і без мережі'),act:'data-act="install"'})}
  <div class="card r"><span class="sp"><b>${t('Темна тема')}</b><small>${t('Легше для очей увечері')}</small></span>${switcher('dark',isDark(),t('Темна тема'))}</div><span class="grow"></span>${seg('data-lang',LANGS.map(l=>[l[0],l[1]]),P.lang,t('Мова інтерфейсу й підказок'))}`,'drawer')},
 shut(){D.close()},dark(){P.mode=isDark()?'light':'dark';save();theme();if(D.open)D.querySelector('[data-act=dark]').setAttribute('aria-checked',isDark())},
 logo(){const n=Date.now();taps.n=n-taps.t<900?taps.n+1:1;taps.t=n;document.querySelectorAll('.lg-b .logo').forEach(e=>{e.classList.remove('hop');void e.getBoundingClientRect();e.classList.add('hop')});if(taps.n>=7){P.logo=1;save();if(D.open)D.close();checkAch()}},
 fact(){P.fact=(P.fact+1)%FACTS.length;save();document.querySelectorAll('.fact').forEach(e=>{e.outerHTML=fact()})},
 achievements(){go('achievements')},
 station(d){const {k,t:x}=d,i=info(k,x),th=theoryLink(k,x),lid=B[k].c==='lid';D.dataset.c=B[k].c;ask(`<div class="r">${badge(B[k].c)}<span class="sp"><b class="h2" lang="de">${esc(nameOf(k,x))}</b>${note(trOf(k,x),'mute sm')}</span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>${B[k].topics[x].sub?`<p class="mute sm">${esc(B[k].topics[x].sub)}</p>`:''}<p class="sm">${t('Знаєш {0} з {1}',i.ok,i.n)}${i.bad?' · '+pl(i.bad,'mistake'):''}</p>${bar(i.ok,i.n)}${i.done?repeats(k,[x],i):`<button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t(i.seen?'Продовжити':'Почати')}</button>${wrong(k,[x]).length?onlyWrong(k,[x]):''}`}${th?`<button class="btn line wide" data-go="${th}">${t(th[0]==='w'?'Усі слова':'Теорія')}</button>`:''}${lid?`<button class="btn line wide" data-go="answers" data-a="${k}/${x}">${t('Питання з відповідями')}</button>`:''}`,'sheet');D.dataset.c=B[k].c},
 steps(d){const k=d.c+'a',xs=stepTopics(d.c,d.i);ask(`<div class="r"><span class="sp"><b class="h2">${t(d.i===''?'Усі теми разом':STEPS[d.c][d.i].n)}</b></span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div><p class="mute sm">${t('Завдання з різних тем упереміш. Так легше навчитися розрізняти правила.')}</p><button class="btn wide" data-act="mix" data-c="${d.c}" data-i="${d.i}">${t('Упереміш: {0}',pl(Math.min(20,B[k].items.filter(i=>xs.includes(i.t)).length),word(k)))}</button>${onlyWrong(k,xs)}`,'sheet');D.dataset.c=d.c},
 mix(d){if(D.open)D.close();start(mix(d.c+'a',stepTopics(d.c,d.i),20),{k:d.c+'a'})},
 all(d){if(D.open)D.close();start(shuf(of(d.k,d.t)),{k:d.k,t:d.t})},
 fresh(d){if(D.open)D.close();start(shuf(of(d.k,d.t).filter(i=>!P.q[i.id])).slice(0,10),{k:d.k,t:d.t})},
 wrong(d){if(D.open)D.close();const xs=d.t.split(',');start(shuf(wrong(d.k,xs)).slice(0,20),{k:d.k,...(xs.length===1?{t:xs[0]}:{})})},
 again(){start(shuf(run.miss.map(q=>q.it)),{k:run.k,t:run.t,tab:run.tab,ret:run.ret})},
 topic(d){if(D.open)D.close();start(pick(d.k,d.t,10),{k:d.k,t:d.t})},
 review(d){if(COURSES[d.f]){start(due(d.f).slice(0,15),{tab:'mistakes'});return}const g=[...KS,'w'].map(c=>due(c)),o=[];for(let i=0;o.length<15&&g.some(x=>x[i]);i++)for(const x of g)if(x[i]&&o.length<15)o.push(x[i]);start(shuf(o),{tab:'mistakes'})},
 reviewTopic(d){start(due().filter(i=>i.k===d.k&&i.t===d.t).slice(0,15),{k:d.k,tab:'mistakes'})},
 seq(){start([...LID.o.keys()].slice(0,20).map(i=>ALL['lidb:'+LID.o[(P.pos+i)%LID.o.length].n]),{k:'lidb',seq:1})},
 exam(d){const c=d.c;ask(`<h2>${t(COURSES[c].exam)}</h2><p>${t(c==='lid'?'33 питання: 30 загальних і 3 про Баден-Вюртемберг. 60 хвилин, без перекладу. Для тесту потрібно 15 правильних, для громадянства 17.':'20 завдань з усіх тем граматики упереміш. Пояснення будуть у кінці. Це перевірка тем, а не копія справжнього іспиту.')}</p><button class="btn wide" data-act="goExam" data-c="${c}">${t('Почати')}</button><button class="btn line wide" data-act="shut">${t('Не зараз')}</button>`,'sheet');D.dataset.c=c},
 goExam(d){D.close();const c=d.c;if(c==='lid'){const g=B.lidb.items;start([...shuf(g.filter(i=>i.t!=='c-bw')).slice(0,30),...shuf(g.filter(i=>i.t==='c-bw')).slice(0,3)],{k:'lidb',exam:1,min:60})}else start(shuf(B[c+'a'].items).slice(0,20),{k:c+'a',exam:1})},
 hint(){const q=run.L[run.i];q.hint=1;$('hint').innerHTML=hintText(q.it);document.querySelectorAll('.opt').forEach((b,i)=>b.innerHTML=optText(q.o[i],1))},
 rule(d,b){const r=document.querySelector('.fb .rule'),o=r.hidden;r.hidden=!o;b.setAttribute('aria-expanded',o);document.querySelector('.fb').classList.toggle('open',o);if(o)r.scrollIntoView({block:'nearest',behavior:'smooth'})},
 next(){if(run.i<run.L.length-1){run.i++;render()}else finish()},fwd(){run.i++;render()},flag(){const q=run.L[run.i];q.m=!q.m;render(1)},
 submit(){const l=run.L.filter(q=>q.a===null).length;ask(`<h2>${t('Здати роботу?')}</h2><p>${l?t('Без відповіді: {0}. Вони зарахуються як помилки.',l):t('На всі питання є відповідь.')}</p><button class="btn wide" data-act="doSubmit">${t('Здати')}</button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,'sheet')},doSubmit(){D.close();finish()},
 quit(){leave(run.ret)},close(){location.hash=run.ret},leave(d){D.close();location.hash=d.h},
 toStep(){go('step',run.step)},
 peek(d){const [v,...a]=d.h.split('/'),x=document.createElement('div');x.innerHTML=VIEW[v](a.join('/')).h;x.querySelectorAll('.wide,#end').forEach(e=>e.remove());ask(`${x.innerHTML}<button class="btn dark wide stick" data-act="shut">${t('До завдання')}</button>`,'peek');D.scrollTop=0},
 did(d){if(P.did[d.id])delete P.did[d.id];else P.did[d.id]=Date.now();save();render(1)},
 hintAlways(){P.hint=P.hint?0:1;save();render(1)},
 sound(d,b){P.sound=P.sound?0:1;save();play('ok');if(view==='session')b.outerHTML=soundBtn();else render(1)},
 noInstall(){P.inst=1;save();render(1)},
 importOld(){const n=importOld();toast(t('Перенесено: {0}',pl(n,'task')));render(1);checkAch()},skipOld(){P.old=1;save();render(1)},
 async install(){if(installEvent){if(D.open)D.close();installEvent.prompt();installEvent=null;return}const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);ask(`<h2>${t('Встановити як додаток')}</h2><p>${t('Тренажер відкриватиметься як звичайний застосунок і працюватиме без мережі.')}</p><p>${t(standalone()?'Уже встановлено':ios?'Safari: кнопка «Поділитися» внизу екрана, потім «На початковий екран».':'Меню браузера, потім «Встановити застосунок» або «Додати на головний екран».')}</p><button class="btn dark wide" data-act="shut">${t('Зрозуміло')}</button>`,'sheet')},
 backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:'application/json'}));a.download='integration-app-'+dkey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},
 restore(){$('file').click()},
 wipe(){ask(`<h2>${t('Почати з нуля?')}</h2><p>${t('Увесь прогрес у цьому браузері буде видалено. Повернути його можна лише з копії.')} ${t('Твої слова, папки й фото теж.')}</p><button class="btn dark wide" data-act="doWipe">${t('Видалити прогрес')}</button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,'sheet')},
 doWipe(){const {lang,mode,hint,sound,inst}=P;P={...blank(),lang,mode,hint,sound,inst,old:1,wm:1,dv:1,z:P.z};save();forget(1);buildContent();D.close();go('home')}};
// leaving an unfinished exam loses the attempt, so ask first
function leave(h){if(run&&run.exam&&!run.over&&run.L.some(q=>q.a!==null))ask(`<h2>${t('Вийти без результату?')}</h2><p>${t('Відповіді цієї спроби не збережуться.')}</p><button class="btn dark wide" data-act="leave" data-h="${esc(h)}">${t('Вийти')}</button><button class="btn line wide" data-act="shut">${t('Продовжити')}</button>`,'sheet');else location.hash=h}
document.addEventListener('click',e=>{if(e.target===D){D.close();return}const b=e.target.closest('button,a,summary,[data-act]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.act)ACT[d.act](d,b);
 else if(d.woDir||d.woN){setOpt(d.woDir?{dir:d.woDir}:{n:+d.woN});optSheet()}
 else if(d.go){if(D.open)D.close();if(view==='session'&&!run?.over)leave('#'+d.go+(d.a?'/'+d.a:''));else go(d.go,d.a)}
 else if(d.o)answer(+d.o);else if(d.j){run.i=+d.j;render(1)}
 else if(d.rm){P.rm=d.rm;save();render(1)}
 else if(d.lang){P.lang=d.lang;save();buildContent();const m=D.open;render(1);if(m)ACT.menu()}
 else if(d.z){P.z=+d.z;save();theme();mw=winSize();render(1)}
 else if(d.mode){P.mode=d.mode;save();render(1)}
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
Object.assign(ACT,WACT);buildContent();moveWords();keepPassed();route();sharedText();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
