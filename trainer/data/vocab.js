// Builds the "Words & forms" section from raw word lists (vocab-b1.js, vocab-b2.js).
// Verb line:  "inf(·sep)|er Präsens|er Präteritum|Partizip II|h/s|UA|Beispiel DE|Beispiel UA"
// q[9] is the word itself. "other" lines: "word|UA|Beispiel DE|Beispiel UA".
// Noun line:  "der Wort|die Plural|UA|Beispiel DE|Beispiel UA"
// buildVocab(raw, lang, T): lang = 'ua' | 'en' | 'de'; T translates a Ukrainian data string into lang.
// Output has the same shape as the grammar sections: {title, sub, topics, q:[[topic, de, hint, opts, why, rule, bsp, wr, formula]]}
// q[1] never depends on the language, so statistics are shared between languages.
// Random choices use a seeded generator, so every language gets the same tasks and the same options.
(function(){
const INSEP=['be','ver','ent','er','ge','zer','emp','miss','über','unter','hinter','wider'];
const VOW=/(äu|eu|au|ei|ie|ai|[aeiouäöü])/;
let seed=1;
const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const pick=(a,n)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
const uniq=a=>[...new Set(a)];

// ---------- texts per language ----------
const TX={
ua:{
 auxS:i=>`**${i}** утворює Perfekt із **sein**: `,auxH:i=>`**${i}** утворює Perfekt із **haben**: `,
 auxExc:'це один із винятків (sein, bleiben, werden, geschehen, gelingen…).',auxMove:'це рух, зміна місця.',
 auxState:'це зміна стану (почалося, закінчилося, стало більше/менше, стало інакше).',
 auxRefl:'усі зворотні дієслова — з haben.',auxNone:'немає руху з місця на місце і зміни стану (або є прямий додаток в Akkusativ).',
 weak:'слабке (правильне) дієслово: Präteritum на -te, Partizip II на -t, корінь не змінюється',
 mixed:p=>`змішане дієслово: закінчення слабкі (-te / -t), але корінь змінюється (${p})`,
 strong:p=>`сильне дієслово, чергування голосних **${p}**`,
 p2Ieren:'Дієслова на -ieren утворюють Partizip II **без ge-**.',
 p2Insep:p=>`З невідокремлюваним префіксом **${p}-** Partizip II утворюється **без ge-**.`,
 p2Sep:p=>`Відокремлюваний префікс **${p}-**: ge стоїть усередині (${p}**ge**…).`,
 rule:(i,t,p)=>`«${i}» — ${t}. ${p}`,
 wrWeak:(i,t)=>`так виглядала б форма слабкого (правильного) дієслова — але «${i}» не таке: ${t}.`,
 wrStrong:(i,t)=>`закінчення -en у Partizip II мають лише сильні дієслова, а «${i}» — ${t}.`,
 wrVowel:(i,p)=>`неправильний кореневий голосний — у «${i}» чергування ${p}.`,
 wrGe:(i,r)=>`ge- тут не ставиться: у «${i}» ${r}`,
 wrTense:f=>`це інша часова форма — ${f}.`,
 isP2:'Partizip II, а не Präteritum',isPr:'форма Präsens (теперішній час)',isPt:'форма Präteritum',
 hP2:u=>`${u} — обери Partizip II`,
 whyP2:(i,p2,pt)=>`Partizip II від «${i}» — **${p2}**. Основні форми: ${i} – ${pt} – ${p2}.`,
 hPt:u=>`${u} — обери форму Präteritum`,
 whyPt:(i,pt,wir)=>`Präteritum від «${i}»: ich/er **${pt}** (у 1-й і 3-й особі однини без закінчення), wir ${wir}.`,
 hPr:u=>`${u} — форма для er/sie/es`,
 prWeak:(i,pr)=>`без зміни голосного так було б у правильного дієслова; у «${i}» в du/er-формі голосний змінюється: er ${pr}.`,
 prTense:t=>`це ${t}.`,prVowel:pr=>`неправильний голосний: er ${pr}.`,
 whyPr:(i,pr)=>`У Präsens «${i}» має неправильну форму в **du і er/sie/es**: er **${pr}**. В ich/wir/ihr/sie голосний не змінюється (крім повністю неправильних sein, haben, werden, wissen).`,
 rulePr:'Зміна голосного в Präsens буває лише в сильних дієслів: **e → i/ie** (geben → gibt, sehen → sieht), **a → ä** (fahren → fährt), **au → äu** (laufen → läuft).',
 hAux:u=>`${u} — haben чи sein?`,
 ruleAux:'**sein**: рух з місця на місце (fahren, kommen, steigen), зміна стану (einschlafen, sterben, entstehen) і винятки sein, bleiben, werden, geschehen, gelingen. **haben**: усі інші, зокрема всі зворотні дієслова й дієслова з Akkusativ-додатком.',
 wrAuxS:i=>`з haben було б, якби «${i}» не означало руху чи зміни стану.`,
 wrAuxH:i=>`sein беремо лише для руху / зміни стану / винятків; «${i}» до них не належить.`,
 mean:(w,u,ex,exu)=>`**${w}** — ${u}. ${ex?'Приклад: «'+ex+'»'+(exu?' — '+exu:''):''}`,
 wrMean:w=>`це значення слова «${w}».`,
 artAlways:'завжди',artUsually:'зазвичай',
 artSuf:(s,a,al)=>`закінчення **-${s}** → ${al} **${a}**.`,
 artExc:(s,a,n)=>`виняток: зазвичай -${s} → ${a}, але тут **${n}** — запамʼятай окремо.`,
 artGe:'слова з **Ge-** часто **das** (das Gehalt, das Gespräch, das Gesetz).',
 artEdie:'більшість іменників на **-e** — **die** (але der Kollege, der Kunde — люди чоловічого роду).',
 artEder:'на -e зазвичай die, але люди чоловічого роду — **der** (der Kollege, der Kunde, der Experte).',
 artEr:'люди, професії й інструменти на **-er** — часто **der** (der Lehrer, der Drucker).',
 artIn:'жіноча форма професії на **-in** — завжди **die** (die Ärztin, die Kollegin).',
 artComp:'у складному слові рід визначає **останнє** слово.',
 artNone:'чіткого правила за закінченням немає — артикль треба запамʼятати разом зі словом (вчи завжди «артикль + слово + множина»).',
 plSame:'**без змін** (типово для der/das на -er, -el, -en, -chen, -lein)',plUml:'**лише умлаут** (der Vater → die Väter)',
 plS:'**-s** (іншомовні слова й слова на голосний: das Büro → die Büros)',
 plN:'**-(e)n** (майже всі жіночого роду, всі на -ung, -heit, -keit, -ion; також «слабкі» der Kollege → Kollegen)',
 plE:'**-e** (багато чоловічого й середнього роду: der Termin → die Termine)',
 plUE:'**умлаут + -e** (часто односкладові чоловічого роду: der Vertrag → die Verträge)',
 plSe:'**-se** (слова на -nis → -nisse: das Ergebnis → die Ergebnisse)',
 plEr:'**-er** (середній рід: das Kind → die Kinder)',plUEr:'**умлаут + -er** (das Gehalt → die Gehälter)',
 plOther:'**особлива форма** — треба запамʼятати',
 hArt:u=>`${u} — який артикль?`,whyArt:(a,w,h)=>`**${a} ${w}**. Підказка: ${h}`,
 ruleArt:'Рід іменника треба знати, щоб правильно відмінювати артикль і прикметник (den/dem, einen/einem). Типові правила: **die** — -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik; **das** — -chen, -lein, -ment, -um, багато Ge-; **der** — -ling, -ismus, -ist, -or, дні, місяці, пори року. У складних словах рід — від останнього слова.',
 wrArt:(a,w)=>`«${a} ${w}» — неправильний рід.`,
 hPl:u=>`${u} — множина`,whyPl:(p,t)=>`Множина: **die ${p}** — тип ${t}.`,
 rulePl:'Множину вчать разом зі словом. Підказки: жіночий рід → майже завжди **-(e)n**; der/das на -er, -el, -en → **без закінчення** (іноді умлаут); багато односкладових der → **-e / ¨e**; das-слова часто **-er / ¨er**; іншомовні й на голосний → **-s**. У Dativ множини додається **-n**: mit den Kollegen, in den Büros (на -s — без -n).',
 wrPl:(x,k)=>`«die ${x}» — такої форми множини немає (${k==='same'?'без зміни — ні':k==='s'?'-s тут не ставиться':'неправильне закінчення'}).`,
 tblV:['Infinitiv','er (Präsens)','Präteritum','Perfekt','UA'],tblN:['Артикль + слово','Множина','UA']
},
en:{
 auxS:i=>`**${i}** forms its Perfekt with **sein**: `,auxH:i=>`**${i}** forms its Perfekt with **haben**: `,
 auxExc:'it is one of the exceptions (sein, bleiben, werden, geschehen, gelingen…).',auxMove:'it is movement, a change of place.',
 auxState:'it is a change of state (started, ended, became more/less, became different).',
 auxRefl:'all reflexive verbs take haben.',auxNone:'there is no movement from place to place and no change of state (or there is a direct object in the Akkusativ).',
 weak:'a weak (regular) verb: Präteritum in -te, Partizip II in -t, the stem does not change',
 mixed:p=>`a mixed verb: weak endings (-te / -t), but the stem changes (${p})`,
 strong:p=>`a strong verb, vowel change **${p}**`,
 p2Ieren:'Verbs in -ieren form the Partizip II **without ge-**.',
 p2Insep:p=>`With the inseparable prefix **${p}-** the Partizip II is formed **without ge-**.`,
 p2Sep:p=>`Separable prefix **${p}-**: ge goes in the middle (${p}**ge**…).`,
 rule:(i,t,p)=>`«${i}» — ${t}. ${p}`,
 wrWeak:(i,t)=>`this is what a weak (regular) verb would look like — but «${i}» is not one: ${t}.`,
 wrStrong:(i,t)=>`only strong verbs have -en in the Partizip II, and «${i}» is ${t}.`,
 wrVowel:(i,p)=>`wrong stem vowel — «${i}» changes ${p}.`,
 wrGe:(i,r)=>`no ge- here: for «${i}»: ${r}`,
 wrTense:f=>`this is a different tense form — ${f}.`,
 isP2:'Partizip II, not Präteritum',isPr:'the Präsens form (present tense)',isPt:'the Präteritum form',
 hP2:u=>`${u} — choose the Partizip II`,
 whyP2:(i,p2,pt)=>`The Partizip II of «${i}» is **${p2}**. Principal parts: ${i} – ${pt} – ${p2}.`,
 hPt:u=>`${u} — choose the Präteritum form`,
 whyPt:(i,pt,wir)=>`Präteritum of «${i}»: ich/er **${pt}** (no ending in the 1st and 3rd person singular), wir ${wir}.`,
 hPr:u=>`${u} — form for er/sie/es`,
 prWeak:(i,pr)=>`that is how a regular verb would look without a vowel change; «${i}» changes its vowel in the du/er form: er ${pr}.`,
 prTense:t=>`this is ${t}.`,prVowel:pr=>`wrong vowel: er ${pr}.`,
 whyPr:(i,pr)=>`In the Präsens «${i}» is irregular in **du and er/sie/es**: er **${pr}**. In ich/wir/ihr/sie the vowel does not change (except for the fully irregular sein, haben, werden, wissen).`,
 rulePr:'Only strong verbs change their vowel in the Präsens: **e → i/ie** (geben → gibt, sehen → sieht), **a → ä** (fahren → fährt), **au → äu** (laufen → läuft).',
 hAux:u=>`${u} — haben or sein?`,
 ruleAux:'**sein**: movement from place to place (fahren, kommen, steigen), change of state (einschlafen, sterben, entstehen) and the exceptions sein, bleiben, werden, geschehen, gelingen. **haben**: all others, including all reflexive verbs and verbs with an Akkusativ object.',
 wrAuxS:i=>`it would take haben if «${i}» did not express movement or a change of state.`,
 wrAuxH:i=>`sein is used only for movement / change of state / exceptions; «${i}» is none of these.`,
 mean:(w,u,ex,exu)=>`**${w}** — ${u}. ${ex?'Example: «'+ex+'»'+(exu?' — '+exu:''):''}`,
 wrMean:w=>`this is the meaning of «${w}».`,
 artAlways:'always',artUsually:'usually',
 artSuf:(s,a,al)=>`the ending **-${s}** → ${al} **${a}**.`,
 artExc:(s,a,n)=>`exception: -${s} is usually ${a}, but here it is **${n}** — learn it separately.`,
 artGe:'words with **Ge-** are often **das** (das Gehalt, das Gespräch, das Gesetz).',
 artEdie:'most nouns in **-e** are **die** (but der Kollege, der Kunde — male persons).',
 artEder:'-e is usually die, but male persons are **der** (der Kollege, der Kunde, der Experte).',
 artEr:'people, jobs and tools in **-er** are often **der** (der Lehrer, der Drucker).',
 artIn:'the female job title in **-in** is always **die** (die Ärztin, die Kollegin).',
 artComp:'in a compound the **last** word decides the gender.',
 artNone:'there is no clear rule from the ending — learn the article together with the word (always «article + word + plural»).',
 plSame:'**no change** (typical for der/das in -er, -el, -en, -chen, -lein)',plUml:'**umlaut only** (der Vater → die Väter)',
 plS:'**-s** (foreign words and words ending in a vowel: das Büro → die Büros)',
 plN:'**-(e)n** (almost all feminine nouns, all in -ung, -heit, -keit, -ion; also «weak» der Kollege → Kollegen)',
 plE:'**-e** (many masculine and neuter nouns: der Termin → die Termine)',
 plUE:'**umlaut + -e** (often one-syllable masculine nouns: der Vertrag → die Verträge)',
 plSe:'**-se** (words in -nis → -nisse: das Ergebnis → die Ergebnisse)',
 plEr:'**-er** (neuter: das Kind → die Kinder)',plUEr:'**umlaut + -er** (das Gehalt → die Gehälter)',
 plOther:'**a special form** — learn it by heart',
 hArt:u=>`${u} — which article?`,whyArt:(a,w,h)=>`**${a} ${w}**. Hint: ${h}`,
 ruleArt:'You need the gender to decline the article and adjective correctly (den/dem, einen/einem). Typical rules: **die** — -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik; **das** — -chen, -lein, -ment, -um, many Ge-; **der** — -ling, -ismus, -ist, -or, days, months, seasons. In compounds the gender comes from the last word.',
 wrArt:(a,w)=>`«${a} ${w}» — wrong gender.`,
 hPl:u=>`${u} — plural`,whyPl:(p,t)=>`Plural: **die ${p}** — type ${t}.`,
 rulePl:'Learn the plural together with the word. Hints: feminine → almost always **-(e)n**; der/das in -er, -el, -en → **no ending** (sometimes umlaut); many one-syllable der nouns → **-e / ¨e**; das nouns often **-er / ¨er**; foreign words and words ending in a vowel → **-s**. In the Dativ plural add **-n**: mit den Kollegen, in den Büros (no -n after -s).',
 wrPl:(x,k)=>`«die ${x}» — this plural form does not exist (${k==='same'?'not unchanged':k==='s'?'no -s here':'wrong ending'}).`,
 tblV:['Infinitiv','er (Präsens)','Präteritum','Perfekt','EN'],tblN:['Article + word','Plural','EN']
},
de:{
 auxS:i=>`**${i}** bildet das Perfekt mit **sein**: `,auxH:i=>`**${i}** bildet das Perfekt mit **haben**: `,
 auxExc:'es ist eine der Ausnahmen (sein, bleiben, werden, geschehen, gelingen…).',auxMove:'es ist eine Bewegung, ein Ortswechsel.',
 auxState:'es ist eine Zustandsveränderung (hat begonnen, hat aufgehört, wurde mehr/weniger, wurde anders).',
 auxRefl:'alle reflexiven Verben bilden das Perfekt mit haben.',auxNone:'keine Bewegung von Ort zu Ort und keine Zustandsveränderung (oder es gibt ein Akkusativobjekt).',
 weak:'schwaches (regelmäßiges) Verb: Präteritum auf -te, Partizip II auf -t, der Stamm bleibt gleich',
 mixed:p=>`Mischverb: schwache Endungen (-te / -t), aber der Stamm ändert sich (${p})`,
 strong:p=>`starkes Verb, Vokalwechsel **${p}**`,
 p2Ieren:'Verben auf -ieren bilden das Partizip II **ohne ge-**.',
 p2Insep:p=>`Mit dem untrennbaren Präfix **${p}-** wird das Partizip II **ohne ge-** gebildet.`,
 p2Sep:p=>`Trennbares Präfix **${p}-**: ge steht in der Mitte (${p}**ge**…).`,
 rule:(i,t,p)=>`«${i}» — ${t}. ${p}`,
 wrWeak:(i,t)=>`so sähe die Form eines schwachen (regelmäßigen) Verbs aus — aber «${i}» ist anders: ${t}.`,
 wrStrong:(i,t)=>`-en im Partizip II haben nur starke Verben, aber «${i}» ist ein ${t}.`,
 wrVowel:(i,p)=>`falscher Stammvokal — bei «${i}» ist der Wechsel ${p}.`,
 wrGe:(i,r)=>`hier kein ge-: bei «${i}» gilt: ${r}`,
 wrTense:f=>`das ist eine andere Zeitform — ${f}.`,
 isP2:'Partizip II, nicht Präteritum',isPr:'die Präsensform',isPt:'die Präteritumform',
 hP2:u=>`${u} — wähle das Partizip II`,
 whyP2:(i,p2,pt)=>`Das Partizip II von «${i}» ist **${p2}**. Stammformen: ${i} – ${pt} – ${p2}.`,
 hPt:u=>`${u} — wähle die Präteritumform`,
 whyPt:(i,pt,wir)=>`Präteritum von «${i}»: ich/er **${pt}** (in der 1. und 3. Person Singular ohne Endung), wir ${wir}.`,
 hPr:u=>`${u} — Form für er/sie/es`,
 prWeak:(i,pr)=>`ohne Vokalwechsel wäre das ein regelmäßiges Verb; bei «${i}» ändert sich der Vokal in der du/er-Form: er ${pr}.`,
 prTense:t=>`das ist ${t}.`,prVowel:pr=>`falscher Vokal: er ${pr}.`,
 whyPr:(i,pr)=>`Im Präsens ist «${i}» bei **du und er/sie/es** unregelmäßig: er **${pr}**. Bei ich/wir/ihr/sie ändert sich der Vokal nicht (außer bei den ganz unregelmäßigen sein, haben, werden, wissen).`,
 rulePr:'Einen Vokalwechsel im Präsens gibt es nur bei starken Verben: **e → i/ie** (geben → gibt, sehen → sieht), **a → ä** (fahren → fährt), **au → äu** (laufen → läuft).',
 hAux:u=>`${u} — haben oder sein?`,
 ruleAux:'**sein**: Bewegung von Ort zu Ort (fahren, kommen, steigen), Zustandsveränderung (einschlafen, sterben, entstehen) und die Ausnahmen sein, bleiben, werden, geschehen, gelingen. **haben**: alle anderen, auch alle reflexiven Verben und Verben mit Akkusativobjekt.',
 wrAuxS:i=>`haben wäre richtig, wenn «${i}» keine Bewegung oder Zustandsveränderung ausdrücken würde.`,
 wrAuxH:i=>`sein nur bei Bewegung / Zustandsveränderung / Ausnahmen; «${i}» gehört nicht dazu.`,
 mean:(w,u,ex)=>`**${w}** — ${u}. ${ex?'Beispiel: «'+ex+'»':''}`,
 wrMean:w=>`das ist die Bedeutung von «${w}».`,
 artAlways:'immer',artUsually:'meistens',
 artSuf:(s,a,al)=>`Endung **-${s}** → ${al} **${a}**.`,
 artExc:(s,a,n)=>`Ausnahme: -${s} ist meistens ${a}, aber hier **${n}** — extra merken.`,
 artGe:'Wörter mit **Ge-** sind oft **das** (das Gehalt, das Gespräch, das Gesetz).',
 artEdie:'die meisten Nomen auf **-e** sind **die** (aber der Kollege, der Kunde — männliche Personen).',
 artEder:'-e ist meistens die, aber männliche Personen sind **der** (der Kollege, der Kunde, der Experte).',
 artEr:'Personen, Berufe und Geräte auf **-er** sind oft **der** (der Lehrer, der Drucker).',
 artIn:'die weibliche Berufsbezeichnung auf **-in** ist immer **die** (die Ärztin, die Kollegin).',
 artComp:'bei zusammengesetzten Wörtern bestimmt das **letzte** Wort das Genus.',
 artNone:'keine klare Regel nach der Endung — den Artikel mit dem Wort zusammen lernen (immer «Artikel + Wort + Plural»).',
 plSame:'**ohne Endung** (typisch für der/das auf -er, -el, -en, -chen, -lein)',plUml:'**nur Umlaut** (der Vater → die Väter)',
 plS:'**-s** (Fremdwörter und Wörter auf Vokal: das Büro → die Büros)',
 plN:'**-(e)n** (fast alle Feminina, alle auf -ung, -heit, -keit, -ion; auch «schwache» der Kollege → Kollegen)',
 plE:'**-e** (viele Maskulina und Neutra: der Termin → die Termine)',
 plUE:'**Umlaut + -e** (oft einsilbige Maskulina: der Vertrag → die Verträge)',
 plSe:'**-se** (Wörter auf -nis → -nisse: das Ergebnis → die Ergebnisse)',
 plEr:'**-er** (Neutra: das Kind → die Kinder)',plUEr:'**Umlaut + -er** (das Gehalt → die Gehälter)',
 plOther:'**Sonderform** — auswendig lernen',
 hArt:u=>`${u} — welcher Artikel?`,whyArt:(a,w,h)=>`**${a} ${w}**. Tipp: ${h}`,
 ruleArt:'Das Genus braucht man, um Artikel und Adjektiv richtig zu deklinieren (den/dem, einen/einem). Typische Regeln: **die** — -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik; **das** — -chen, -lein, -ment, -um, viele Ge-; **der** — -ling, -ismus, -ist, -or, Tage, Monate, Jahreszeiten. Bei zusammengesetzten Wörtern bestimmt das letzte Wort das Genus.',
 wrArt:(a,w)=>`«${a} ${w}» — falsches Genus.`,
 hPl:u=>`${u} — Plural`,whyPl:(p,t)=>`Plural: **die ${p}** — Typ ${t}.`,
 rulePl:'Den Plural lernt man mit dem Wort. Tipps: Feminina → fast immer **-(e)n**; der/das auf -er, -el, -en → **ohne Endung** (manchmal Umlaut); viele einsilbige der-Wörter → **-e / ¨e**; das-Wörter oft **-er / ¨er**; Fremdwörter und Wörter auf Vokal → **-s**. Im Dativ Plural kommt **-n** dazu: mit den Kollegen, in den Büros (nach -s kein -n).',
 wrPl:(x,k)=>`«die ${x}» — diese Pluralform gibt es nicht (${k==='same'?'nicht unverändert':k==='s'?'hier kein -s':'falsche Endung'}).`,
 tblV:['Infinitiv','er (Präsens)','Präteritum','Perfekt','Bedeutung'],tblN:['Artikel + Wort','Plural','Bedeutung']
}};

function parseVerb(line,tr,de){
 let [raw,pr,pt,p2,aux,ua,ex,exu]=line.split('|');const refl=raw.startsWith('sich ');if(refl)raw=raw.slice(5);
 const [pre,core]=raw.includes('·')?raw.split('·'):['',raw];
 const inf=(refl?'sich ':'')+pre+core;
 const insep=INSEP.some(p=>core.startsWith(p)&&core.length>p.length+3&&!/^(geben|gehen|gelten|erben)$/.test(core))||(/ieren$/.test(core)&&!/^(frieren|verlieren)$/.test(core));
 const strip=(f,pos)=>pre?(pos==='end'?f.replace(new RegExp(' '+pre+'$'),''):f.replace(new RegExp('^'+pre),'')):f;
 return {kind:'v',refl,pre,core,inf,pr,pt,p2,aux,uaRaw:ua,ua:tr(ua),ex,exu:de?'':tr(exu),insep,
  ptCore:strip(pt,'end'),p2Core:strip(p2,'start'),prCore:strip(pr,'end')};
}
function parseNoun(line,tr,de){
 const [sg,pl,ua,ex,exu]=line.split('|');const [art,...w]=sg.split(' ');
 return {kind:'n',art,w:w.join(' '),pl:pl==='—'?null:pl.replace(/^die /,''),uaRaw:ua,ua:tr(ua),ex,exu:de?'':tr(exu)};
}
// --- verb helpers ---
const stemOf=c=>c.replace(/(eln|ern)$/,m=>m.slice(0,-1)).replace(/e?n$/,'');
const tEnd=s=>/[td]$|[^aeiouäöülrhmn][mn]$/.test(s)?'et':'t';
function weakP2(v){const s=stemOf(v.core);return v.pre+(v.insep?'':'ge')+s+tEnd(s)}
function weakPt(v){const s=stemOf(v.core);return s+(tEnd(s)==='et'?'ete':'te')+(v.pre?' '+v.pre:'')}
function weakPr(v){const s=stemOf(v.core);return s+(/[sßzx]$/.test(s)?'t':tEnd(s))+(v.pre?' '+v.pre:'')}
function strongP2(v){const s=stemOf(v.core);return v.pre+(v.insep?'':'ge')+s+'en'}
function vowelOf(core,skipGe){let c=core;if(skipGe&&c.startsWith('ge'))c=c.slice(2);const m=c.match(VOW);return m?m[1]:''}
function mutate(form,skipPrefix){
 // change the stem vowel of a form to another plausible vowel
 let head='',body=form;
 if(skipPrefix&&body.startsWith('ge'))head='ge',body=body.slice(2);
 const m=body.match(VOW);if(!m)return null;
 const alts=['a','e','i','o','u','ie','ei','ä','ü'].filter(x=>x!==m[1]);
 const r=pick(alts,1)[0];return head+body.slice(0,m.index)+r+body.slice(m.index+m[1].length);
}
const isWeak=v=>v.p2Core.endsWith('t')&&/t$|te$/.test(v.ptCore.split(' ')[0])&&vowelOf(v.ptCore)===vowelOf(v.core);
const isMixed=v=>!isWeak(v)&&/te$/.test(v.ptCore.split(' ')[0]);
const ipre=v=>v.insep&&!/ieren$/.test(v.core)?(INSEP.filter(p=>v.core.startsWith(p)).sort((a,b)=>b.length-a.length)[0]||''):'';
const root=(v,f)=>{const p=ipre(v);return p&&f.startsWith(p)?f.slice(p.length):f};
const pattern=v=>`${vowelOf(root(v,v.core))} – ${vowelOf(root(v,v.ptCore))} – ${vowelOf(root(v,v.p2Core).replace(/^ge/,''))}`;
const forms=v=>`${v.inf} — er ${v.pr} — er ${v.pt} — er ${v.aux==='s'?'ist':'hat'} ${v.p2}`;
const MOVE=/^(fahren|gehen|kommen|fliegen|laufen|springen|schwimmen|reisen|rennen|steigen|reiten|fliehen|fließen|kriechen)$/,EXC=/^(sein|bleiben|werden|geschehen|passieren|gelingen|misslingen)$/;

function makeVerb(X){
const auxRule=v=>v.aux==='s'
 ?X.auxS(v.inf)+(EXC.test(v.core)?X.auxExc:MOVE.test(v.core)&&!/^(zurück|aus)$/.test(v.pre)&&!/рост|знижу|скороч/.test(v.uaRaw)?X.auxMove:X.auxState)
 :X.auxH(v.inf)+(v.refl?X.auxRefl:X.auxNone);
const vtype=v=>isWeak(v)?X.weak:isMixed(v)?X.mixed(pattern(v)):X.strong(pattern(v));
const p2Rule=v=>v.insep?(/ieren$/.test(v.core)?X.p2Ieren:X.p2Insep(ipre(v))):v.pre?X.p2Sep(v.pre):'';
const ex=v=>v.ex?[v.ex+(v.exu?' | '+v.exu:'')]:[];
return function verbQs(v,topic,all){
 const out=[];const rule=X.rule(v.inf,vtype(v),p2Rule(v));
 const wrText=(tag,f)=>tag==='weak'?X.wrWeak(v.inf,vtype(v)):tag==='strong'?X.wrStrong(v.inf,vtype(v)):tag==='vowel'?X.wrVowel(v.inf,pattern(v)):tag==='ge'?X.wrGe(v.inf,p2Rule(v)):X.wrTense(f);
 function mk(kind,de,ua,correct,cands,why){
  const c=uniq(cands.filter(x=>x&&x[0]&&x[0]!==correct)).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i).slice(0,3);
  let g=0;while(c.length<3&&g++<50){const m=mutate(correct,kind==='p2');if(m&&m!==correct&&!c.some(x=>x[0]===m))c.push([m,'vowel']);}
  out.push([topic,de,ua,[correct,...c.map(x=>x[0])],why,rule,ex(v),c.map(x=>wrText(x[1],x[2]||'')),forms(v)]);
 }
 // Partizip II
 const m1=mutate(v.p2Core,true);
 const p2c=[[weakP2(v),isWeak(v)?'':'weak'],[isWeak(v)?strongP2(v):null,'strong'],[v.insep?v.pre+'ge'+v.p2Core.replace(/^ge/,''):null,'ge'],[v.pre+(v.insep?'':'ge')+stemOf(v.ptCore.split(' ')[0]+'n')+'en','vowel'],[m1?v.pre+m1:null,'vowel']].filter(x=>x[0]&&x[1]);
 mk('p2',`**${v.inf}** → Perfekt: er ${v.aux==='s'?'ist':'hat'} ___`,X.hP2(v.ua),v.p2,p2c,X.whyP2(v.inf,v.p2,v.pt));
 // Präteritum
 const m2=mutate(v.ptCore);
 const ptc=[[weakPt(v),isWeak(v)?'':'weak'],[m2?(m2+(v.pre?' '+v.pre:'')):null,'vowel'],[v.p2,'tense',X.isP2],[v.pr,'tense',X.isPr]].filter(x=>x[0]&&x[1]&&x[0]!==v.pt);
 const p0=v.ptCore.split(' ')[0];
 mk('pt',`**${v.inf}** → Präteritum: er ___`,X.hPt(v.ua),v.pt,ptc,X.whyPt(v.inf,v.pt,p0+(/e$/.test(p0)?'n':'en')+(v.pre?' '+v.pre:'')));
 // Präsens 3. Person — only when it is irregular
 if(v.pr!==weakPr(v)){
  const m3=mutate(v.prCore);
  const prc=[[weakPr(v),'weak'],[v.pt,'tense',X.isPt],[m3?m3+(v.pre?' '+v.pre:''):null,'vowel']].filter(x=>x[0]&&x[0]!==v.pr);
  const c=uniq(prc.map(x=>x[0])).slice(0,3);
  const rich=c.map(f=>{const t=prc.find(x=>x[0]===f);return t[1]==='weak'?X.prWeak(v.inf,v.pr):t[1]==='tense'?X.prTense(t[2]):X.prVowel(v.pr)});
  out.push([topic,`**${v.inf}** → Präsens: er ___`,X.hPr(v.ua),[v.pr,...c],X.whyPr(v.inf,v.pr),X.rulePr+' '+rule,ex(v),rich,forms(v)]);
 }
 // haben / sein
 out.push([topic,`Perfekt: Er ___ ${v.p2}.`,X.hAux(v.ua),[v.aux==='s'?'ist':'hat',v.aux==='s'?'hat':'ist'],auxRule(v),X.ruleAux,ex(v),[v.aux==='s'?X.wrAuxS(v.inf):X.wrAuxH(v.inf)],forms(v)]);
 // meaning (distractors chosen by the original word, so all languages get the same ones)
 const others=pick(all.filter(x=>x.kind==='v'&&x.uaRaw!==v.uaRaw),3);
 out.push([topic,`Was bedeutet **${v.inf}**?`,'',[v.ua,...others.map(o=>o.ua)],X.mean(v.inf,v.ua,v.ex,v.exu),'',ex(v),others.map(o=>X.wrMean(o.inf)),forms(v)]);
 return out;
}}
// --- noun helpers ---
const ART=[[['ung','heit','keit','schaft','ion','tät','ie','ik','enz','anz','ei'],'die'],[['chen','lein','ment','um','nis','tum'],'das'],[['ling','ismus','ist','eur'],'der']];
function uml(w){const m=w.match(/(au|a|o|u)(?=[^aouäöü]*$)/);if(!m)return w;const r={a:'ä',o:'ö',u:'ü',au:'äu'}[m[1]];return w.slice(0,m.index)+r+w.slice(m.index+m[1].length)}
function makeNoun(X){
function artHint(n){
 const w=n.w;
 for(const [suf,a] of ART){const s=suf.find(x=>w.endsWith(x));if(s)return a===n.art?X.artSuf(s,a,a==='die'?X.artAlways:X.artUsually):X.artExc(s,a,n.art)}
 if(w.startsWith('Ge')&&n.art==='das')return X.artGe;
 if(w.endsWith('e')&&n.art==='die')return X.artEdie;
 if(w.endsWith('e')&&n.art==='der')return X.artEder;
 if(w.endsWith('er')&&n.art==='der')return X.artEr;
 if(n.art==='die'&&w.endsWith('in'))return X.artIn;
 if(/[a-zäöüß][A-ZÄÖÜ]/.test(w)||w.length>11)return X.artComp;
 return X.artNone;
}
function plType(n){
 const w=n.w,p=n.pl,u=uml(w);
 if(p===w)return X.plSame;
 if(p===u&&u!==w)return X.plUml;
 if(p===w+'s')return X.plS;
 if(p===w+'n'||p===w+'en'||p===w+'nen')return X.plN;
 if(p===w+'e')return X.plE;
 if(p===u+'e')return X.plUE;
 if(p===w+'se')return X.plSe;
 if(p===w+'er')return X.plEr;
 if(p===u+'er')return X.plUEr;
 return X.plOther;
}
return function nounQs(n,topic,all){
 const out=[],f=n.art+" "+n.w+(n.pl?" — die "+n.pl:"");const bsp=n.ex?[n.ex+(n.exu?' | '+n.exu:'')]:[];
 const arts=['der','die','das'].filter(a=>a!==n.art);
 out.push([topic,`___ ${n.w}`,X.hArt(n.ua),[n.art,...arts],X.whyArt(n.art,n.w,artHint(n)),X.ruleArt,bsp,arts.map(a=>X.wrArt(a,n.w)),f]);
 if(n.pl){const w=n.w,u=uml(w);
 const cand=uniq([w,w+'e',w+(w.endsWith('e')?'n':'en'),w+'er',w+'s',u+'e',u+'er',u,w+'nen']).filter(x=>x!==n.pl&&!/ee$|eer$|ern?er$|nnen$/.test(x)&&!(x===w+'nen'&&!w.endsWith('in')));
 const wrong=pick(cand,3);
 out.push([topic,`${n.art} ${n.w} → Plural: die ___`,X.hPl(n.ua),[n.pl,...wrong],X.whyPl(n.pl,plType(n)),X.rulePl,bsp,wrong.map(x=>X.wrPl(x,x===w?'same':x.endsWith('s')?'s':'end')),f]);}
 const others=pick(all.filter(x=>x.kind==='n'&&x.uaRaw!==n.uaRaw),3);
 out.push([topic,`Was bedeutet **${n.art} ${n.w}**?`,'',[n.ua,...others.map(o=>o.ua)],X.mean(n.art+' '+n.w,n.ua,n.ex,n.exu),'',bsp,others.map(o=>X.wrMean(o.art+' '+o.w)),f]);
 return out;
}}
window.buildVocab=function(raw,lang,T){
 lang=TX[lang]?lang:'ua';const X=TX[lang],tr=T||(s=>s),de=lang==='de';
 const verbQs=makeVerb(X),nounQs=makeNoun(X);
 // adjectives, adverbs and other words: only the meaning
 const otherQs=(n,topic,all)=>{const o=pick(all.filter(x=>x.kind==='x'&&x.uaRaw!==n.uaRaw),3);return [[topic,`Was bedeutet **${n.w}**?`,'',[n.ua,...o.map(x=>x.ua)],X.mean(n.w,n.ua,n.ex,n.exu),'',n.ex?[n.ex+(n.exu?' | '+n.exu:'')]:[],o.map(x=>X.wrMean(x.w)),'']]};
 seed=1;
 const topics={},q=[],all=[],items={};
 for(const k in raw.topics){const t=raw.topics[k];items[k]=(t.verbs||[]).map(l=>parseVerb(l,tr,de)).concat((t.nouns||[]).map(l=>parseNoun(l,tr,de)),(t.other||[]).map(l=>{const [w,ua,ex,exu]=l.split('|');return {kind:'x',w,uaRaw:ua,ua:tr(ua),ex,exu:de?'':tr(exu)}}));all.push(...items[k])}
 for(const k in raw.topics){
  const t=raw.topics[k],it=items[k];
  const tbl=t.verbs?[X.tblV,...it.map(v=>[v.inf,v.pr,v.pt,(v.aux==='s'?'ist ':'hat ')+v.p2,v.ua])]
                   :[X.tblN,...it.map(n=>[n.art+' '+n.w,n.pl?'die '+n.pl:'—',n.ua])];
  const th=(t.th||[]).map(b=>typeof b==='string'?tr(b):b.f?{f:tr(b.f)}:b.ul?{ul:b.ul.map(tr)}:b);
  topics[k]={n:tr(t.n),sub:tr(t.sub),th:[...th,{tbl}]};
  it.forEach(x=>q.push(...(x.kind==='v'?verbQs(x,k,all):x.kind==='n'?nounQs(x,k,all):otherQs(x,k,all)).map(z=>{z[9]=x.kind==='v'?x.inf:x.kind==='n'?x.art+' '+x.w:x.w;return z})));
 }
 return {title:tr(raw.title),sub:tr(raw.sub),topics,q};
};
})();
