// Screens. Each returns {h: html, tab: active tab, c: course colour, back: hash, title}.
const VIEW={};
const nameOf=(k,x)=>B[k].topics[x].n,trOf=(k,x)=>B[k].topics[x].tr;
const note=(tr,cl='')=>tr?`<span class="note ${cl}">${esc(tr)}</span>`:'';
const chapNote=x=>noteTo(x.n[2],/[а-яіїєґ]/i.test(x.n[0])||P.lang==='en'?T(x.n):T(x.sub));
const curCourse=()=>cur(P.c+'a')?P.c:KS.find(c=>cur(c+'a'))||P.c;
const fact=()=>{const f=FACTS[(P.fact+Math.floor(daysAgo(0)/DAY))%FACTS.length];return `<section class="card fact"><p class="r"><span class="r sp">${ic('spark')}<b class="sm">${t('Цікаві факти та поради')}</b></span><small>${t(f[0])}</small></p><h3>${t(f[1])}</h3><p class="mute sm">${t(f[2])}</p><p class="r wrap"><button class="mini" data-act="fact">${t('Ще одна')}</button>${f[3]?`<a class="sm" href="${f[3]}" ${f[3][0]==='#'?'':'target="_blank" rel="noopener"'}>${t('Дізнатися більше')}</a>`:''}</p></section>`};
const streakText=()=>{const n=streak();return n<2?t(P.days[dkey()]?'Перший день є!':'Почни сьогодні'):P.lang==='en'?`${n} days in a row`:P.lang==='de'?`${n} Tage in Folge`:pl(n,'day')+' поспіль'};
// DeepL blocks calls from a static site, so point to its own extension or phone app
const deepl=()=>{const u=navigator.userAgent,app=/Android/.test(u)?'android':/iPhone|iPad|iPod/.test(u)?'ios':'';
 return row({icon:'book',href:'https://www.deepl.com/en/'+(app?app+'-app':/Firefox/.test(u)?'firefox-extension':'chrome-extension'),n:t(app?'Застосунок DeepL':'Розширення DeepL'),s:t(app?'Безкоштовний. Скопіюй німецький текст і встав його в DeepL.':'Безкоштовне. Виділи німецький текст і натисни значок DeepL.')})};
const pill=()=>`<span class="pill">${ic('fire')}${streakText()}</span>`;
function week(){const loc=LANGS.find(l=>l[0]===P.lang)[2];
 return `<section class="card" data-act="achievements"><p class="r wrap"><b class="h2 sp">${t('Твій тиждень')}</b>${pill()}</p><div class="week">${[6,5,4,3,2,1,0].map(i=>{const n=P.days[dkey(daysAgo(i))]||0;return `<div class="${n?'on':''}${i?'':' td'}"><i>${n||'·'}</i><small>${i?new Date(daysAgo(i)).toLocaleDateString(loc,{weekday:'short'}):t('сьог.')}</small></div>`}).join('')}</div></section>`}
const left=(k,x)=>{const i=info(k,x);return Math.min(10,i.done?i.n:i.n-i.ok)};
const mins=n=>pl(Math.max(1,Math.round(n*.5)),'min');

const installCard=()=>P.inst||standalone()?'':`<section class="card m"><p class="r">${ic('phone')}<b class="sp">${t('Встановити як додаток')}</b></p><p class="mute sm">${t('Своя іконка, відкривається без браузера і працює без мережі.')}</p><p class="r"><button class="btn dark sp" data-act="install">${t('Встановити')}</button><button class="btn line fix" data-act="noInstall">${t('Не зараз')}</button></p></section>`;
VIEW.home=()=>{
 const total=Object.values(B).reduce((a,b)=>a+b.items.length,0),known=Object.keys(B).reduce((a,k)=>a+know(k),0),n=due().length,c=curCourse(),x=cur(c+'a')||B[c+'a'].order[0];
 const weak=Object.keys(B).flatMap(k=>B[k].order.map(y=>[k,y,info(k,y).bad])).filter(y=>y[2]).sort((a,b)=>b[2]-a[2]).slice(0,3),by=KS.map(k=>[k,due(k).length]).filter(y=>y[1]);
 const old=!P.old&&Object.keys(oldProgress()).length;
 return {tab:'home',h:`${old?`<section class="card"><h3>${t('Знайдено прогрес зі старих тренажерів')}</h3><p class="mute sm">${t('Можна перенести: {0}.',pl(old,'task'))}</p><p class="r"><button class="btn dark" data-act="importOld">${t('Перенести')}</button><button class="btn line" data-act="skipOld">${t('Не треба')}</button></p></section>`:''}
 <section class="hero main m" data-c="${c}"><b class="sm">${t(started()?'Далі за маршрутом':'Перша зупинка')}</b><h1 lang="de">${esc(nameOf(c+'a',x))}</h1>${note(trOf(c+'a',x))}<p class="sm">${t('Попереду {0}, приблизно {1}',pl(left(c+'a',x),word(c+'a')),mins(left(c+'a',x)))}</p><button class="btn light" data-act="topic" data-k="${c}a" data-t="${x}">${t(started()?'Продовжити':'Почати')}</button></section>
 ${installCard()}
 <section class="card route"><p class="tot"><b class="num" data-count="${known}">${known}</b> ${t('з {0} завдань ти вже знаєш',total)}</p>
  <div class="m">${miniMap()}<div class="crs">${KS.map(k=>{const u=units(k);return `<button class="crow" data-c="${k}" data-go="${k}">${badge(k)}<span class="sp"><span class="r"><b class="sp">${COURSES[k].name}</b><small><b>${u.a} / ${u.n}</b></small></span>${bar(u.a,u.n)}</span>${ic('next','go')}</button>`}).join('')}</div></div>
  <div class="d"><p class="mute sm">${t('Наведи на станцію, щоб побачити тему. Натисни, щоб почати.')}</p><div id="map"></div></div></section>
 <div class="d three">${KS.map(k=>{const u=units(k).p,y=cur(k+'a'),L=k==='lid'?['Теорія','Суть','Каталог']:['Теорія','Граматика','Слова'];return `<section class="card cc" data-c="${k}"><p class="r">${badge(k)}<b class="h2">${COURSES[k].name}</b></p>${u.map((z,i)=>`<p class="mr"><span>${t(L[i])}</span>${bar(z[0],z[1])}<b>${z[0]} / ${z[1]}</b></p>`).join('')}<p class="sm">${y?t('Далі: {0}',esc(nameOf(k+'a',y))):t('Маршрут пройдено!')}</p><p class="r end"><button class="btn sp" data-act="topic" data-k="${k}a" data-t="${y||B[k+'a'].order[0]}">${t('Продовжити')}</button><button class="btn line" data-go="${k}">${t('Розділ')}</button></p></section>`}).join('')}</div>
 <div class="m">${row({icon:'repeat',n:n?t('Помилки на повторення: {0}',n):t('Помилок на сьогодні немає'),s:n?by.map(([k,y])=>COURSES[k].badge+': '+y).join(', '):t('Колія вільна, можна їхати далі.'),act:'data-go="mistakes"'})}</div>
 <div class="m">${row({icon:'link',n:t('Корисності'),s:t('Перевірка текстів, словники, новини'),act:'data-go="tools"'})}</div>
 <div class="m">${fact()}</div>
 <div class="three b3">${week()}<section class="card d"><b class="h2">${t('Слабкі місця')}</b>${weak.length?weak.map(([k,y,z])=>row({c:B[k].c,n:esc(nameOf(k,y)),s:note(trOf(k,y))+pl(z,'mistake'),act:`data-act="topic" data-k="${k}" data-t="${y}"`})).join(''):`<p class="mute sm">${t('Поки що немає помилок.')}</p>`}</section>
 <section class="card d" data-act="achievements"><b class="h2">${t('Досягнення')}</b><p class="mute sm">${t('{0} з {1} отримано',achN(),achAll())}</p><p class="medals">${ACH.flatMap(a=>a[1]).filter(a=>P.ach[a[0]]).slice(-5).map(a=>`<span class="medal got">${ic(a[3])}</span>`).join('')||`<span class="medal">${ic('flag')}</span>`}</p></section></div>`}};

/* ---------- route map ---------- */
function miniMap(){const p=c=>done(c+'a')/B[c+'a'].order.length,b=34+p('b1')*88,l=34+p('lid')*88,d=190+p('b2')*90;
 const ln=(c,path,cl='')=>`<path class="${cl}" pathLength="1" d="${path}" stroke="var(--${c})"/>`,at=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5.500" stroke="var(--${c})" stroke-width="4"/>`;
 return `<svg class="mini-map" viewBox="0 0 300 88" role="img" aria-label="${t('Карта маршруту')}">${ln('b1t','M34 24H132L162 48')}${ln('lidt','M34 72H132L162 48')}${ln('b2t','M162 48H290')}${p('b1')?ln('b1',`M34 24H${b}`,'dr'):''}${p('lid')?ln('lid',`M34 72H${l}`,'dr'):''}${p('b2')?ln('b2',`M172 48H${d}`,'dr'):''}${at(b,24,'b1')}${at(l,72,'lid')}${at(d,48,'b2')}<circle cx="162" cy="48" r="8.500" stroke="var(--ink)" stroke-width="4"/><text x="0" y="29">B1</text><text x="0" y="77">LiD</text><text x="290" y="36" text-anchor="end">B2</text></svg>`}
function drawMap(){const el=$('map');if(!el||!el.offsetWidth)return;const w=el.offsetWidth,hub=Math.round(w*.585),e=hub-72,st=[];let s='';
 const line=(c,x0,x1,y,path)=>{const k=c+'a',o=B[k].order,dx=(x1-x0)/(o.length-1),now=o.indexOf(cur(k)),upTo=now<0?o.length-1:now;let i=0;
  s+=`<path class="tr" d="${path}" stroke="var(--${c}t)"/><path class="dr" pathLength="1" d="M${c==='b2'?hub:x0-16} ${y}H${x0+upTo*dx}" stroke="var(--${c})"/>`;
  for(const z of STEPS[c]){const last=z.map==='Іспит';s+=`<text class="stp" x="${x0+i*dx-(last?0:8)}" y="${last?y-24:y+32}" ${last?'text-anchor="middle"':''}>${t(z.map)}</text>`;
   for(const x of z.t){const X=x0+i*dx,d=info(k,x).done;st.push(`<g class="sn${d?' ok':i===now?' now':''}" tabindex="0" role="button" data-c="${c}" data-act="topic" data-k="${k}" data-t="${x}" data-n="${esc(nameOf(k,x))}" data-tr="${esc(trOf(k,x))}" aria-label="${esc(nameOf(k,x))}" transform="translate(${X} ${y})"><circle class="hit" r="15"/><circle class="pt" r="${i===now?9.5:6}"/></g>`);if(i===now){const wd=nameOf(k,x).length*7,tx=Math.min(Math.max(X,wd/2),w-wd/2);s+=`<text class="nw" x="${tx}" y="${y-24}" text-anchor="middle">${esc(nameOf(k,x))}</text>`}i++}}};
 line('b2',hub+48,w-26,146,`M${hub} 146H${w-26}`);line('b1',66,e,76,`M50 76H${e+12}C${e+44} 76 ${hub-28} 146 ${hub} 146`);line('lid',66,e,204,`M50 204H${e+12}C${e+44} 204 ${hub-28} 146 ${hub} 146`);
 el.innerHTML=`<svg viewBox="0 0 ${w} 250" width="${w}" height="250" aria-label="${t('Карта маршруту')}">${s}<circle cx="${hub}" cy="146" r="12" fill="var(--up)" stroke="var(--ink)" stroke-width="5"/>${st.join('')}</svg><span class="mb" style="left:0;top:64px">${badge('b1')}</span><span class="mb" style="left:0;top:192px">${badge('lid')}</span><span class="mb" style="left:${hub-18}px;top:174px">${badge('b2')}</span><div id="tip" hidden></div>`;
 const tip=$('tip'),show=g=>{const m=g.getAttribute('transform').match(/[\d.]+/g);tip.innerHTML=esc(g.dataset.n)+note(g.dataset.tr);tip.hidden=false;tip.style.top=m[1]-(g.dataset.tr?66:54)+'px';const h=tip.offsetWidth/2;tip.style.left=Math.min(Math.max(+m[0],h),w-h)+'px'};
 el.querySelectorAll('.sn').forEach(g=>{g.onmouseenter=g.onfocus=()=>show(g);g.onmouseleave=g.onblur=()=>tip.hidden=true})}

/* ---------- course: theory, practice, reference ---------- */
const PART={};
const status=(k,x)=>{const i=info(k,x),n=pl(i.n,word(k));return n+(i.bad?' · '+pl(i.bad,'mistake'):i.done?' · '+t('впевнено'):i.seen?' · '+t('знаєш {0}',i.ok):'')};
const station=(k,x,now)=>{const d=info(k,x).done;return `<li class="st${d?' ok':''}${x===now?' now':''}"><button data-act="station" data-k="${k}" data-t="${x}"><span class="sp"><b lang="de">${esc(nameOf(k,x))}</b><small>${note(trOf(k,x))}${status(k,x)}</small></span>${ic('next','go')}</button></li>`};
const stations=(k,list,now)=>`<ul class="line">${list.map(x=>station(k,x,now)).join('')}</ul>`;
const adviceNote=id=>MUSIC[id]?'Що ти зможеш і що послухати':WATCH[id]?'Що ти зможеш і що подивитися':'Що ти зможеш у житті';
for(const c of KS)VIEW[c]=a=>{
 const parts=[['theory',t('Теорія')],['practice',t('Практика')]];if(c!=='lid')parts.push(['ref',t('Довідник')]);parts.push(['prep',t('Іспит')]);
 const p=PART[c]=parts.some(x=>x[0]===a)?a:PART[c]||'practice',C=COURSES[c],n=CHAPTERS[c].flat().length;
 const about=p==='theory'?t('Розділів: {0}, прочитано: {1}.',n,readN(c)):p==='ref'?t('Усі таблиці рівня в одному місці.'):p==='prep'?t('Етапи іспиту, поради і готові фрази.'):t(C.about);
 return {tab:c,c,h:`<section class="hero"><h1>${C.name}</h1><p class="sm">${about}</p></section>${seg(`data-go="${c}" data-a`,parts,p,C.name)}<div class="part">${{theory:theoryList,practice,ref:reference,prep:prepList}[p](c)}</div>`}};
const examRow=c=>row({icon:'clock',n:t(COURSES[c].exam),s:P.ex[c]?t('Останній результат: {0} з {1}',P.ex[c].g,P.ex[c].n):t(c==='lid'?'33 питання, 60 хвилин, без перекладу':'20 завдань, пояснення в кінці'),act:`data-act="exam" data-c="${c}"`});
// exam preparation: list of pages, then a page with one fold-out per stage or case
const prepList=c=>`<div class="rows">${PREP[c].map(x=>row({icon:x.icon,n:T(x.n),s:T(x.s),act:`data-go="prep" data-a="${c}/${x.id}"`})).join('')}</div><p class="stepn">${t('Перевір себе')}</p>${examRow(c)}`;
function practice(c){const k=c+'a',now=cur(k),w=c+'b',W=B[w].order.length;
 return STEPS[c].map((s,i)=>`<p class="stepn">${t(s.n)}</p>${stations(k,s.t,now)}${ADVICE[c][i]?row({icon:ADVICE[c][i][1],n:t(ADVICE[c][i][0]),s:t(adviceNote(c+'-'+i)),act:`data-go="step" data-a="${c}/${i}"`,on:P.steps[c+'-'+i]}):''}`).join('')
 +`<p class="stepn">${t(c==='lid'?'Офіційні питання':'Окрема гілка')}</p>`+row({icon:c==='lid'?'book':'word',n:t(COURSES[c].words),s:c==='lid'?t('310 питань з офіційного переліку'):t('Впевнено {0} з {1} тем',done(w),W),act:`data-go="words" data-a="${c}"`})
 +examRow(c)+row({icon:'talk',n:t('Підготовка до іспиту'),s:t(c==='lid'?'Як проходить тест, поради, план':'Етапи, партнер, фрази, план'),act:`data-go="${c}" data-a="prep"`})
 +(now?`<button class="btn wide" data-act="topic" data-k="${k}" data-t="${now}">${t('Продовжити: {0}',esc(nameOf(k,now).split(':')[0]))}</button>`:'')}
const chapter=(c,id)=>TH[c].find(x=>x.id===id);
const chapName=(c,x)=>DE(x.n);
const readMin=x=>Math.max(1,Math.round(JSON.stringify(x.b).length/3/900)); // every text is stored in three languages
const theoryList=c=>{const next=CHAPTERS[c].flat().find(x=>!P.read[c+'-'+x]);return CHAPTERS[c].map((ids,i)=>`<p class="stepn">${t(STEPS[c][i].n)}</p><div class="rows">${ids.map(id=>{const x=chapter(c,id),d=P.read[c+'-'+id],m=t('{0} хв',readMin(x));return row({icon:d?'ok':'book',on:d,n:esc(chapName(c,x)),s:note(chapNote(x))+(d?t('Прочитано'):id===next&&readN(c)?t('Читати далі, {0}',m):m),act:`data-go="theory" data-a="${c}/${id}"`})}).join('')}</div>`).join('')};

/* ---------- reference: all tables, changed letters highlighted ---------- */
const VERBS=window.IRREG.trim().split('\n').map(l=>l.split('|'));
// marks the part of a form that differs from the infinitive: gehen, ging, gegangen → g[ing], geg[ang]en
function diff(stem,form){let a=0,z=0;while(a<stem.length&&a<form.length&&stem[a]===form[a])a++;while(z<stem.length-a&&z<form.length-a&&stem.at(-1-z)===form.at(-1-z))z++;if(a+z>=form.length&&z&&a<stem.length)z--;return a===stem.length?esc(form):esc(form.slice(0,a))+'<em>'+esc(form.slice(a,form.length-z))+'</em>'+esc(z?form.slice(-z):'')}
function verbForms(v){const [inf,pr,pe]=[v[0].replace(' (sich)',''),v[2],v[3]],sep=pr.includes(' ')?pr.split(' ').pop():'',base=sep&&inf.startsWith(sep)?inf.slice(sep.length):inf,stem=base.replace(/e?n$/,'');
 const p1=pr.split(' / ').map(f=>{const [h,...r]=f.split(' ');return diff(stem,h)+(r.length?' '+esc(r.join(' ')):'')}).join(' / ');
 const m=pe.match(/^((?:hat|ist)(?: \/ (?:hat|ist))?)( sich)? (.+)$/),aux=m?m[1].replace('ist','<b>ist</b>')+(m[2]||'')+' ':'';
 const p2=aux+(m?m[3]:pe).split(' / ').map(x=>{let pre='',mid=x,end='';if(sep&&mid.startsWith(sep)){pre=sep;mid=mid.slice(sep.length)}if(mid.startsWith('ge')&&!stem.startsWith('ge')||mid.startsWith('gege')){pre+='ge';mid=mid.slice(2)}if(mid.endsWith('en')&&!mid.endsWith('ien')){end='en';mid=mid.slice(0,-2)}return esc(pre)+diff(stem,mid)+esc(end)}).join(' / ');return [p1,p2]}
const verbTable=list=>`<div class="tw"><table class="vb"><thead><tr><th>Infinitiv</th><th>Präteritum</th><th>Perfekt</th></tr></thead><tbody>${list.map(v=>{const [a,b]=verbForms(v),tr=P.lang==='ua'?v[4]:P.lang==='en'?v[5]:'';return `<tr><td>${esc(v[0])}<small>${esc(v[1])}${tr?' · '+esc(tr):''}</small></td><td>${a}</td><td>${b}</td></tr>`}).join('')}</tbody></table></div>`;
function refData(c){const out=[];CHAPTERS[c].flat().forEach(id=>{const x=chapter(c,id),tb=[];let h='';for(const [k,y] of x.b){if(k==='h')h=T(y);if(k==='tbl')tb.push({c:h,h:y.h.map(T),r:y.r.map(r=>r.map(T))})}if(tb.length)out.push({g:'Граматика',n:DE(x.n),tr:chapNote(x),t:tb,l:c+'/'+id})});
 for(const x of B[c+'b'].order){const y=B[c+'b'].topics[x],b=y.th.find(z=>z.tbl);if(b)out.push({g:'Слова',n:y.n,tr:y.tr,t:[{h:b.tbl[0],r:b.tbl.slice(1)}]})}return out}
let lq='';
const reference=()=>`<label class="find">${ic('find')}<input id="lq" type="search" autocomplete="off" placeholder="${t('Шукати форму або правило')}" aria-label="${t('Шукати форму або правило')}" value="${esc(lq)}"></label><div id="res"></div>`;
const catRow=i=>`<li><p class="mute sm">№${esc(i.num)}, ${esc(nameOf('lidb',i.t))}</p><p lang="de"><b>${esc(i.de)}</b></p>${i.tr?`<p class="mute sm">${esc(i.tr)}</p>`:''}${i.img?`<img src="${esc(i.img)}" alt="" loading="lazy">`:''}<p class="good" lang="de">${esc(i.o.find(o=>o.ok).t)}</p></li>`;
function search(){const el=$('res');if(!el)return;const q=lq.trim().toLowerCase(),has=x=>plain(x).toLowerCase().includes(q),no=`<p class="mute">${t('Нічого не знайдено. Спробуй коротше слово або іншу форму.')}</p>`;
 if(view==='words'){if(!q){el.innerHTML='';return}const num=q.replace('№',''),f=B.lidb.items.filter(i=>i.num.toLowerCase()===num||!/^\d+$/.test(num)&&(has(i.de)||has(i.tr)||i.o.some(o=>has(o.t))));el.innerHTML=f.length?`<section class="card"><h3>${t('Знайдено: {0}',f.length)}</h3><ul class="qa">${f.slice(0,20).map(catRow).join('')}</ul></section>`:no;return}
 const c=view,A=refData(c),vs=VERBS.filter(v=>(c==='b2'||v[6]==='1'||q)&&(!q||v.slice(0,6).some(has))),key=`<p class="mute sm">${t('Кольором: зміна в корені. Жирним: Perfekt із sein.')}</p>`;
 if(q){const f=A.map(x=>({...x,t:has(x.n)||has(x.tr)?x.t:x.t.map(y=>({...y,r:y.r.filter(r=>r.some(has))})).filter(y=>y.r.length)})).filter(x=>x.t.length);
  el.innerHTML=(vs.length?`<h2>${t('Неправильні дієслова')}</h2>${verbTable(vs.slice(0,40))}${key}`:'')+f.map(x=>`<h2 lang="de">${esc(x.n)}</h2>${x.t.map(y=>table(y.h,y.r.slice(0,30))).join('')}`).join('')||no;return}
 el.innerHTML=`<h2>${t('Неправильні дієслова')}</h2>${verbTable(vs.slice(0,6))}<details class="more"><summary>${t('Усі дієслова: {0}',vs.length)}</summary>${verbTable(vs.slice(6))}</details>${key}`+['Граматика','Слова'].map(g=>`<h2>${t(g)}</h2><div class="rows">${A.filter(x=>x.g===g).map(x=>`<details class="acc"><summary><span class="sp"><b lang="de">${esc(x.n)}</b><small>${note(x.tr)}${g==='Слова'?pl(x.t[0].r.length,'word'):pl(x.t.length,'table')}</small></span></summary>${x.t.map(y=>(y.c?`<h3>${fmt(y.c)}</h3>`:'')+table(y.h,y.r)).join('')}${x.l?`<button class="btn line" data-go="theory" data-a="${x.l}">${t('Пояснення до таблиць')}</button>`:''}</details>`).join('')}</div>`).join('')}

/* ---------- a theory chapter ---------- */
const exs=a=>`<ul class="exs">${a.map(([d,u])=>`<li><b lang="de">${fmt(d).replace(/<\/?b>/g,'')}</b>${u?`<span>${esc(u)}</span>`:''}</li>`).join('')}</ul>`;
const BL={p:x=>`<p>${fmt(T(x))}</p>`,f:x=>`<p class="fml" lang="de">${fmt(T(x))}</p>`,ul:x=>`<ul>${x.map(y=>`<li>${fmt(T(y))}</li>`).join('')}</ul>`,tip:x=>`<div class="tip"><b>${t('Запамʼятай')}</b><p>${fmt(T(x))}</p></div>`,warn:x=>`<div class="tip bad"><b>${t('Типова помилка')}</b><p>${fmt(T(x))}</p></div>`,tbl:x=>table(x.h,x.r),verbs:(x,c)=>verbTable(VERBS.filter(v=>c==='b2'||v[6]==='1'))+`<p class="mute sm">${t('Кольором: зміна в корені. Жирним: Perfekt із sein.')}</p>`,ex:x=>exs(x.map(y=>[y[0],P.lang==='de'?'':P.lang==='en'?y[2]:y[1]]))};
function chapterBody(c,x){let h='',open=0;for(const [k,y] of x.b){if(k==='h'){h+=(open?'</section>':'')+`<section class="card"><h2>${fmt(T(y))}</h2>`;open=1}else{if(!open){h+='<section class="card">';open=1}h+=(BL[k]?BL[k](y,c):'')}}return h+(open?'</section>':'')}
// how the topic compares with the learner's own language and with English
const LOGIC_OF={perfekt:['perf'],praet:['prat'],satz:['neben'],passiv:['pass'],passiv2:['pass2'],vprep:['refl','vprep']};
const LOGIC_V={same:'Логіка та сама',part:'Схоже, але є різниця',diff:'Логіка інша'};
function logicHtml(x){const l=logicOf(x);if(!l)return '';const say=(k,s)=>s?`<span><i>${t(k)}:</i> ${esc(s)}</span>`:'';
 return `<p><b class="lgv ${l.v}">${t(LOGIC_V[l.v])}</b></p><p>${fmt(T(l.t))}</p><ul class="exs">${l.ex.map(([d,u,e])=>`<li><b lang="de">${esc(d)}</b>${P.lang==='ua'?say('Українською',u):''}${say('Англійською',e)}</li>`).join('')}</ul>`}
const logicCard=ids=>{const h=ids.map(logicHtml).filter(Boolean);return h.length?`<section class="card logic"><h2>${t('З логіки нашої мови')}</h2>${h.join('<hr>')}</section>`:''};
VIEW.theory=a=>{const [c,id]=a.split('/'),x=TH[c]&&chapter(c,id);if(!x)return VIEW.b1('theory');const L=CHAPTERS[c].flat(),nx=L[L.indexOf(id)+1],g=x.go.filter(y=>B[c+'a'].topics[y]);
 return {tab:c,c,back:c+'/theory',title:t('Теорія {0}',COURSES[c].badge),h:`<article class="art"><h1 lang="de">${esc(DE(x.n))}</h1><p class="mute">${note(noteTo(DE(x.n),T(x.n)))}${esc(T(x.sub))}</p>${c==='lid'?'':logicCard(LOGIC_OF[id]||[id])}${chapterBody(c,x)}<div id="end"></div>${g.map((y,i)=>`<button class="btn wide" data-act="topic" data-k="${c}a" data-t="${y}">${g.length>1?t('Тренувати: {0}',esc(nameOf(c+'a',y))):t('Тренувати цю тему')}</button>`).join('')}${nx?`<button class="btn line wide" data-go="theory" data-a="${c}/${nx}">${t('Далі: {0}',esc(DE(chapter(c,nx).n).split(':')[0]))}</button>`:''}</article>`,
 after(){const o=new IntersectionObserver(e=>{if(e.some(y=>y.isIntersecting)){o.disconnect();if(!P.read[c+'-'+id]){P.read[c+'-'+id]=1;save()}}});o.observe($('end'))}}};

VIEW.prep=a=>{const [c,id]=a.split('/'),L=PREP[c],x=L&&L.find(y=>y.id===id);if(!x)return VIEW[L?c:'b1']('prep');const ex=c!=='lid'&&(id==='write'||id==='speak'),N=n=>ex?DE(n):T(n),S=n=>ex&&Array.isArray(n)?note(noteTo(n[2],T(n))):'';/* parts of the exam keep their German names */
 const nx=L[L.indexOf(x)+1],bl=b=>b.map(([k,y])=>BL[k](y,c)).join('');
 return {tab:c,c,back:c+'/prep',title:t('Підготовка до іспиту'),h:`<article class="art"><h1 lang="${ex?'de':''}">${N(x.n)}</h1><p class="mute">${S(x.n)}${T(x.s)}</p>${x.b.length?`<section class="card">${bl(x.b)}</section>`:''}<div class="rows">${x.i.map(y=>`<details class="acc" name="prep"><summary><span class="sp"><b>${N(y.n)}</b><small>${S(y.n)}${T(y.s)}</small></span></summary><div class="fold">${bl(y.b)}</div></details>`).join('')}</div>${x.l?`<h2>${t('Офіційні матеріали')}</h2><div class="rows">${x.l.map(y=>row({icon:'book',n:T(y[0]),s:T(y[1]),href:y[2]})).join('')}</div>`:''}${nx?`<button class="btn line wide" data-go="prep" data-a="${c}/${nx.id}">${t('Далі: {0}',T(nx.n).split(':')[0])}</button>`:''}</article>`}};

/* ---------- words, catalogue, answers ---------- */
VIEW.words=c=>{if(!COURSES[c])c='b1';const k=c+'b',b=B[k],now=cur(k);
 return {tab:c,c,back:c+'/practice',title:t(COURSES[c].words),h:`<section class="hero"><h1>${t(COURSES[c].words)}</h1><p class="sm">${t('Впевнено {0} з {1} тем',done(k),b.order.length)}</p></section>${c==='lid'?reference().replaceAll(t('Шукати форму або правило'),t('Шукати питання: слово або номер'))+row({icon:'next',n:t('По порядку з №{0}',esc(LID.o[P.pos%LID.o.length].n)),s:t('20 питань поспіль, як у переліку'),act:'data-act="seq"'}):''}
 ${b.zones.map(z=>`<p class="stepn">${t(z.n)}</p>${stations(k,z.t,now)}`).join('')}${c==='lid'?`<p class="mute sm">${t('300 загальних питань і 10 про Баден-Вюртемберг, редакція BAMF від 07.05.2025.')}</p>`:''}`}};
VIEW.vocab=a=>{const [k,x]=a.split('/'),y=B[k]?.topics[x];if(!y)return VIEW.words('b1');const c=B[k].c;
 return {tab:c,c,back:'words/'+c,title:t(COURSES[c].words),h:`<article class="art"><h1 lang="de">${esc(y.n)}</h1><p class="mute">${note(y.tr)}${esc(y.sub)}</p>${logicCard([x])}<section class="card">${y.th.map(b=>typeof b==='string'?`<p>${fmt(b)}</p>`:b.f?`<p class="fml">${fmt(b.f)}</p>`:b.ul?`<ul>${b.ul.map(z=>`<li>${fmt(z)}</li>`).join('')}</ul>`:b.tbl?table(b.tbl[0],b.tbl.slice(1)):'').join('')}</section><button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t('Тренувати ці слова')}</button></article>`}};
VIEW.answers=a=>{const [k,x]=a.split('/');if(!B[k]?.topics[x])return VIEW.lid();
 return {tab:'lid',c:'lid',back:k==='lidb'?'words/lid':'lid/practice',title:t('Питання з відповідями'),h:`<article class="art"><h1 lang="de">${esc(nameOf(k,x))}</h1>${note(trOf(k,x),'mute')}<section class="card"><ul class="qa">${of(k,x).map(i=>i.num?catRow(i):`<li><p lang="de"><b>${esc(i.de)}</b></p>${i.tr?`<p class="mute sm">${esc(i.tr)}</p>`:''}<p class="good" lang="de">${esc(i.o[0].t)}</p><p class="sm">${esc(i.why)}</p></li>`).join('')}</ul></section><button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t('Тренувати цю тему')}</button></article>`}};

/* ---------- mistakes ---------- */
VIEW.mistakes=()=>{const m=COURSES[P.rm]?P.rm:'all',f=m==='all'?null:m,d=due(f),n=Math.min(15,d.length),g={};for(const i of d){const x=i.k+'|'+i.t;g[x]=(g[x]||0)+1}
 const later=Object.keys(P.q).filter(id=>P.q[id].x&&ALL[id]&&P.q[id].d>eod()&&(!f||B[ALL[id].k].c===f)).length;
 return {tab:'mistakes',title:t('Помилки'),h:`<div class="modes" role="group" aria-label="${t('Помилки')}">${[...KS.map(c=>[c,t('Лише '+COURSES[c].badge)]),['all',t('Усе разом')]].map(([k,l])=>`<button data-rm="${k}" ${COURSES[k]?`data-c="${k}"`:''} aria-pressed="${m===k}"><b>${due(COURSES[k]?k:null).length}</b><small>${l}</small></button>`).join('')}</div>
 <section class="card" ${f?`data-c="${f}"`:''}><h2>${n?f?t('{0}, лише {1}',pl(n,'task'),COURSES[f].name):t('{0} з усіх розділів упереміш',pl(n,'task')):t('На сьогодні все виправлено')}</h2><p class="mute sm">${t('Помилка повертається через 1, 3 і 7 днів, а потім зникає з черги.')}${later?' '+t('Пізніше повернуться: {0}.',later):''}</p>${n?`<button class="btn ${f?'':'dark'} wide" data-act="review" data-f="${m}">${t('Почати, приблизно {0}',mins(n))}</button>`:''}</section>
 ${d.length?`<h2>${t('Де саме помилки')}</h2><div class="rows">${Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([x,z])=>{const [k,y]=x.split('|');return row({c:B[k].c,n:esc(nameOf(k,y)),s:note(trOf(k,y))+pl(z,'mistake'),act:`data-act="reviewTopic" data-k="${k}" data-t="${y}"`})}).join('')}</div>`:''}`}};

/* ---------- step completed ---------- */
VIEW.step=a=>{const [c,i]=a.split('/'),s=ADVICE[c]?.[+i];if(!s)return VIEW.b1('practice');const id=c+'-'+i,ok=stepDone(c,+i),won=ok[0]===ok[1]||P.steps[id],did=P.did[id],yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
 const title=c==='lid'?t(won?'Тему «{0}» пройдено!':'Після теми «{0}»',t(STEPS.lid[i].n)):won?t('Крок {0} пройдено!',+i+1):t('Після кроку {0}',+i+1);
 return {tab:c,c,back:c+'/practice',title:t('До маршруту'),h:`<div class="r head">${badge(c)}<h1>${title}</h1></div>${won?'':`<p class="mute">${t('Пройдено тем: {0} з {1}. Зазирнути можна вже зараз.',...ok)}</p>`}
 <section class="hero try"><b class="r sm">${ic('cup')}${t('Спробуй сьогодні')}</b><h2>${t(s[2])}</h2><p class="say" lang="de">${esc(s[3])}</p><button class="btn ghost" data-act="did" data-id="${id}" aria-pressed="${!!did}">${did?ic('ok')+t('Вдалося! Так тримати'):t('Зроблено')}</button></section>
 <section class="card"><h3>${t('Ти вже це можеш!')}</h3>${[s[4],s[5]].map(x=>`<p class="r can">${ic('ok')}<span>${t(x)}</span></p>`).join('')}</section>
 ${WATCH[id]?`<div><h3>${t('Подивись німецькою')}</h3><p class="mute sm">${t('Твого рівня вже досить для цього.')}</p></div><div class="rows">${WATCH[id].map(x=>row({icon:'screen',n:esc(x[0]),s:t(x[1]),href:yt(x[2])})).join('')}</div>`:''}
 ${MUSIC[id]?`<div><h3>${t('Послухай німецькою')}</h3><p class="mute sm">${t('Можна й підспівувати.')}</p></div><div class="rows">${MUSIC[id].map(x=>row({icon:'note',n:esc(x[0]),s:t(x[1]),href:yt(x[0].replace(':',''))})).join('')}</div>`:''}
 <button class="btn dark wide" data-go="${c}" data-a="practice">${t('До маршруту')}</button>`}};

/* ---------- achievements, settings ---------- */
VIEW.achievements=()=>({tab:'home',back:'home',title:t('Досягнення'),h:`<section class="card">${pill()}<p class="mute sm">${t('Один день відпочинку на тиждень не збиває стрік.')}</p><b>${t('{0} з {1} отримано',achN(),achAll())}</b>${bar(achN(),achAll(),1)}</section>
 ${ACH.map(([g,l])=>`<h2>${t(g)}</h2><div class="tiles">${l.map(([id,n,d,i,f,secret])=>{const got=P.ach[id],[a,b]=f();return `<div class="tile${got?' got':secret?' sec':''}"><span class="medal${got?' got':secret?' sec':''}">${ic(secret&&!got?'ask':i)}</span><b>${secret&&!got?'???':t(n)}</b><small>${t(d)}</small>${got?ic('ok','chk'):id==='clear'?`<small><b>${due().length} → 0</b></small>`:b>1?`<small><b>${Math.min(a,b)} / ${b}</b></small>`:''}</div>`}).join('')}</div>`).join('')}`});
VIEW.tools=()=>({tab:'home',back:'home',title:t('Корисності'),h:`<section class="hero"><h1>${t('Корисності')}</h1><p class="sm">${t('Застосунки й сайти, які справді допомагають з німецькою.')}</p></section>
 <div class="card tip"><b>${t('Спершу напиши, потім перевір')}</b><p>${t('Напиши текст без підказок, тоді дивись виправлення й шукай правило. На іспиті помічників не буде. Імена, адреси й номери документів у такі сервіси не вставляй.')}</p></div>
 ${TOOLS.map(g=>`<h2>${T(g.n)}</h2><div class="rows">${g.i.map(([n,s,p,u])=>row({icon:'link',n:esc(n),s:esc(T(s))+`<span class="note price">${esc(T(p))}</span>`,href:Array.isArray(u)?T(u):u})).join('')}</div>`).join('')}
 <p class="mute sm">${t('Сервіси перевірено у грудні 2026. Ціни й умови можуть змінитися. Це не реклама.')}</p>`});
const switcher=(act,on,label)=>`<button class="sw" role="switch" aria-checked="${!!on}" data-act="${act}" aria-label="${esc(label)}"><i></i></button>`;
VIEW.settings=()=>({tab:'home',back:'home',title:t('Налаштування'),h:`<h2>${t('Мова інтерфейсу й підказок')}</h2>${seg('data-lang',LANGS.map(l=>[l[0],l[1]]),P.lang,t('Мова інтерфейсу й підказок'))}<p class="mute sm">${t('Німецькі завдання й приклади лишаються німецькою.')}</p>
 <h2>${t('Вигляд')}</h2>${seg('data-mode',[['auto',t('Як у системі')],['light',t('Світла')],['dark',t('Темна')]],P.mode,t('Вигляд'))}
 ${P.lang==='de'?'':`<div class="card r"><span class="sp"><b>${t('Одразу показувати переклад')}</b><small>${t('Інакше він захований під «Підказка».')}</small></span>${switcher('hintAlways',P.hint,t('Одразу показувати переклад'))}</div>`}
 <div class="card r"><span class="sp"><b>${t('Звуки')}</b><small>${t('Після відповіді, наприкінці вправи і для досягнень.')}</small></span>${switcher('sound',P.sound,t('Звуки'))}</div>
 <h2>${t('Застосунок')}</h2>${row({icon:'phone',n:t('Встановити як додаток'),s:t(standalone()?'Уже встановлено':'Відкривається без браузера і працює без мережі'),act:'data-act="install"'})}
 <div class="card r start">${ic('bell')}<span><b>${t('Нагадування на телефон')}</b><small>${t('Ще не працюють: для них потрібен невеликий сервер. Це наступний крок.')}</small></span></div>
 <h2>${t('Незрозуміле слово?')}</h2>${deepl()}
 <h2>${t('Прогрес')}</h2><p class="mute sm">${t('Прогрес зберігається лише в цьому браузері. Щоб перенести його на інший пристрій, збережи копію.')}</p><div class="rows">${row({icon:'save',n:t('Зберегти копію прогресу'),act:'data-act="backup"'})}${row({icon:'repeat',n:t('Відновити з копії'),act:'data-act="restore"'})}${Object.keys(oldProgress()).length?row({icon:'next',n:t('Перенести зі старих тренажерів'),s:pl(Object.keys(oldProgress()).length,'task'),act:'data-act="importOld"'}):''}${row({icon:'close',n:t('Почати з нуля'),act:'data-act="wipe"'})}</div><input type="file" id="file" accept=".json,application/json" hidden>`});
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
