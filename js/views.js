// Screens. Each returns {h: html, tab: active tab, c: course colour, back: hash, title}.
const VIEW={};
const nameOf=(k,x)=>B[k].topics[x].n,trOf=(k,x)=>B[k].topics[x].tr;
const note=(tr,cl='')=>tr?`<span class="note ${cl}">${esc(tr)}</span>`:'';
const chapNote=x=>noteTo(x.n[2],/[а-яіїєґ]/i.test(x.n[0])||P.lang==='en'?T(x.n):T(x.sub));
const curCourse=()=>{const a=SH();return a.includes(P.c)&&cur(P.c+'a')?P.c:a.find(c=>cur(c+'a'))||(a.includes(P.c)?P.c:a[0])};
const fact=()=>{const f=FACTS[(P.fact+Math.floor(daysAgo(0)/DAY))%FACTS.length];return `<section class="card fact"><p class="r"><span class="r sp">${ic('spark')}<b class="sm">${t('Цікаві факти та поради')}</b></span><small>${t(f[0])}</small></p><h3>${t(f[1])}</h3><p class="mute sm">${t(f[2])}</p><p class="r wrap"><button class="mini" data-act="fact">${t('Ще одна')}</button>${f[3]?`<a class="sm" href="${f[3]}" ${f[3][0]==='#'?'':'target="_blank" rel="noopener"'}>${t('Дізнатися більше')}</a>`:''}</p></section>`};
const streakText=()=>{const n=streak();return n<2?t(P.days[dkey()]?'Перший день є!':'Почни сьогодні'):P.lang==='en'?`${n} days in a row`:P.lang==='de'?`${n} Tage in Folge`:pl(n,'day')+' поспіль'};
// DeepL blocks calls from a static site, so point to its own extension or phone app
const deepl=()=>{const u=navigator.userAgent,app=/Android/.test(u)?'android':/iPhone|iPad|iPod/.test(u)?'ios':'';
 return row({icon:'book',href:'https://www.deepl.com/en/'+(app?app+'-app':/Firefox/.test(u)?'firefox-extension':'chrome-extension'),n:t(app?'Застосунок DeepL':'Розширення DeepL'),s:t(app?'Безкоштовний. Скопіюй німецький текст і встав його в DeepL.':'Безкоштовне. Виділи німецький текст і натисни значок DeepL.')})};
const pill=()=>`<span class="pill">${ic('fire')}${streakText()}</span>`;
function week(){const loc=LANGS.find(l=>l[0]===P.lang)[2],d=[6,5,4,3,2,1,0].map(i=>P.days[dkey(daysAgo(i))]||0),m=Math.max(...d,1);
 return `<section class="blk weekc" data-act="achievements"><p class="r wrap"><b class="h2 sp">${t('Твій тиждень')}</b>${pill()}</p><div class="week">${d.map((n,j)=>`<div${j===6?' class="td"':''}><small>${n||''}</small><i style="height:${n/m*100}%"></i><span>${j<6?new Date(daysAgo(6-j)).toLocaleDateString(loc,{weekday:'short'}):t('сьог.')}</span></div>`).join('')}</div></section>`}
const left=(k,x)=>{const i=info(k,x);return Math.min(10,i.done?i.n:i.n-i.ok)};
const mins=n=>pl(Math.max(1,Math.round(n*.5)),'min');

// the line of the current course: the last topic, the current one and what comes next
function tripLine(k,x,over){const o=B[k].order,i=o.indexOf(x);
 return `<div class="ln${i?'':' first'}${over||i===o.length-1?' last':''}" aria-hidden="true">${[-1,0,1].map(d=>`<span class="s${d+1}">${o[i+d]&&!(over&&d>0)?`<i></i><small lang="${d?'de':''}">${d?esc(nameOf(k,o[i+d])):t(over?'Кінцева':'Ти тут')}</small>`:''}</span>`).join('')}</div>`}
function trip(){const c=curCourse(),k=c+'a',x=cur(k),nx=nextLv();
 if(!x){const l=B[k].order.at(-1);return `<section class="trip"><span class="k">${COURSES[c].name}</span><h2>${t('Маршрут пройдено!')}</h2><p class="tr">${t(nx?'Можна їхати далі: наступний рівень зараз прихований.':'Усі теми позаду. Повторюй помилки й слова, щоб не забути.')}</p>${tripLine(k,l,1)}<div class="push">${nx?`<button class="btn" data-act="showLevel" data-c="${nx}">${t('Показати: {0}',COURSES[nx].name)}</button>`:`<button class="btn" data-go="mistakes">${t('До помилок')}</button>`}</div></section>`}
 const tr=trOf(k,x),n=left(k,x),i=info(k,x),th=theoryLink(k,x),l=c==='lid'?null:logicOf(x);
 return `<section class="trip"><span class="k">${t(started()?'Далі за маршрутом':'Перша зупинка')}, ${COURSES[c].name}</span><h2 lang="de">${esc(nameOf(k,x))}</h2>${tr?`<p class="tr">${esc(tr)}</p>`:''}${tripLine(k,x)}
 <div class="d"><p class="chip" style="margin-top:1.25rem">${ic('clock')}${t('{0}, приблизно {1}',pl(n,word(k)),mins(n))}</p>${l?`<div class="gist"><p class="mute sm">${t('Суть теми')}</p><p class="g" lang="de">${l.ex.slice(0,2).map(e=>esc(e[0])).join('<br>')}</p><p>${fmt(T(l.t))}</p></div>`:''}</div>
 ${i.bad?`<p class="alert d">${ic('warn')}<span>${t('Помилки в цій темі: {0}',i.bad)}</span></p>`:''}
 <div class="push"><button class="btn" data-act="topic" data-k="${k}" data-t="${x}">${t(started()?'Продовжити':'Почати')}</button>${th?`<button class="btn line d" data-go="${th}">${t('Спершу теорія')}</button>`:''}</div></section>`}
// greeting and line of the home screen: they follow the hour, the learning and the level, and stay the same until one of them changes
function hello(){const d=new Date(),h=d.getHours(),w=d.getDay(),work=w>0&&w<6,seed=Math.floor(daysAgo(0)/DAY),pick=(a,s)=>a[(seed+s)%a.length],
  part=h<4||h>=22?'night':h<11?'morning':h<14?'noon':h<17?'day':h<20&&work?'after':'evening',
  g=pick(GREET[(d.getMonth()+1)+'-'+d.getDate()]||(part!=='night'&&part!=='evening'&&(w===6?GREET.sat:w===0&&GREET.sun))||GREET[part],0),
  n=P.days[dkey()]||0,s=streak(),bad=due().length,kw=learned(),c=curCourse(),y=cur(c+'a'),i=y&&info(c+'a',y),need=i?goal(c+'a',i.n):0,last=Object.keys(P.days).filter(k=>P.days[k]&&k!==dkey()).length,
  L=[],add=(k,v,x=1)=>{for(const l of LINES[k]||[])for(let j=0;j<x;j++)L.push([l,v])};
 let line;
 if(!started())line=[pick(LINES.first,0)];
 else if(n&&!(g[1]&&Math.floor(n/10)%2))line=[pick(n>=30?LINES.much:LINES.today,Math.floor(n/10)),n];
 else if(last&&![1,2,3].some(k=>P.days[dkey(daysAgo(k))]))line=[pick(LINES.back,0)];
 else if(g[1])line=[g[1]];
 else{if(s>2)add('streak',s,2);if(bad>9)add('bad',bad,2);if(need&&i.ok>=need*.6&&!i.done)add('near',nameOf(c+'a',y),2);if(kw>49)add('words',kw,2);add(c);add(part==='after'?'evening':part);add('any');line=pick(L,h>>2)}
 const date=d.toLocaleDateString(LANGS.find(l=>l[0]===P.lang)[2],{weekday:'long',day:'numeric',month:'long'});
 return `<header class="hi"><h1 lang="de">${g[0]}</h1><p>${date[0].toUpperCase()+date.slice(1)}. ${esc(T(line[0]).replace('{0}',line[1]))}</p></header>`}
// pictures of the next words look out from behind the card
const peeks=ids=>{const l=[];for(const id of [...ids,'der Umzug','das Haus','der Zug',...WL]){const p=picOf(id);if(l.length>2)break;if(p&&!isPhoto(p)){const n=p.split(' ')[0];if(has(window.PICS,n)&&!l.includes(n))l.push(n)}}return `<span class="peeks" aria-hidden="true">${l.map(svgPic).join('')}</span>`};
const oldCard=()=>{const old=!P.old&&Object.keys(oldProgress()).length;return old?`<section class="card oldc"><h3>${t('Знайдено прогрес зі старих тренажерів')}</h3><p class="mute sm">${t('Можна перенести: {0}.',pl(old,'task'))}</p><p class="r"><button class="btn dark" data-act="importOld">${t('Перенести')}</button><button class="btn line" data-act="skipOld">${t('Не треба')}</button></p></section>`:''};
// first visit: which levels to show
let picked=null;
function chooser(){if(!picked)picked=new Set(P.old?[]:Object.keys(oldProgress()).map(id=>B[ALL[id].k].c).filter(c=>KS.includes(c)));
 return {tab:'home',h:`${oldCard()}<section class="pick"><h1>${t('Що ти зараз вчиш?')}</h1><p class="mute">${t('Можна вибрати кілька. Решту сховаємо, щоб не заважала. Змінити вибір можна будь-коли в меню «Мої рівні».')}</p>
 <div class="list">${KS.map(c=>`<button class="li" role="checkbox" aria-checked="${picked.has(c)}" data-act="pickLevel" data-c="${c}">${badge(c)}<span class="sp"><b>${COURSES[c].name}</b><small>${t(COURSES[c].about)}</small></span><span class="tk-b">${ic('ok')}</span></button>`).join('')}</div>
 <button class="btn dark wide" data-act="pickDone" ${picked.size?'':'disabled'}>${t('Готово')}</button><button class="lk" data-act="pickAll">${t('Показати все')}</button></section>${seg('data-lang',LANGS.map(l=>[l[0],l[1]]),P.lang,t('Мова інтерфейсу й підказок'))}`}}
VIEW.home=()=>{if(!P.lvd&&(picked||!started()))return chooser();
 const a=SH(),BK=Object.keys(B).filter(k=>NOT_W(k)&&a.includes(B[k].c)),total=BK.reduce((s,k)=>s+B[k].items.length,0),known=BK.reduce((s,k)=>s+know(k),0),wq=queue(),n=due().length,any=deck().length;
 const weak=Object.keys(B).filter(k=>B[k].c==='w'||a.includes(B[k].c)).flatMap(k=>B[k].order.filter(y=>k!=='wb'||wordsOn(SETS[y].z)).map(y=>[k,y,info(k,y).bad])).filter(y=>y[2]).sort((p,q)=>q[2]-p[2]).slice(0,3),by=[...a,'w'].map(k=>[k,due(k).length]).filter(y=>y[1]);
 return {tab:'home',h:`<div class="home"><div class="h-a">${hello()}${oldCard()}
 <div class="duo"><div class="tilew">${peeks(wq.q)}<button class="sq" data-go="words"><b>${t('Слова')}</b><small>${any?!wq.q.length?t('На зараз усе повторено'):t('Повторити: {0}. Нових: {1}.',Math.min(30,wq.d.length),Math.min(wq.n.length,opt().n)):t('Картки з картинками')}</small><span class="num">${any?wq.q.length||ic('ok'):WL.length}</span></button></div>
 <button class="sq" data-go="mistakes"><b>${t('Помилки')}</b><small>${n?by.map(([k,y])=>COURSES[k].badge+': '+y).join(', '):t('Колія вільна, можна їхати далі.')}</small><span class="num">${n}</span></button></div>${week()}</div>${trip()}</div>
 <section class="route"><p class="tot"><b class="num">${known}</b> ${t('з {0} завдань ти вже знаєш',total)}</p><div id="mapbar"></div><div id="map" role="group" aria-label="${t('Карта маршруту')}"></div></section>
 <div class="list d crs">${a.map(k=>{const y=cur(k+'a'),[p,q]=units(k).p[1];return li2({c:k,n:COURSES[k].name,s:y?t('Далі: {0}',esc(nameOf(k+'a',y))):t('Маршрут пройдено!'),x:`<span class="cb" data-c="${k}">${bar(p,q)}</span>`,v:`${p} / ${q}`,act:`data-go="${k}"`})}).join('')}</div>
 <div class="three b3 d"><section class="blk d"><b class="h2">${t('Слабкі місця')}</b>${weak.length?`<div class="list">${weak.map(([k,y,z])=>li2({c:B[k].c,n:esc(nameOf(k,y)),s:note(trOf(k,y))+pl(z,'mistake'),act:`data-act="topic" data-k="${k}" data-t="${y}"`})).join('')}</div>`:`<p class="mute sm">${t('Поки що немає помилок.')}</p>`}</section>
 <section class="blk d" data-act="achievements"><b class="h2">${t('Досягнення')}</b><p class="mute sm">${t('{0} з {1} отримано',achN(),achAll())}</p><p class="medals">${ACH.flatMap(a=>a[1]).filter(a=>P.ach[a[0]]).slice(-5).map(a=>`<span class="medal got">${ic(a[3])}</span>`).join('')||`<span class="medal">${ic('flag')}</span>`}</p></section>${fact()}</div>
 <div class="m">${fact()}</div>
 <div class="list m">${li2({icon:'link',n:t('Корисності'),s:t('Перевірка текстів, словники, новини'),act:'data-go="tools"'})}${P.inst||standalone()?'':li2({icon:'phone',n:t('Встановити як додаток'),s:t('Своя іконка, відкривається без браузера і працює без мережі.'),act:'data-act="install"'})}</div>`}};

/* ---------- route map: the whole route, or one section up close (address #home/b1). The same line and stations move between both ---------- */
const smooth=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
let mapFrame=0,mapNow='';
// the map is computed in design pixels; on large screens the root font size enlarges them
const unit=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)/16,rem=x=>x/16+'rem';
const mapHint=c=>c?`<div class="r wrap mapbar"><button class="mini r" data-go="home">${ic('back')}${t('Вся карта')}</button><span class="r sp">${badge(c)}<b class="h2 sp">${esc(COURSES[c].name)}</b></span></div><p class="r"><span class="mute sm sp">${t('Натисни на тему, щоб почати.')}</span><button class="mini" data-go="${c}">${t('Відкрити розділ')}</button></p>`:`<p class="mute sm">${t('Натисни на розділ, щоб наблизити його й побачити теми.')}</p>`;
// where the sections lie on the whole map, as parts of its width and height; B1 and LiD run side by side, the rest in one line
const PLACE={a1:[.03,.33,.5],b1:[.47,.67,.26],lid:[.47,.67,.78],b2:[.8,.97,.5]};
function places(){const a=SH(),cols=[['a1'],['b1','lid'],['b2']].map(x=>x.filter(c=>a.includes(c))).filter(x=>x.length),pair=cols.some(x=>x[1]),n=cols.length,P1={};
 if(a.length===KS.length)return {cols,pair,hubs:[.4,.735],P:PLACE};
 const X=n===1?pair?[[.26,.74]]:[[.04,.96]]:n===2?[[.04,.4],[.6,.96]]:[[.03,.29],[.37,.63],[.71,.97]],hubs=n===1?pair?[.1,.9]:[]:n===2?[.5]:[.33,.67];
 cols.forEach((x,i)=>x.forEach((c,j)=>P1[c]=[...X[i],x[1]?[.26,.78][j]:pair?.5:.62]));return {cols,pair,hubs,P:P1}}
// a line through points; k marks a corner that is rounded
const mapPath=a=>a.map((q,i)=>{if(!i)return `M${q.x} ${q.y}`;if(!q.k||!a[i+1])return `L${q.x} ${q.y}`;const at=n=>{const dx=n.x-q.x,dy=n.y-q.y,l=Math.hypot(dx,dy)||1,r=Math.min(16,l/2);return `${q.x+dx/l*r} ${q.y+dy/l*r}`};return `L${at(a[i-1])}Q${q.x} ${q.y} ${at(a[i+1])}`}).join('');
function drawMap(z=arg,from){const el=$('map');if(!el||!el.offsetWidth)return;cancelAnimationFrame(mapFrame);if(!SH().includes(z))z='';if(from&&!SH().includes(from))from='';
 const S0=unit(),w=el.offsetWidth/S0,big=w>=700,G=places(),PL=G.P,KV=SH(),H=G.pair?big?250:214:big?150:128,c=z||from||'';
 // whole map: one line and small stops per section
 const pts=k=>{const [x0,x1,y]=PL[k],o=B[k+'a'].order;return o.map((x,i)=>({x:w*(x0+(x1-x0)*i/(o.length-1)),y:H*y,t:x}))};
 const upTo=k=>{const n=B[k+'a'].order.indexOf(cur(k+'a'));return n<0?B[k+'a'].order.length-1:n};
 const link=(x0,y0,x1,y1,k)=>{const m=(x0+x1)/2;return `<path d="M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}" stroke="var(--rule)"/>`};
 const whole=k=>{const a=pts(k),u=upTo(k);return `<g data-sec="${k}"><path d="M${a[0].x} ${a[0].y}H${a.at(-1).x}" stroke="var(--rule)"/>${u?`<path class="dr" pathLength="1" d="M${a[0].x} ${a[0].y}H${a[u].x}" stroke="var(--ink)"/>`:''}${a.map((q,i)=>`<circle cx="${q.x}" cy="${q.y}" r="${i===u?(big?8:5.5):big?3.5:1.6}" ${i===u?`stroke="var(--ink)" stroke-width="${big?5:4}"`:''} fill="var(--up)"/>`).join('')}</g>`};
 const mid=H*(G.pair?.5:.62),joins=G.hubs.map((h,i)=>{const L=G.cols.length===1?i?G.cols[0]:[]:G.cols[i],R=G.cols.length===1?i?[]:G.cols[0]:G.cols[i+1];return L.map(k=>link(w*PL[k][1],H*PL[k][2],w*h,mid,k)).join('')+R.map(k=>link(w*h,mid,w*PL[k][0],H*PL[k][2],k)).join('')}).join('');
 const all=joins+KV.map(whole).join('')+G.hubs.map(x=>`<circle cx="${w*x}" cy="${mid}" r="${big?11:8}" fill="var(--up)" stroke="var(--ink)" stroke-width="4"/>`).join('');
 const secs=KV.map(k=>{const [x0,x1,y]=PL[k],low=k==='lid'&&G.pair&&(!big||w<900),n=B[k+'a'].order.length,bw=Math.max(w*(x1-x0)+(big?40:16),big?(k==='lid'?260:190):92),x=Math.min(Math.max(w*(x0+x1)/2-bw/2,0),w-bw);return `<button class="mb${low?' low':''}" data-c="${k}" data-go="home" data-a="${k}" style="left:${rem(x)};top:${rem(H*y-(low?20:48))};width:${rem(bw)}" aria-description="${esc(t('Наблизити: {0}',COURSES[k].name))}"><span class="r">${badge(k)}${big?`<b class="sm">${esc(COURSES[k].name)}</b>`:''}<small>${done(k+'a')} / ${n}</small></span></button>`}).join('');
 // one section up close: rows of stations, the line turns at the edge like a serpentine
 let S=[],P1=[],h=H,lab='';if(c){const a=pts(c),cols=w<420?3:w<700?4:w<960?5:6,cw=(w-20)/cols,rh=big?134:120,u=upTo(c),start={};let i=0;for(const s of STEPS[c]){start[i]=s.map;i+=s.t.length}
  a.forEach((q,i)=>{const r=Math.floor(i/cols),j=i%cols,X=10+cw*(r%2?cols-1-j:j)+cw/2,Y=40+r*rh;S.push({...q,X,Y,i});P1.push(S.at(-1));
   if(j===cols-1&&a[i+1]){const e=r%2?3:w-3,m={x:(q.x+a[i+1].x)/2,y:q.y,X:e,k:1};P1.push({...m,Y},{...m,Y:Y+rh})}});
  h=40+Math.ceil(a.length/cols)*rh-8;
  lab=S.map(q=>{const d=info(c+'a',q.t).done;return `<button class="mst${d?' ok':q.i===u?' now':''}" data-act="station" data-k="${c}a" data-t="${q.t}" style="left:${rem(q.X-cw/2+5)};top:${rem(q.Y-34)};width:${rem(cw-10)};animation-delay:${q.i*8}ms"><i>${start[q.i]?t(start[q.i]):''}</i><b lang="de">${esc(nameOf(c+'a',q.t))}</b>${big?note(trOf(c+'a',q.t)):''}</button>`}).join('')}
 el.dataset.c=c;el.classList.toggle('near',!!z);$('mapbar').innerHTML=mapHint(z);
 el.innerHTML=`<svg width="${w*S0}" height="${Math.max(h,H)*S0}" viewBox="0 0 ${w} ${Math.max(h,H)}" aria-hidden="true"><g id="mAll">${all}</g>${c?`<g id="mOne"><path stroke="var(--rule)"/><path stroke="var(--ink)"/>${S.map(q=>`<circle stroke="var(--ink)" fill="var(--${info(c+'a',q.t).done?'af':'up'})"/>`).join('')}${S.map((q,i)=>`<text x="${q.X}" y="${q.Y+4.5}" text-anchor="middle" fill="var(--${info(c+'a',q.t).done?'ao':'ink'})">${i+1}</text>`).join('')}</g>`:''}</svg><div class="msecs">${secs}</div><div class="msts" ${z?'':'hidden'}>${lab}</div>`;
 const A=$('mAll'),O=$('mOne'),sec=el.querySelector('.msecs'),sts=el.querySelector('.msts'),fx=c?w*(PL[c][0]+PL[c][1])/2:0,fy=c?H*PL[c][2]:0,u=c?upTo(c):0;
 // p: 0 is the whole map, 1 is the section up close
 const show=p=>{el.style.height=rem(H+(h-H)*p);const tr=u=>`translate(${(w/2-fx)*p*u}px,${(h/2-fy)*p*.4*u}px) scale(${1+p*2.4})`;
  A.style.transformOrigin=`${fx}px ${fy}px`;sec.style.transformOrigin=`${fx*S0}px ${fy*S0}px`;A.style.transform=tr(1);sec.style.transform=tr(S0);A.style.opacity=sec.style.opacity=Math.max(0,1-p*1.9);sec.style.visibility=p>.5?'hidden':'';
  if(!O)return;O.style.opacity=Math.min(1,p*4);const at=q=>({x:q.x+(q.X-q.x)*p,y:q.y+(q.Y-q.y)*p,k:q.k}),L=P1.map(at);
  const [a,b,...x]=O.children,r=x.slice(0,S.length);x.slice(S.length).forEach(n=>n.style.opacity=Math.max(0,p*5-4));a.setAttribute('d',mapPath(L));b.setAttribute('d',mapPath(L.slice(0,P1.indexOf(S[u])+1)));
  r.forEach((n,i)=>{const q=at(S[i]);n.setAttribute('cx',q.x);n.setAttribute('cy',q.y);n.setAttribute('r',(big?3.5:1.6)+((i===u?15:12)-(big?3.5:1.6))*p);n.setAttribute('stroke-width',(i===u?5:2.5)*p)})};
 const still=from===undefined||matchMedia('(prefers-reduced-motion:reduce)').matches;mapNow=z;if(still){show(z?1:0);return}
 const t0=performance.now(),ms=650;sts.hidden=true;show(z?0:1);
 const step=n=>{const x=Math.min(1,Math.max(0,(n-t0)/ms)),e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;show(z?e:1-e);if(x<1)mapFrame=requestAnimationFrame(step);else sts.hidden=!z};mapFrame=requestAnimationFrame(step)}
// follows the address: from the whole map to a section, back, or from one section to another
function zoomMap(z){if(!SH().includes(z))z='';if(z===mapNow)return;if(z){P.c=z;save()}drawMap(z,z?'':mapNow);document.querySelector('.route').scrollIntoView({block:z?'start':'nearest',behavior:smooth()});(z?document.querySelector('#mapbar button'):$('map').querySelector(`[data-a="${$('map').dataset.c}"]`))?.focus({preventScroll:true})}

/* ---------- course: theory, practice, reference ---------- */
const PART={};
const topicNote=(k,x)=>{const i=info(k,x),n=pl(i.n,word(k));return n+(i.bad?', '+pl(i.bad,'mistake'):i.seen&&!i.done?', '+t('знаєш {0}',i.ok):'')};
const station=(k,x,now)=>{const i=info(k,x),me=x===now,b=`<button data-act="station" data-k="${k}" data-t="${x}"><span class="sp"><b lang="de">${esc(nameOf(k,x))}</b><small>${note(trOf(k,x))}${topicNote(k,x)}</small></span>${i.done?`<small class="sure">${t('Впевнено')}</small>`:''}${ic('next','go')}</button>`;
 return `<li class="st${i.done?' ok':''}${me?' now':''}">${me?`<div class="stn">${b}<span class="r">${bar(i.ok,goal(k,i.n))}<span>${t('{0} з {1}',Math.min(i.ok,goal(k,i.n)),goal(k,i.n))}</span></span><button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t(i.seen?'Продовжити':'Почати')}</button></div>`:b}</li>`};
const stations=(k,list,now)=>`<ul class="line">${list.map(x=>station(k,x,now)).join('')}</ul>`;
const adviceNote=id=>MUSIC[id]?'Що ти зможеш і що послухати':WATCH[id]?'Що ти зможеш і що подивитися':'Що ти зможеш у житті';
for(const c of KS)VIEW[c]=a=>{
 const parts=[['theory',t('Теорія')],['practice',t('Практика')]];if(c!=='lid')parts.push(['ref',t('Довідник')]);parts.push(['prep',t('Іспит')]);
 const p=PART[c]=parts.some(x=>x[0]===a)?a:PART[c]||'practice',C=COURSES[c],n=CHAPTERS[c].flat().length;
 const about=p==='theory'?t('Розділів: {0}, прочитано: {1}.',n,readN(c)):p==='ref'?t('Усі таблиці рівня в одному місці.'):p==='prep'?t('Етапи іспиту, поради і готові фрази.'):t(C.about);
 return {tab:c,c,h:`<section class="hero"><h1>${C.name}</h1><p class="sm">${about}</p></section>${SH().includes(c)?'':`<div class="card r wrap"><span class="sp"><b>${t('Цей рівень прихований')}</b><small>${t('У меню й на карті його зараз не видно.')}</small></span><button class="btn line fix" data-act="showLevel" data-c="${c}">${t('Показати')}</button></div>`}<div class="${SH().includes(c)?'m':''}">${seg(`data-go="${c}" data-a`,parts,p,C.name)}</div><div class="part">${{theory:theoryList,practice,ref:reference,prep:prepList}[p](c)}</div>`}};
const examRow=c=>row({icon:'clock',n:t(COURSES[c].exam),s:P.ex[c]?t('Останній результат: {0} з {1}',P.ex[c].g,P.ex[c].n):t(c==='lid'?'33 питання, 60 хвилин, без перекладу':'20 завдань, пояснення в кінці'),act:`data-act="exam" data-c="${c}"`});
// exam preparation: list of pages, then a page with one fold-out per stage or case
const prepList=c=>`<div class="rows">${PREP[c].map(x=>row({icon:x.icon,n:T(x.n),s:T(x.s),act:`data-go="prep" data-a="${c}/${x.id}"`})).join('')}</div><p class="stepn">${t('Перевір себе')}</p>${examRow(c)}`;
const mixRow=(c,i,k,xs)=>{const n=wrong(k,xs).length;return row({icon:'repeat',n:t(i===''?'Усі теми разом':xs.every(x=>info(k,x).done)?'Повторити весь крок':'Крок упереміш'),s:n?t('Тільки помилки: {0}',n):t('Завдання з різних тем'),act:`data-act="steps" data-c="${c}" data-i="${i}"`})};
function practice(c){const k=c+'a',now=cur(k);
 return STEPS[c].map((s,i)=>`<p class="stepn">${t(s.n)}</p>${stations(k,s.t,now)}${s.t.length>1&&s.t.some(x=>info(k,x).seen)?mixRow(c,i,k,s.t):''}${ADVICE[c][i]?row({icon:ADVICE[c][i][1],n:t(ADVICE[c][i][0]),s:t(adviceNote(c+'-'+i)),act:`data-go="step" data-a="${c}/${i}"`,on:P.steps[c+'-'+i]}):''}`).join('')
 +(c==='lid'?`<p class="stepn">${t('Офіційні питання')}</p>`+row({icon:'book',n:t(COURSES.lid.words),s:t('310 питань з офіційного переліку'),act:'data-go="words" data-a="lid"'}):'')
 +(B[k].items.some(i=>P.q[i.id])?mixRow(c,'',k,B[k].order):'')+examRow(c)+row({icon:'talk',n:t('Підготовка до іспиту'),s:t(c==='lid'?'Як проходить тест, поради, план':'Етапи, партнер, фрази, план'),act:`data-go="${c}" data-a="prep"`})}
const chapter=(c,id)=>TH[c].find(x=>x.id===id);
const chapName=(c,x)=>DE(x.n);
const readMin=x=>Math.max(1,Math.round(JSON.stringify(x.b).length/3/900)); // every text is stored in three languages
const theoryList=c=>{const next=CHAPTERS[c].flat().find(x=>!P.read[c+'-'+x]);return CHAPTERS[c].map((ids,i)=>`<p class="stepn">${t(STEPS[c][i].n)}</p><div class="rows">${ids.map(id=>{const x=chapter(c,id),d=P.read[c+'-'+id],m=t('{0} хв',readMin(x));return row({icon:d?'ok':'book',on:d,n:esc(chapName(c,x)),s:note(chapNote(x))+(d?t('Прочитано'):id===next&&readN(c)?t('Читати далі, {0}',m):m),act:`data-go="theory" data-a="${c}/${id}"`})}).join('')}</div>`).join('')};

/* ---------- reference: all tables, changed letters highlighted ---------- */
// irregular verbs a beginner needs first
const FIRST=new Set('sein haben werden können müssen dürfen wollen sollen mögen wissen gehen fahren kommen fliegen laufen bleiben essen trinken schlafen lesen sehen schreiben sprechen verstehen helfen geben nehmen finden bringen denken waschen beginnen stehen sitzen liegen treffen tragen heißen'.split(' '));
const lvl=(c,v)=>c==='b2'||(c==='a1'?FIRST.has(v[0]):v[6]==='1');
const VERBS=window.IRREG.trim().split('\n').map(l=>l.split('|'));
// marks the part of a form that differs from the infinitive: gehen, ging, gegangen → g[ing], geg[ang]en
function diff(stem,form){let a=0,z=0;while(a<stem.length&&a<form.length&&stem[a]===form[a])a++;while(z<stem.length-a&&z<form.length-a&&stem.at(-1-z)===form.at(-1-z))z++;if(a+z>=form.length&&z&&a<stem.length)z--;return a===stem.length?esc(form):esc(form.slice(0,a))+'<em>'+esc(form.slice(a,form.length-z))+'</em>'+esc(z?form.slice(-z):'')}
function verbForms(v){const [inf,pr,pe]=[v[0].replace(' (sich)',''),v[2],v[3]],sep=pr.includes(' ')?pr.split(' ').pop():'',base=sep&&inf.startsWith(sep)?inf.slice(sep.length):inf,stem=base.replace(/e?n$/,'');
 const p1=pr.split(' / ').map(f=>{const [h,...r]=f.split(' ');return diff(stem,h)+(r.length?' '+esc(r.join(' ')):'')}).join(' / ');
 const m=pe.match(/^((?:hat|ist)(?: \/ (?:hat|ist))?)( sich)? (.+)$/),aux=m?m[1].replace('ist','<b>ist</b>')+(m[2]||'')+' ':'';
 const p2=aux+(m?m[3]:pe).split(' / ').map(x=>{let pre='',mid=x,end='';if(sep&&mid.startsWith(sep)){pre=sep;mid=mid.slice(sep.length)}if(mid.startsWith('ge')&&!stem.startsWith('ge')||mid.startsWith('gege')){pre+='ge';mid=mid.slice(2)}if(mid.endsWith('en')&&!mid.endsWith('ien')){end='en';mid=mid.slice(0,-2)}return esc(pre)+diff(stem,mid)+esc(end)}).join(' / ');return [p1,p2]}
const verbTable=list=>`<div class="tw"><table class="vb"><thead><tr><th>Infinitiv</th><th>Präteritum</th><th>Perfekt</th></tr></thead><tbody>${list.map(v=>{const [a,b]=verbForms(v),tr=P.lang==='ua'?v[4]:P.lang==='en'?v[5]:'';return `<tr><td>${esc(v[0])}<small>${esc(v[1])}${tr?' · '+esc(tr):''}</small></td><td>${a}</td><td>${b}</td></tr>`}).join('')}</tbody></table></div>`;
function refData(c){const out=[];CHAPTERS[c].flat().forEach(id=>{const x=chapter(c,id),tb=[];let h='';for(const [k,y] of x.b){if(k==='h')h=T(y);if(k==='tbl')tb.push({c:h,h:y.h.map(T),r:y.r.map(r=>r.map(T))})}if(tb.length)out.push({g:'Граматика',n:DE(x.n),tr:chapNote(x),t:tb,l:c+'/'+id})});return out}
let lq='';
const reference=()=>`<label class="find">${ic('find')}<input id="lq" type="search" autocomplete="off" placeholder="${t('Шукати форму або правило')}" aria-label="${t('Шукати форму або правило')}" value="${esc(lq)}"></label><div id="res"></div>`;
const catRow=i=>`<li><p class="mute sm">№${esc(i.num)}, ${esc(nameOf('lidb',i.t))}</p><p lang="de"><b>${esc(i.de)}</b></p>${i.tr?`<p class="mute sm">${esc(i.tr)}</p>`:''}${i.img?`<img src="${esc(i.img)}" alt="" loading="lazy">`:''}<p class="good" lang="de">${esc(i.o.find(o=>o.ok).t)}</p></li>`;
function search(){const el=$('res');if(!el)return;const q=lq.trim().toLowerCase(),has=x=>plain(x).toLowerCase().includes(q),no=`<p class="mute">${t('Нічого не знайдено. Спробуй коротше слово або іншу форму.')}</p>`;
 if(view==='words'){if(arg!=='lid')return;if(!q){el.innerHTML='';return}const num=q.replace('№',''),f=B.lidb.items.filter(i=>i.num.toLowerCase()===num||!/^\d+$/.test(num)&&(has(i.de)||has(i.tr)||i.o.some(o=>has(o.t))));el.innerHTML=f.length?`<section class="card"><h3>${t('Знайдено: {0}',f.length)}</h3><ul class="qa">${f.slice(0,20).map(catRow).join('')}</ul></section>`:no;return}
 const c=view,A=refData(c),vs=VERBS.filter(v=>(q||lvl(c,v))&&(!q||v.slice(0,6).some(has))),key=`<p class="mute sm">${t('Кольором: зміна в корені. Жирним: Perfekt із sein.')}</p>`;
 if(q){const f=A.map(x=>({...x,t:has(x.n)||has(x.tr)?x.t:x.t.map(y=>({...y,r:y.r.filter(r=>r.some(has))})).filter(y=>y.r.length)})).filter(x=>x.t.length);
  el.innerHTML=(vs.length?`<h2>${t('Неправильні дієслова')}</h2>${verbTable(vs.slice(0,40))}${key}`:'')+f.map(x=>`<h2 lang="de">${esc(x.n)}</h2>${x.t.map(y=>table(y.h,y.r.slice(0,30))).join('')}`).join('')||no;return}
 el.innerHTML=`<h2>${t('Неправильні дієслова')}</h2>${verbTable(vs.slice(0,6))}<details class="more"><summary>${t('Усі дієслова: {0}',vs.length)}</summary>${verbTable(vs.slice(6))}</details>${key}`+['Граматика'].map(g=>`<h2>${t(g)}</h2><div class="rows">${A.filter(x=>x.g===g).map(x=>`<details class="acc"><summary><span class="sp"><b lang="de">${esc(x.n)}</b><small>${note(x.tr)}${pl(x.t.length,'table')}</small></span></summary>${x.t.map(y=>(y.c?`<h3>${fmt(y.c)}</h3>`:'')+table(y.h,y.r)).join('')}${x.l?`<button class="btn line" data-go="theory" data-a="${x.l}">${t('Пояснення до таблиць')}</button>`:''}</details>`).join('')}</div>`).join('')+row({c:'w',n:t('Словник'),s:t('Слова з артиклем, множиною й формами'),act:'data-go="words" data-a="dict"'})}

/* ---------- a theory chapter ---------- */
const exs=a=>`<ul class="exs">${a.map(([d,u])=>`<li><b lang="de">${fmt(d).replace(/<\/?b>/g,'')}</b>${u?`<span>${esc(u)}</span>`:''}</li>`).join('')}</ul>`;
const BL={p:x=>`<p>${fmt(T(x))}</p>`,f:x=>`<p class="fml" lang="de">${fmt(T(x))}</p>`,ul:x=>`<ul>${x.map(y=>`<li>${fmt(T(y))}</li>`).join('')}</ul>`,tip:x=>`<div class="tip"><b>${t('Запамʼятай')}</b><p>${fmt(T(x))}</p></div>`,warn:x=>`<div class="tip bad"><b>${t('Типова помилка')}</b><p>${fmt(T(x))}</p></div>`,tbl:x=>table(x.h,x.r),verbs:(x,c)=>verbTable(VERBS.filter(v=>lvl(c,v)))+`<p class="mute sm">${t('Кольором: зміна в корені. Жирним: Perfekt із sein.')}</p>`,ex:x=>exs(x.map(y=>[y[0],P.lang==='de'?'':P.lang==='en'?y[2]:y[1]]))};
function chapterBody(c,x){let h='',open=0;for(const [k,y] of x.b){if(k==='h'){h+=(open?'</section>':'')+`<section class="card"><h2>${fmt(T(y))}</h2>`;open=1}else{if(!open){h+='<section class="card">';open=1}h+=(BL[k]?BL[k](y,c):'')}}return h+(open?'</section>':'')}
// how the topic compares with the learner's own language and with English
const LOGIC_OF={perfekt:['perf'],praet:['prat'],satz:['neben'],passiv:['pass'],passiv2:['pass2'],vprep:['refl','vprep']};
const LOGIC_V={same:'Логіка та сама',part:'Схоже, але є різниця',diff:'Логіка інша'};
function logicHtml(x){const l=logicOf(x);if(!l)return '';const say=(k,s)=>s?`<span><i>${t(k)}:</i> ${esc(s)}</span>`:'';
 return `<p><b class="lgv ${l.v}">${t(LOGIC_V[l.v])}</b></p><p>${fmt(T(l.t))}</p><ul class="exs">${l.ex.map(([d,u,e])=>`<li><b lang="de">${esc(d)}</b>${P.lang==='ua'?say('Українською',u):''}${say('Англійською',e)}</li>`).join('')}</ul>`}
const logicCard=ids=>{const h=ids.map(logicHtml).filter(Boolean);return h.length?`<section class="card logic"><h2>${t('З логіки нашої мови')}</h2>${h.join('<hr>')}</section>`:''};
VIEW.theory=a=>{const [c,id]=a.split('/'),x=TH[c]&&chapter(c,id);if(!x)return VIEW.a1('theory');const L=CHAPTERS[c].flat(),nx=L[L.indexOf(id)+1],g=x.go.filter(y=>B[c+'a'].topics[y]);
 return {tab:c,c,back:c+'/theory',title:t('Теорія {0}',COURSES[c].badge),h:`<article class="art"><h1 lang="de">${esc(DE(x.n))}</h1><p class="mute">${note(noteTo(DE(x.n),T(x.n)))}${esc(T(x.sub))}</p>${c==='lid'?'':logicCard(LOGIC_OF[id]||[id])}${chapterBody(c,x)}<div id="end"></div>${g.map((y,i)=>`<button class="btn wide" data-act="topic" data-k="${c}a" data-t="${y}">${g.length>1?t('Тренувати: {0}',esc(nameOf(c+'a',y))):t('Тренувати цю тему')}</button>`).join('')}${nx?`<button class="btn line wide" data-go="theory" data-a="${c}/${nx}">${t('Далі: {0}',esc(DE(chapter(c,nx).n).split(':')[0]))}</button>`:''}</article>`,
 after(){const o=new IntersectionObserver(e=>{if(e.some(y=>y.isIntersecting)){o.disconnect();if(!P.read[c+'-'+id]){P.read[c+'-'+id]=1;save()}}});o.observe($('end'))}}};

VIEW.prep=a=>{const [c,id]=a.split('/'),L=PREP[c],x=L&&L.find(y=>y.id===id);if(!x)return VIEW[L?c:'a1']('prep');const ex=c!=='lid'&&(id==='write'||id==='speak'),N=n=>ex?DE(n):T(n),S=n=>ex&&Array.isArray(n)?note(noteTo(n[2],T(n))):'';/* parts of the exam keep their German names */
 const nx=L[L.indexOf(x)+1],bl=b=>b.map(([k,y])=>BL[k](y,c)).join('');
 return {tab:c,c,back:c+'/prep',title:t('Підготовка до іспиту'),h:`<article class="art"><h1 lang="${ex?'de':''}">${N(x.n)}</h1><p class="mute">${S(x.n)}${T(x.s)}</p>${x.b.length?`<section class="card">${bl(x.b)}</section>`:''}<div class="rows">${x.i.map(y=>`<details class="acc" name="prep"><summary><span class="sp"><b>${N(y.n)}</b><small>${S(y.n)}${T(y.s)}</small></span></summary><div class="fold">${bl(y.b)}</div></details>`).join('')}</div>${x.l?`<h2>${t('Офіційні матеріали')}</h2><div class="rows">${x.l.map(y=>row({icon:'book',n:T(y[0]),s:T(y[1]),href:y[2]})).join('')}</div>`:''}${nx?`<button class="btn line wide" data-go="prep" data-a="${c}/${nx.id}">${t('Далі: {0}',T(nx.n).split(':')[0])}</button>`:''}</article>`}};

/* ---------- catalogue of the official questions, answers ---------- */
const catalogue=()=>{const c='lid',k='lidb',b=B[k],now=cur(k);
 return {tab:c,c,back:'lid/practice',title:t(COURSES[c].words),h:`<section class="hero"><h1>${t(COURSES[c].words)}</h1><p class="sm">${t('Впевнено {0} з {1} тем',done(k),b.order.length)}</p></section>${reference().replaceAll(t('Шукати форму або правило'),t('Шукати питання: слово або номер'))}${row({icon:'next',n:t('По порядку з №{0}',esc(LID.o[P.pos%LID.o.length].n)),s:t('20 питань поспіль, як у переліку'),act:'data-act="seq"'})}
 ${b.zones.map(z=>`<p class="stepn">${t(z.n)}</p>${stations(k,z.t,now)}`).join('')}<p class="mute sm">${t('300 загальних питань і 10 про Баден-Вюртемберг, редакція BAMF від 07.05.2025.')}</p>`}};
VIEW.answers=a=>{const [k,x]=a.split('/');if(!B[k]?.topics[x])return VIEW.lid();
 return {tab:'lid',c:'lid',back:k==='lidb'?'words/lid':'lid/practice',title:t('Питання з відповідями'),h:`<article class="art"><h1 lang="de">${esc(nameOf(k,x))}</h1>${note(trOf(k,x),'mute')}<section class="card"><ul class="qa">${of(k,x).map(i=>i.num?catRow(i):`<li><p lang="de"><b>${esc(i.de)}</b></p>${i.tr?`<p class="mute sm">${esc(i.tr)}</p>`:''}<p class="good" lang="de">${esc(i.o[0].t)}</p><p class="sm">${esc(i.why)}</p></li>`).join('')}</ul></section><button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t('Тренувати цю тему')}</button></article>`}};

/* ---------- mistakes ---------- */
VIEW.mistakes=()=>{const m=SH().includes(P.rm)||P.rm==='w'?P.rm:'all',f=m==='all'?null:m,d=due(f),n=Math.min(15,d.length),g={};for(const i of d){const x=i.k+'|'+i.t;g[x]=(g[x]||0)+1}
 const later=Object.keys(P.q).filter(id=>P.q[id].x&&ALL[id]&&P.q[id].d>eod()&&(!f||B[ALL[id].k].c===f)&&seenTask(ALL[id])).length;
 return {tab:'mistakes',title:t('Помилки'),h:`<section class="act" ${f?`data-c="${f}"`:''}><h1>${n?f?t('{0}, лише {1}',pl(n,'task'),COURSES[f].name):t('{0} з усіх розділів упереміш',pl(n,'task')):t('На сьогодні все виправлено')}</h1><p class="mute">${t('Помилка повертається через 1, 3 і 7 днів, а потім зникає з черги.')}${later?' '+t('Пізніше повернуться: {0}.',later):''}</p>${n?`<button class="btn ${f?'':'dark'} wide" data-act="review" data-f="${m}">${t('Почати, приблизно {0}',mins(n))}</button>`:''}</section>
 <div class="modes" role="group" aria-label="${t('Помилки')}">${[['all',t('Усе разом')],...SH().map(c=>[c,t('Лише '+COURSES[c].badge)]),['w',t('Лише слова')]].map(([k,l])=>`<button data-rm="${k}" ${COURSES[k]?`data-c="${k}"`:''} aria-pressed="${m===k}"><b>${due(COURSES[k]?k:null).length}</b><small>${l}</small></button>`).join('')}</div>
 ${d.length?`<h2>${t('Де саме помилки')}</h2><div class="rows">${Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([x,z])=>{const [k,y]=x.split('|');return row({c:B[k].c,n:esc(nameOf(k,y)),s:note(trOf(k,y))+pl(z,'mistake'),act:`data-act="reviewTopic" data-k="${k}" data-t="${y}"`})}).join('')}</div>`:''}`}};

/* ---------- step completed ---------- */
VIEW.step=a=>{const [c,i]=a.split('/'),s=ADVICE[c]?.[+i];if(!s)return VIEW.a1('practice');const id=c+'-'+i,ok=stepDone(c,+i),won=ok[0]===ok[1]||P.steps[id],did=P.did[id],yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
 const title=c==='lid'?t(won?'Тему «{0}» пройдено!':'Після теми «{0}»',t(STEPS.lid[i].n)):won?t('Крок {0} пройдено!',+i+1):t('Після кроку {0}',+i+1);
 return {tab:c,c,back:c+'/practice',title:t('До маршруту'),h:`<div class="r head">${badge(c)}<h1>${title}</h1></div>${won?'':`<p class="mute">${t('Пройдено тем: {0} з {1}. Зазирнути можна вже зараз.',...ok)}</p>`}
 <section class="hero try"><b class="r sm">${ic('cup')}${t('Спробуй сьогодні')}</b><h2>${t(s[2])}</h2><p class="say" lang="de">${esc(s[3])}</p><button class="btn ghost" data-act="did" data-id="${id}" aria-pressed="${!!did}">${did?ic('ok')+t('Вдалося! Так тримати'):t('Зроблено')}</button></section>
 <section class="card"><h3>${t('Ти вже це можеш!')}</h3>${[s[4],s[5]].map(x=>`<p class="r can">${ic('ok')}<span>${t(x)}</span></p>`).join('')}</section>
 ${WATCH[id]?`<div><h3>${t('Подивись німецькою')}</h3><p class="mute sm">${t('Твого рівня вже досить для цього.')}</p></div><div class="rows">${WATCH[id].map(x=>row({icon:'screen',n:esc(x[0]),s:t(x[1]),href:yt(x[2])})).join('')}</div>`:''}
 ${MUSIC[id]?`<div><h3>${t('Послухай німецькою')}</h3><p class="mute sm">${t('Можна й підспівувати.')}</p></div><div class="rows">${MUSIC[id].map(x=>row({icon:'note',n:esc(x[0]),s:t(x[1]),href:yt(x[0].replace(':',''))})).join('')}</div>`:''}
 <button class="btn dark wide" data-go="${c}" data-a="practice">${t('До маршруту')}</button>`}};

/* ---------- achievements, settings ---------- */
VIEW.achievements=()=>({tab:'home',back:'home',title:t('Досягнення'),h:`<section class="card">${pill()}<p class="mute sm">${t('Один день відпочинку на тиждень не збиває стрік.')}</p><b>${t('{0} з {1} отримано',achN(),achAll())}</b>${bar(achN(),achAll())}</section>
 ${ACH.map(([g,l])=>`<h2>${t(g)}</h2><div class="tiles">${l.map(([id,n,d,i,f,secret])=>{const got=P.ach[id],[a,b]=f();return `<div class="tile${got?' got':secret?' sec':''}"><span class="medal${got?' got':secret?' sec':''}">${ic(secret&&!got?'ask':i)}</span><b>${secret&&!got?'???':t(n)}</b><small>${t(d)}</small>${got?ic('ok','chk'):id==='clear'?`<small><b>${due().length} → 0</b></small>`:b>1?`<small><b>${Math.min(a,b)} / ${b}</b></small>`:''}</div>`}).join('')}</div>`).join('')}`});
VIEW.tools=()=>({tab:'home',back:'home',title:t('Корисності'),h:`<section class="hero"><h1>${t('Корисності')}</h1><p class="sm">${t('Застосунки й сайти, які справді допомагають з німецькою.')}</p></section>
 <div class="card tip"><b>${t('Спершу напиши, потім перевір')}</b><p>${t('Напиши текст без підказок, тоді дивись виправлення й шукай правило. На іспиті помічників не буде. Імена, адреси й номери документів у такі сервіси не вставляй.')}</p></div>
 ${TOOLS.map(g=>`<h2>${T(g.n)}</h2><div class="rows">${g.i.map(([n,s,p,u])=>row({icon:'link',n:esc(n),s:esc(T(s))+`<span class="note price">${esc(T(p))}</span>`,href:Array.isArray(u)?T(u):u})).join('')}</div>`).join('')}
 <p class="mute sm">${t('Сервіси перевірено у грудні 2026. Ціни й умови можуть змінитися. Це не реклама.')}</p>`});
const switcher=(act,on,label)=>`<button class="sw" role="switch" aria-checked="${!!on}" data-act="${act}" aria-label="${esc(label)}"><i></i></button>`;
VIEW.settings=()=>({tab:'home',back:'home',title:t('Налаштування'),h:`<h2>${t('Мова інтерфейсу й підказок')}</h2>${seg('data-lang',LANGS.map(l=>[l[0],l[1]]),P.lang,t('Мова інтерфейсу й підказок'))}<p class="mute sm">${t('Німецькі завдання й приклади лишаються німецькою.')}</p>
 <h2>${t('Вигляд')}</h2>${seg('data-mode',[['auto',t('Як у системі')],['light',t('Світла')],['dark',t('Темна')]],P.mode,t('Вигляд'))}<div class="d"><div class="part"><p class="stepn">${t('Розмір інтерфейсу')}</p>${seg('data-z',[[.9,t('Менший')],[1,t('Авто')],[1.15,t('Більший')],[1.3,t('Найбільший')]],P.z||1,t('Розмір інтерфейсу'))}<p class="mute sm">${t('Авто підлаштовується під розмір вікна.')}</p></div></div>
 <h2>${t('Навчання')}</h2>
 ${P.lang==='de'?'':`<div class="card r"><span class="sp"><b>${t('Одразу показувати переклад')}</b><small>${t('Інакше він захований під «Підказка».')}</small></span>${switcher('hintAlways',P.hint,t('Одразу показувати переклад'))}</div>`}
 <div class="card r"><span class="sp"><b>${t('Звуки')}</b><small>${t('Після відповіді, наприкінці вправи і для досягнень.')}</small></span>${switcher('sound',P.sound,t('Звуки'))}</div>
 <h2>${t('Застосунок')}</h2>${row({icon:'route',n:t('Показати гайд'),s:t('Шість кроків: що тут і де'),act:'data-act="guide"'})}${row({icon:'phone',n:t('Встановити як додаток'),s:t(standalone()?'Уже встановлено':'Відкривається без браузера і працює без мережі'),act:'data-act="install"'})}
 <div class="card r start">${ic('bell')}<span><b>${t('Нагадування на телефон')}</b><small>${t('Ще не працюють: для них потрібен невеликий сервер. Це наступний крок.')}</small></span></div>
 <h2>${t('Незрозуміле слово?')}</h2>${deepl()}
 <h2>${t('Прогрес')}</h2><p class="mute sm">${t('Прогрес зберігається лише в цьому браузері. Щоб перенести його на інший пристрій, збережи копію.')}</p><div class="rows">${row({icon:'save',n:t('Зберегти копію прогресу'),act:'data-act="backup"'})}${row({icon:'repeat',n:t('Відновити з копії'),act:'data-act="restore"'})}${Object.keys(oldProgress()).length?row({icon:'next',n:t('Перенести зі старих тренажерів'),s:pl(Object.keys(oldProgress()).length,'task'),act:'data-act="importOld"'}):''}${row({icon:'close',n:t('Почати з нуля'),act:'data-act="wipe"'})}</div><input type="file" id="file" accept=".json,application/json" hidden>`});
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

/* ---------- search: topics, theory, words, official questions ---------- */
let fq='';
VIEW.find=()=>({tab:'home',back:'home',title:t('Пошук'),h:`<label class="find">${ic('find')}<input id="fq" type="search" autocomplete="off" placeholder="${t('Слово, тема або правило')}" aria-label="${t('Пошук')}" value="${esc(fq)}"></label><div id="fres" class="part"></div>`,after(){findAll();$('fq').focus()}});
function findAll(){const el=$('fres');if(!el)return;const q=fq.trim().toLowerCase(),hit=(...a)=>a.some(x=>plain(x).toLowerCase().includes(q)),a=SH();if(!q){el.innerHTML=`<p class="mute">${t('Німецькою або своєю мовою.')}</p>`;return}
 const tp=a.flatMap(c=>B[c+'a'].order.map(x=>[c,x])).filter(([c,x])=>hit(nameOf(c+'a',x),trOf(c+'a',x))).slice(0,8),ch=a.flatMap(c=>CHAPTERS[c].flat().map(id=>[c,chapter(c,id)])).filter(([,x])=>hit(DE(x.n),T(x.n),T(x.sub))).slice(0,8),w=dictFind(fq,'',''),of1=a.includes('lid')?B.lidb.items.filter(i=>hit(i.de,i.tr)):[];
 const part=(n,h)=>h?`<h2>${n}</h2>${h}`:'',rows=l=>l.length?`<div class="rows">${l.join('')}</div>`:'';
 el.innerHTML=part(t('Теми'),rows(tp.map(([c,x])=>row({c,n:esc(nameOf(c+'a',x)),s:esc(trOf(c+'a',x)),act:`data-act="station" data-k="${c}a" data-t="${x}"`}))))+part(t('Слова'),w.length?wList(w.slice(0,12)):'')+part(t('Теорія'),rows(ch.map(([c,x])=>row({c,n:esc(DE(x.n)),s:esc(chapNote(x)),act:`data-go="theory" data-a="${c}/${x.id}"`}))))+part(t('Офіційні питання'),of1.length?`<section class="card"><ul class="qa">${of1.slice(0,5).map(catRow).join('')}</ul></section>`:'')||`<p class="mute">${t('Нічого не знайдено. Спробуй коротше слово або іншу форму.')}</p>`}
document.addEventListener('input',e=>{if(e.target.id==='fq'){fq=e.target.value;findAll()}});
