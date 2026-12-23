// What the app says around the tasks: route order, short topic names, advice after steps, fun facts.
// Every Ukrainian string here needs an English and a German version in texts.js (tools/check.js verifies it).
const COURSES={a1:{badge:'A',name:'A1–A2 · Alltag',side:'Рівень A1–A2',tab:'A1–A2',about:'Перші кроки німецькою, пʼять етапів.',exam:'Контрольна A1–A2'},
 b1:{badge:'B1',name:'B1 · DTZ',side:'Рівень B1, DTZ',tab:'DTZ',about:'Від простого до складного, чотири кроки.',exam:'Контрольна B1'},
 lid:{badge:'LiD',name:'Leben in Deutschland',side:'Leben in Deutschland',tab:'Тест',about:'Тест про устрій, історію й життя в Німеччині.',words:'Каталог BAMF',exam:'Пробний іспит'},
 b2:{badge:'B2',name:'B2 · Beruf',side:'Рівень B2, Beruf',tab:'Beruf',about:'Німецька для роботи, чотири кроки.',exam:'Контрольна B2'},
 w:{badge:'Wort',name:'Слова',side:'Слова',tab:'Слова'}};
const KS=['a1','b1','lid','b2'];

// Route of each course: grammar (or key facts) from simple to complex. "map" is the short label on the route map.
const STEPS={
 a1:[{n:'Крок 1. Перші слова',map:'Крок 1',t:['sein','verb1','frage','zahl']},{n:'Крок 2. Люди й речі',map:'Крок 2',t:['artikel','plural','akk','kein','poss']},{n:'Крок 3. Мій день',map:'Крок 3',t:['trenn','modal1','imp','wann']},{n:'Крок 4. Учора і тут',map:'Крок 4',t:['perf1','war','dat','wo','pron']},{n:'Крок 5. Цілі думки',map:'Крок 5',t:['komp','weil','adj1','refl1']},{n:'Перед іспитом',map:'Іспит',t:['kurz']}],
 b1:[{n:'Крок 1. Основа',map:'Крок 1',t:['praes','kasus','modal','perf','prat']},{n:'Крок 2. Будуємо речення',map:'Крок 2',t:['praep','neben','konn','refl']},{n:'Крок 3. Точність',map:'Крок 3',t:['inf','zeit','vprep','adj']},{n:'Крок 4. Складні конструкції',map:'Крок 4',t:['rel','k2','pass']},{n:'Перед іспитом',map:'Іспит',t:['brief']}],
 lid:[{n:'Держава',map:'Держава',t:['gg','wahl','org','fed']},{n:'Історія',map:'Історія',t:['ns','ddr','jued']},{n:'Життя',map:'Життя',t:['eu','all','bw']}],
 b2:[{n:'Крок 1. Складніші речення',map:'Крок 1',t:['plusq','neben2','gen','rel2']},{n:'Крок 2. Пасив і форми',map:'Крок 2',t:['zweit','pass2','k2v','vprep2']},{n:'Крок 3. Діловий стиль',map:'Крок 3',t:['nvv','passers','nom','part']},{n:'Крок 4. Тонкощі',map:'Крок 4',t:['k1','modsub']},{n:'Перед іспитом',map:'Іспит',t:['beruf']}]};
const NAMES={sein:'sein und haben',verb1:'Verben im Präsens',frage:'Fragen stellen',zahl:'Zahlen und Uhrzeit',artikel:'der, die, das',plural:'Plural',akk:'Akkusativ: den, einen',kein:'nicht und kein',poss:'mein, dein, sein',trenn:'Trennbare Verben',modal1:'können, müssen, möchten',imp:'Imperativ',wann:'am, um, im',perf1:'Perfekt: der Anfang',war:'war und hatte',dat:'Dativ: mit, bei, zu',wo:'Wo? Wohin?',pron:'mich, mir, ihn, ihm',komp:'groß, größer, am größten',weil:'weil, dass, wenn',adj1:'ein neuer Tisch',refl1:'sich freuen, sich waschen',kurz:'Kurze Nachrichten',
 praes:'Präsens',kasus:'Відмінки й артиклі',modal:'Модальні дієслова',perf:'Perfekt: haben чи sein',prat:'Präteritum',praep:'Прийменники',neben:'Підрядні речення',konn:'Сполучники',refl:'Зворотні дієслова',inf:'Інфінітив із zu',zeit:'Часові сполучники',vprep:'Дієслова з прийменником',adj:'Закінчення прикметників',rel:'Відносні речення',k2:'Konjunktiv II',pass:'Passiv',brief:'Лист на іспиті',
 gg:'Основний закон і права',wahl:'Вибори',org:'Органи влади',fed:'Федералізм і земля',ns:'Час нацизму',ddr:'НДР і обʼєднання',jued:'Єврейське життя',eu:'Європа',all:'Побут і право',bw:'Баден-Вюртемберг',
 plusq:'Plusquamperfekt',neben2:'Підрядні речення B2',gen:'Genitiv',rel2:'Відносні речення B2',zweit:'Zweiteilige Konnektoren',pass2:'Пасив: усі часи',k2v:'Konjunktiv II: Vergangenheit',vprep2:'Дієслова з прийменником B2',nvv:'Nomen-Verb-Verbindungen',passers:'Заміна пасиву',nom:'Номінальний стиль',part:'Дієприкметник як означення',k1:'Konjunktiv I',modsub:'Модальні: припущення',beruf:'Мова на роботі',
 'c-gg':'Основний закон','c-re':'Права і свободи','c-wa':'Вибори','c-de':'Демократія і партії','c-fe':'Федеративний устрій','c-st':'Держава, право, суди','c-hi':'Історія і географія','c-bi':'Освіта, сімʼя, релігія','c-ar':'Робота й соціальна система','c-bw':'Баден-Вюртемберг'};
// notes for topics whose name is German in every language
const GLOSS={sein:'Бути і мати',verb1:'Дієслова: ich wohne, du wohnst',frage:'Питання',zahl:'Числа і час',artikel:'Рід і артикль',plural:'Множина',akk:'Знахідний відмінок: кого? що?',kein:'Заперечення',poss:'Мій, твій, його',trenn:'Відокремлювані дієслова',modal1:'Модальні дієслова: перші кроки',imp:'Наказова форма',wann:'Коли? Прийменники часу',perf1:'Минулий час: початок',war:'Був і мав',dat:'Давальний відмінок із прийменниками',wo:'Де і куди',pron:'Мене, мені, його, йому',komp:'Порівняння',weil:'Бо, що, якщо',adj1:'Прикметник перед іменником',refl1:'Зворотні дієслова: перші кроки',kurz:'SMS, лист, формуляр',
 praes:'Теперішній час',prat:'Минулий час у розповіді',k2:'Умовний спосіб і ввічливість',pass:'Пасивний стан',plusq:'Передминулий час',gen:'Родовий відмінок',zweit:'Двочастинні сполучники',k2v:'Нереальне минуле',nvv:'Сталі сполучення іменника з дієсловом',k1:'Непряма мова'};
const CATALOG=[{n:'Держава і право',t:['c-gg','c-re','c-wa','c-de','c-fe','c-st']},{n:'Історія й суспільство',t:['c-hi','c-bi','c-ar']},{n:'Твоя земля',t:['c-bw']}];
const CAT_TOPIC={'Constitution':'c-gg','Rights & Freedoms':'c-re','Assembly & Protests':'c-re','Elections':'c-wa','Democracy & Politics':'c-de','Federal System':'c-fe','Law & Governance':'c-st','History & Geography':'c-hi','Education & Religion':'c-bi','Economy & Employment':'c-ar'};
// Theory chapters in the same order as the steps. 
const CHAPTERS={a1:[['laut','sein','verb1','frage','zahl'],['artikel','plural','akk','kein','poss'],['trenn','modal1','imp','wann'],['perf1','war','dat','wo','pron'],['komp','weil','adj1','refl1'],['kurz']],
 b1:[['praes','kasus','modal','perfekt','verbs','praet'],['praep','satz','konn'],['inf','zeit','vprep','adj'],['rel','k2','passiv'],['brief']],
 lid:[['gg','wahl','org','fed'],['ns','ddr','jued'],['eu','all','bw']],
 b2:[['verbs','plusq','neben2','gen','rel2'],['zweit','passiv2','k2v','vprep2'],['nvv','passers','nom','part'],['k1','modsub'],['beruf']]};
const CAT_CHAPTER={'c-gg':'gg','c-re':'gg','c-wa':'wahl','c-de':'wahl','c-fe':'fed','c-st':'org','c-bi':'all','c-ar':'all','c-bw':'bw','c-hi':'ddr'};

// After each step: a small real-life challenge, two things you can already do, and now and then something to watch or listen to.
// [row title, row icon, challenge, German phrase, can 1, can 2]
const ADVICE={
 a1:[['Після кроку 1: перше знайомство','ask','Познайомся з кимось німецькою, хоч на хвилину.','Hallo, ich heiße … Und wie heißt du?','Сказати, хто ти і звідки','Запитати, котра година і скільки це коштує'],
  ['Після кроку 2: булочка з пекарні','cup','Зайди в пекарню і замов щось смачне німецькою.','Ich nehme ein Brötchen und einen Kaffee, bitte.','Замовити їжу й напій','Розповісти про свою родину'],
  ['Після кроку 3: мій день','note','Розкажи комусь, що ти робиш щоранку.','Ich stehe um sieben auf und trinke Kaffee.','Домовитися про день і годину','Попросити про допомогу'],
  ['Після кроку 4: як минули вихідні','screen','Запитай когось про вихідні і розкажи про свої.','Wie war dein Wochenende? Ich war im Park.','Розповісти, що було вчора','Запитати дорогу і зрозуміти відповідь'],
  ['Після кроку 5: своя думка','note','Скажи, що тобі подобається більше, і поясни чому.','Ich trinke lieber Tee, weil Kaffee zu stark ist.','Порівняти дві речі','Пояснити, чому так: weil']],
 b1:[['Після кроку 1: кава німецькою','cup','Порадуй себе кавою і замов її впевненою німецькою.','Ich möchte einen Cappuccino, bitte. Zum Mitnehmen.','Розповісти, що було вчора','Попросити про щось і відмовити'],
  ['Після кроку 2: перший серіал','screen','Запитай дорогу, навіть якщо знаєш, куди йти.','Entschuldigung, wie komme ich zum Bahnhof?','Пояснити причину: weil, deshalb','Сказати, де це і куди йти'],
  ['Після кроку 3: комплімент німецькою','note','Похвали комусь річ: куртку, велосипед або собаку.','Sie haben aber einen netten Hund!','Докладно описати людину або річ','Розповісти історію по порядку'],
  ['Після кроку 4: дзвінок без хвилювання','phone','Зателефонуй і запишись на прийом.','Ich hätte gern einen Termin. Wann wäre etwas frei?','Ввічливо просити: könnte, hätte, wäre','Описати річ, коли слово забулось']],
 lid:[['Після теми: хто тут бургомістр?','flag','Дізнайся, хто керує твоїм містом.','Wer ist hier Bürgermeisterin oder Bürgermeister?','Пояснити, хто обирає Бундестаг','Назвати свої основні права'],
  ['Після теми: імʼя на бруківці','screen','Знайди у своєму місті Stolperstein і прочитай імʼя.','Hier wohnte …','Розповісти, чому 3 жовтня вихідний','Пояснити, що сталося 9 листопада 1989'],
  ['Після теми: розмова із сусідами','note','Привітайся із сусідами й запитай, як справи.','Guten Morgen! Wie geht es Ihnen?','Розповісти про свою федеральну землю','Назвати свої права в побуті']],
 b2:[['Після кроку 1: історія для колеги','note','Розкажи колезі, що сталося ще до роботи.','Bevor ich zur Arbeit kam, hatte ich schon drei Kaffee getrunken.','Розповісти, що сталося раніше за інше','Звʼязати кілька думок в одне речення'],
  ['Після кроку 2: ідея для команди','screen','Запропонуй на роботі ідею: один плюс, один мінус.','Das kostet zwar Zeit, aber es lohnt sich.','Зважити за і проти: zwar … aber','Описати процес, а не хто його робить'],
  ['Після кроку 3: лист без перекладача','note','Напиши робочий лист без перекладача.','Könnten Sie mir bitte bis Freitag Bescheid geben?','Читати офіційні листи без паніки','Писати в діловому стилі'],
  ['Після кроку 4: новина своїми словами','screen','Перекажи комусь новину німецькою.','Der Minister sagt, er habe davon nichts gewusst.','Передати чужі слова: er sagt, er habe …','Висловити припущення: er dürfte …']]};
// [title, note, YouTube search]. Levels: goethe.de, storylearning.com, olesentuition.co.uk
const WATCH={'a1-1':[['Nicos Weg A1','Безкоштовний серіал від DW для початківців','DW Nicos Weg A1']],
 'a1-3':[['Die Sendung mit der Maus','Дитяча класика, усе пояснюють просто','Die Sendung mit der Maus Sachgeschichten'],['Peppa Wutz','Мультфільм із короткими реченнями','Peppa Wutz deutsch']],
 'b1-1':[['Nicos Weg','Безкоштовний серіал від DW, рівні A1–B1','DW Nicos Weg'],['Easy German','Розмови з людьми на вулиці, із субтитрами','Easy German']],
 'b1-3':[['tagesschau in Einfacher Sprache','Новини простою мовою, у будні, від A2','tagesschau in Einfacher Sprache'],['Der Tatortreiniger','Чорна комедія про прибиральника, B1','Der Tatortreiniger NDR']],
 'lid-1':[['logo!','Новини ZDF для дітей, усе пояснюють просто','ZDF logo! Nachrichten'],['Good Bye, Lenin!','Фільм про падіння Муру й одну родину, від B1','Good Bye Lenin Trailer deutsch']],
 'b2-1':[['Stromberg','Комедія про офіс страхової компанії, B1–B2','Stromberg Serie'],['Tatort','Детектив, щоразу інше місто, B2','Tatort Trailer ARD']],
 'b2-3':[['Dark','Трилер на Netflix, чітка вимова, B2','Dark Netflix Trailer deutsch'],['heute-show','Сатира про новини тижня, ZDF','ZDF heute-show']]};
const MUSIC={'a1-2':[['Donikkl: So ein schöner Tag','Пісня-руханка з простими словами, A1'],['Alle meine Entchen','Дитяча пісня, кілька рядків, A1']],
 'a1-4':[['Kraftwerk: Das Model','Короткі речення, повільно й чітко, A2'],['Peter Schilling: Major Tom','Хіт 1983 року, приспів легко запамʼятати, A2']],
 'b1-0':[['Namika: Lieblingsmensch','Прості слова на щодень, A2'],['Helene Fischer: Atemlos','Хіт для танців, чітка вимова, A2']],
 'b1-2':[['Andreas Bourani: Auf uns','Тост за друзів і гарні моменти, B1'],['Die Toten Hosen: Tage wie diese','Рок-гімн, приспів легко запамʼятати, B1']],
 'lid-2':[['Nicole: Ein bisschen Frieden','Повільна пісня про мир, A2']],
 'b2-0':[['Wir sind Helden: Nur ein Wort','Багато Konjunktiv II, співають чітко, B1'],['Nena: 99 Luftballons','Хіт 1983 року про холодну війну, B2']],
 'b2-2':[['Peter Fox: Haus am See','Мрія про дім біля озера, розмовна мова, B2'],['Die Fantastischen Vier: MfG','Реп зі скорочень, як у ділових листах, B2']]};

// Every fact needs a source.
// facts and tips in turn: [group, title, text, link]
const FACTS=[
 ['Побут','У Німеччині печуть понад 3000 видів хліба.','З 2014 року хлібна культура є в переліку нематеріальної спадщини країни.'], // brotinstitut.de, Fakten zum Welttag des Brotes 2022
 ['Порада','Спершу відповідай сам, а вже потім дивись переклад.','Згадувати важче, ніж читати, але так слова тримаються в памʼяті довше.'], // Dunlosky, Strengthening the Student Toolbox: practice testing
 ['Мова','Слова на -ung, -heit, -keit і -schaft завжди мають артикль die.','А зменшені на -chen і -lein завжди das: das Mädchen, das Brötchen.'], // suffix rule of German grammar; -ung as a suffix (not der Sprung)
 ['Мова','Літера ß довго не мала офіційної великої форми.','Велику ẞ додали до правил правопису лише у 2017 році.'], // rechtschreibrat.com, press release 2017-06-29
 ['Життя','Захворів увечері, але це не загрожує життю? Дзвони 116117.','Це черговий лікар, коли практики зачинені. Якщо є загроза життю, одразу 112.','https://www.116117.de/'], // 116117.de
 ['Порада','Краще 10 хвилин щодня, ніж годину раз на тиждень.','Коли повторення розкладені на кілька днів, матеріал запамʼятовується надовше.'], // Dunlosky: distributed practice
 ['Держава','Конституція Німеччини зветься Grundgesetz, а не Verfassung.','У 1949 році її вважали тимчасовою. Вона діє досі.'], // bpb.de/39014
 ['Життя','Потяг спізнився на годину? Можна повернути частину грошей.','Від 60 хвилин запізнення повертають 25 % ціни разового квитка, від 120 хвилин 50 %.','https://www.bahn.de/faq/welche-entschaedigung-erhalte-ich-wenn-mein-zug-verspaetet-am-zielbahnhof-ankommt'], // bahn.de
 ['Порада','Не розумієш речення? Виділи його і відкрий у DeepL.','Розширення для браузера і застосунок для телефона є в налаштуваннях.','#settings'],
 ['Порада','Не розчув? Скажи: «Könnten Sie das bitte wiederholen?»','Це ввічливо, і співрозмовник зазвичай повторює повільніше.'],
 ['Порада','Для B2 Beruf є безкоштовний онлайн-курс.','Його зробили народні університети, Volkshochschulen. Потрібна лише реєстрація.','https://www.vhs-lernportal.de/'], // vhs-lernportal.de; grundbildung-wirkt.de says it is free
];

const PRAISE=['Prima!','Super!','Чудово!','Genau!','Klasse!','Молодець!','Stimmt!','Так тримати!'];

// Achievements: [id, name, condition, icon, () => [current, target]]; secret ones show only a hint until earned.
const ACH=[['Шлях',[['station','Перша станція','Пройди одну тему','flag',()=>[doneAll(),1]],['step','Перший крок','Пройди весь крок 1 у будь-якому розділі','flag',()=>KS.map(c=>stepDone(c,0)).sort((a,b)=>b[0]/b[1]-a[0]/a[1])[0]],['change','Пересадка','Пройди B1 і LiD','repeat',()=>[['b1','lid'].filter(courseDone).length,2]],['end','Кінцева','Пройди всі чотири розділи','cup2',()=>[KS.filter(courseDone).length,4]]]],
 ['Стрік',[3,7,30,100].map(n=>['d'+n,n===3?'3 дні':n+' днів',n===3?'Займайся 3 дні поспіль':`Займайся ${n} днів поспіль`,'fire',()=>[Math.max(P.best||0,streak()),n]])],
 ['Помилки',[['fix','Друга спроба','Виправ 10 помилок','ok',()=>[P.fix||0,10]],['clear','Чиста колія','Виправ усі помилки в черзі','repeat',()=>[P.clear?1:0,1]]]],
 ['Слова',[['w50','50 слів','Натренуй 50 слів','word',()=>[wordsKnown(),50]],['w250','250 слів','Натренуй 250 слів','word',()=>[wordsKnown(),250]],['wl100','Кишеньковий словник','Знай 100 слів упевнено','book',()=>[learned(),100]],['r1000','Тисяча карток','Зроби 1000 повторень слів','repeat',()=>[P.reps||0,1000]]]],
 ['Пасхалки',[['night','Нічний експрес','Заняття після 23:00','moon',()=>[P.night?1:0,1]],['ride','Безбілетник','Їдь без квитка','cup2',()=>[P.ride?1:0,1],1],['off','Поза мережею','Немає мережі? Їдь далі','cloud',()=>[P.off?1:0,1],1],['logo','Друг машиніста','Лого любить увагу','ok',()=>[P.logo?1:0,1],1]]]];
