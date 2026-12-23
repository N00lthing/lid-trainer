// Loader for the extra practice tasks in more-a1.js, more-b1.js and more-b2.js.
// topic → {r: rule, ex: [[DE, UA, EN]], q: [[DE, UA, EN, 'correct|wrong|wrong|wrong', why, reasons for the wrong ones, formula]]}; texts are [UA, EN, DE].
// A reason can be a key of WHY in data-a1.js. Topics of A1–A2 take the rule and examples of their first tasks.
window.addTasks=(level,M)=>{const L=window.LEVELS[level];for(const k in M){const t=M[k],first=L.q.find(q=>q[0]===k),r=t.r||first[5],ex=t.ex||first[6];
 for(const [de,ua,en,o,why,w,f] of t.q)L.q.push([k,de,[ua,en,de],o.split('|'),why,r,ex,w.map(x=>typeof x==='string'?window.WHY[x]:x),f,1])}};
