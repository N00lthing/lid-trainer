// Writes deutsch/index.html from index.html, and the manifests for the light and dark theme. Usage: node tools/pages.js
// The older B1/B2 trainer was installed on phones from deutsch/. An installed app shows a browser bar when it leaves its own
// address, so the app opens at deutsch/ itself, with all files and the saved progress shared with the site root.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const page=()=>{const s=fs.readFileSync(path.join(root,'index.html'),'utf8'),r=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="../">\n<link rel="canonical" href="./">').replace('href="manifest.webmanifest"','href="deutsch/manifest.webmanifest"');
 if(!r.includes('<base')||!r.includes('deutsch/manifest'))throw Error('index.html has changed, update tools/pages.js');return r};
// manifests for a chosen light or dark theme, see theme() in js/main.js; colours: the lower end of --sky in app.css
const manifests=()=>['','deutsch/'].flatMap(d=>{const m=JSON.parse(fs.readFileSync(path.join(root,d+'manifest.webmanifest'),'utf8'));return Object.entries({light:['#c3d6dc','#dfe7e6'],dark:['#132b3a','#0e1e29']}).map(([k,[b,c]])=>[d+`manifest-${k}.webmanifest`,JSON.stringify({...m,background_color:b,theme_color:c})])});
module.exports=page;
if(require.main===module){fs.writeFileSync(path.join(root,'deutsch/index.html'),page());for(const [f,s] of manifests())fs.writeFileSync(path.join(root,f),s)}
