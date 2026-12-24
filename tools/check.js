// node tools/check.js : every interface text is translated, the lessons have EN and DE, the offline list matches the files.
const fs=require('fs'),path=require('path'),vm=require('vm');process.chdir(path.join(__dirname,'..'));
const html=fs.readFileSync('index.html','utf8'),files=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);let bad=0;const say=m=>{bad++;console.log('✗ '+m)};
const box={window:null,console};box.window=box;vm.createContext(box);for(const f of files.filter(f=>f.startsWith('data/')||/texts|content/.test(f)))vm.runInContext(fs.readFileSync(f,'utf8'),box,f);
const UI=vm.runInContext('UI',box),cy=/[а-яіїєґ]/i,skip=new Set(['Українська',' днів',' поспіль','Лише ']);
for(const f of files.filter(f=>f.startsWith('js/')&&!f.includes('texts'))){const s=fs.readFileSync(f,'utf8').replace(/^\s*\/\/.*$/gm,'').replace(/^const UNITS=.*$/m,'').replace(/([;\]}, ])\/\/ .*$/gm,'$1');
 for(const m of s.matchAll(/'([^'\n]*)'/g))if(cy.test(m[1])&&!/[<$]/.test(m[1])&&!UI[m[1]]&&!skip.has(m[1]))say(f+': no translation for "'+m[1]+'"')}
for(const k in UI)if(UI[k].some(x=>!x||cy.test(x)))say('bad translation: '+k);
{const line=l=>{if(l.length!==3||!cy.test(l[0])||l.slice(1).some(x=>!x||cy.test(x))||new Set(l.map(x=>x.includes('{0}'))).size>1)say('home screen, line: '+l[0])};for(const a of Object.values(vm.runInContext('GREET',box)))for(const g of a)if(g[1])line(g[1]);for(const a of Object.values(vm.runInContext('LINES',box)))a.forEach(line)}
// all scripts share one scope in the browser: the same name twice stops the whole app
try{new vm.Script(files.filter(f=>f.startsWith('js/')).map(f=>fs.readFileSync(f,'utf8')).join('\n;'))}catch(e){say('scripts together: '+e.message)}
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
for(const l of ['en','de'])for(const c of ['b1','b2']){let n=0,ex;for(const q of box.LEVELS[c].q)for(const x of [l==='de'?'':q[2],q[4],q[5],q[8],...(q[7]||[])])if(x&&!Array.isArray(x)&&cy.test(x)&&!box.TR[l][hash(x)]){n++;ex=x}if(n)say(`${l} ${c}: ${n} lesson texts without translation, for example: ${ex}`)}
for(const c in box.TH)for(const x of box.TH[c])JSON.stringify(x,(k,v)=>{if(typeof v==='string'&&cy.test(v)&&k!=='0'&&k!=='1'&&!UI[v])say('theory '+c+'/'+x.id+': '+v);return v});
const prep=v=>{if(!Array.isArray(v)){if(v&&typeof v==='object')for(const k in v)prep(v[k]);else if(typeof v==='string'&&cy.test(v))say('exam preparation, text without translation: '+v);return}
 if(v[0]==='ex'){for(const e of v[1])if(e.length!==3||cy.test(e[0])||!cy.test(e[1])||!e[2]||cy.test(e[2]))say('exam preparation, phrase: '+e[0]);return}
 if(typeof v[0]==='string'&&cy.test(v[0])){if(v.length!==3||v.slice(1).some(x=>!x||cy.test(x)))say('exam preparation: '+v[0]);return}v.forEach(x=>prep(x))};prep(box.PREP);prep(box.TOOLS);
for(const q of box.LEVELS.a1.q){prep(q[2]);prep(q[4]);prep(q[5]);prep(['ex',q[6]]);q[7].forEach(prep);if(q[3].length!==4||new Set(q[3]).size!==4||q[7].length!==3||q[7].some(x=>!x)||q[1].split('___').length>2||!q[9]&&!q[1].includes('___'))say('a1, incomplete task: '+q[1])}
for(const l of ['b1','b2'])for(const q of box.LEVELS[l].q)if(q[9]){prep(q[2]);prep(q[4]);prep(q[5]);prep(['ex',q[6]]);q[7].forEach(x=>prep(x));if(q[3].length!==4||new Set(q[3]).size!==4||q[7].length!==3||q[7].some(x=>!x))say(l+', incomplete task: '+q[1])}
for(const l in box.LEVELS){const seen=new Set();for(const q of box.LEVELS[l].q){if(seen.has(q[1]))say(l+', task twice: '+q[1]);seen.add(q[1])}}
for(const k in box.VOCAB.a1.topics){const x=box.VOCAB.a1.topics[k];for(const s of [x.n,...x.th,...(x.verbs||x.nouns).flatMap(l=>l.split('|'))])if(cy.test(s)&&!['en','de'].every(l=>box.TR[l][hash(s)]))say('a1 words, no translation: '+s)}
for(const k in box.LEVELS)for(const x of Object.keys(box.LEVELS[k].topics)){const l=box.logicOf(x);if(!l)say('no language comparison for topic '+x)}for(const x in box.LOGIC){const l=box.LOGIC[x];prep(l.t);prep(['ex',l.ex]);if(!['same','part','diff'].includes(l.v))say('comparison '+x+': unknown kind')}
if(box.LID.s.some(q=>q.length<8||q.slice(5).some(x=>!x))||box.LID.o.some(o=>!o.qu||!o.qe||!o.e||!o.ee||!o.ed))say('LiD: missing translation');
{const lv={};for(const l in box.WORD_META)for(const x of box.WORD_META[l].split(';')){const [w,p]=x.split('=');if(lv[w])say('level given twice: '+w);lv[w]=l;for(const n of (p||'').split(' '))if(n&&!box.PICS[n])say('no picture '+n+' for '+w)}
 const seen=new Set();for(const l of box.WORDS.trim().split('\n')){const p=l.split('|');if(l[0]==='#'){if(p.length!==5||p.some(x=>!x))say('words, set: '+l);continue}const w=p[0].replace('·',''),n=p.length;
  if(![8,9,12].includes(n)||p.some((x,i)=>!x&&!(n===9&&i===1)))say('words, incomplete line: '+l);if(seen.has(w))say('word twice: '+w);seen.add(w);if(!lv[w])say('word without a level: '+w);
  if(!cy.test(p[n-7])||!cy.test(p[n-3])||[n-6,n-5,n-4,n-2].some(i=>cy.test(p[i])))say('words, languages mixed up: '+l);for(const x of p[n-1].split(' '))if(!box.PICS[x])say('no picture '+x+' for '+w)}}
for(const w in box.MEME_LINES)if(!Object.values(box.WORD_META).some(l=>l.split(';').some(x=>x.split('=')[0]===w))||box.MEME_LINES[w].length!==3)say('memes, not in the dictionary: '+w);
for(const k in box.MEMES)for(const [w,...m] of box.MEMES[k].w){const x=box.MEME_WORDS[w];if(m.length!==3||m.some(y=>!y)||cy.test(m[0])||!cy.test(m[1])||cy.test(m[2]))say('memes, phrase: '+w);if(x&&(x.tr.length!==3||!cy.test(x.tr[0])||x.tr.slice(1).some(y=>!y||cy.test(y))||!x.ex||x.et.length!==2||!box.PICS[x.pic]))say('memes, incomplete word: '+w)}
const vs=new Set([...html.matchAll(/\?v=(\d+)/g)].map(m=>m[1])),cn=fs.readFileSync('sw.js','utf8').match(/trainer-v(\d+)/)[1];if(vs.size!==1||!vs.has(cn))say('index.html must load its files with ?v='+cn+', the number in sw.js');
if(require('./pages.js')()!==fs.readFileSync('deutsch/index.html','utf8'))say('deutsch/index.html is older than index.html: node tools/pages.js');
if(fs.readFileSync('sw.js','utf8').match(/const H="([^"]*)"/)[1]!==require('./pages.js').prints()||fs.readFileSync('sw.js','utf8').match(/const K=(\{.*?\});/)[1]!==require('./pages.js').clips()||!fs.readFileSync('app.css','utf8').startsWith('/* v'+cn+' */'))say('files changed after the last node tools/pages.js: phones would refuse the update');
const list=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const F=(\[.*?\]);/s)[1]),all=[];const walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.posix.join(d,e.name);if(e.isDirectory()){if(!['tools','.git','.github','trainer'].includes(e.name))walk(p)}else all.push(p)}};walk('.');
for(const m of fs.readFileSync('data/clips.js','utf8').matchAll(/^"[^"]+":\["([^"]+)"/gm))if(!all.includes('clips/'+m[1]+'.webp'))say('missing clip: '+m[1]);
// clips have their own list, K
for(const f of all)if(!list.includes(f)&&!f.startsWith('clips/')&&!['.git','.nojekyll','index.html','deutsch/index.html','deutsch/sw.js','sw.js','README.md','fonts/OFL.txt'].includes(f))say('not in the offline list: '+f);for(const f of list)if(!['./','deutsch/'].includes(f)&&!all.includes(f))say('offline list names a missing file: '+f);
console.log(bad?bad+' problems':'All good: '+Object.keys(UI).length+' interface texts, '+files.length+' scripts');process.exitCode=bad?1:0;
