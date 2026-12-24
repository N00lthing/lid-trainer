// Run after every change, before a commit: node tools/pages.js
// Writes the version number of sw.js into index.html and app.css, deutsch/index.html from index.html, the manifests for the light and
// dark theme, and the fingerprints of all offline files into sw.js.
// The older B1/B2 trainer was installed on phones from deutsch/. An installed app shows a browser bar when it leaves its own
// address, so the app opens at deutsch/ itself, with all files and the saved progress shared with the site root.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const page=()=>{const s=fs.readFileSync(path.join(root,'index.html'),'utf8'),r=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="../">\n<link rel="canonical" href="./">').replace('href="manifest.webmanifest"','href="deutsch/manifest.webmanifest"');
 if(!r.includes('<base')||!r.includes('deutsch/manifest'))throw Error('index.html has changed, update tools/pages.js');return r};
// manifests for a chosen light or dark theme, see theme() in js/main.js; colours: the lower end of --sky in app.css
const manifests=()=>['','deutsch/'].flatMap(d=>{const m=JSON.parse(fs.readFileSync(path.join(root,d+'manifest.webmanifest'),'utf8'));return Object.entries({light:['#c3d6dc','#dfe7e6'],dark:['#132b3a','#0e1e29']}).map(([k,[b,c]])=>[d+`manifest-${k}.webmanifest`,JSON.stringify({...m,background_color:b,theme_color:c})])});
const read=f=>fs.readFileSync(path.join(root,f)),write=(f,s)=>fs.writeFileSync(path.join(root,f),s);
const print=f=>require('crypto').createHash('sha256').update(read(f.replace(/\/$/,'/index.html'))).digest('hex').slice(0,16);
const prints=()=>JSON.parse(read('sw.js').toString().match(/const F=(\[.*?\]);/s)[1]).map(print).join(' ');
const clips=()=>JSON.stringify(Object.fromEntries(fs.readdirSync(path.join(root,'clips')).sort().map(f=>['clips/'+f,print('clips/'+f)])));
module.exports=page;module.exports.prints=prints;module.exports.clips=clips;
if(require.main===module){const v=read('sw.js').toString().match(/trainer-v(\d+)/)[1],h=read('index.html').toString();
 write('index.html',h.replace(/\?v=\d+/g,'?v='+v).replace(/all=\d+/,'all='+(h.match(/<script src=/g)||[]).length));write('app.css','/* v'+v+' */\n'+read('app.css').toString().replace(/^\/\* v\d+ \*\/\n/,''));
 fs.writeFileSync(path.join(root,'deutsch/index.html'),page());for(const [f,s] of manifests())fs.writeFileSync(path.join(root,f),s);
 write('sw.js',read('sw.js').toString().replace(/const H="[^"]*"/,()=>'const H="'+prints()+'"').replace(/const K=\{.*?\};/,()=>'const K='+clips()+';'))}
