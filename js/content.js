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

/* ---------- home screen: greeting and the line under it, [UA, EN, DE] ---------- */
// The greeting is always German. One with a line of its own explains itself: people learn it on the way.
const GREET={
 morning:[["Guten Morgen"],["Guten Morgen"],["Moin",["Так вітаються на півночі Німеччини, хоч зранку, хоч увечері.","People in northern Germany say this, morning or evening.","So grüßt man im Norden, morgens wie abends."]]],
 noon:[["Guten Tag"],["Mahlzeit!",["Так колеги вітаються в обід. Їжі в руках може й не бути.","Colleagues say this around lunchtime, even with no food in sight.","So grüßen sich Kollegen mittags, auch ganz ohne Essen."]]],
 day:[["Guten Tag"],["Guten Tag"],["Servus",["Так вітаються в Баварії та Австрії. І прощаються теж.","People in Bavaria and Austria say this, for hello and goodbye.","So grüßt man in Bayern und Österreich, zum Kommen und zum Gehen."]]],
 after:[["Guten Abend"],["Schönen Feierabend",["Feierabend: робота скінчилася, вечір твій.","Feierabend: work is over and the evening is yours.","Die Arbeit ist vorbei, der Abend gehört dir."]]],
 evening:[["Guten Abend"],["Guten Abend"],["Na, wie war der Tag?",["Так питають про твій день. Можна відповісти: „Ganz gut!“","This asks how your day was. You can answer: “Ganz gut!”","Eine kurze Antwort reicht: „Ganz gut!“"]]],
 night:[["Noch wach?",["Питають, чи ти ще не спиш. Один короткий підхід, і в ліжко.","It means “still awake?” One short round, then off to bed.","Eine kurze Runde noch, dann ab ins Bett."]],["Hallo, Nachteule",["Nachteule це нічна сова. Тобто ти.","Nachteule means night owl. That’s you.","Eulen lernen nachts, sagt man. Du bist der Beweis."]]],
 sat:[["Schönes Wochenende",["Вихідні. Німецька теж може прийти на каву.","It’s the weekend. German can join you for coffee.","Es ist Wochenende. Deutsch darf mit zum Kaffee."]]],
 sun:[["Schönen Sonntag",["У неділю в Німеччині тихо. Саме час для кількох слів.","Sundays are quiet in Germany. A good time for a few words.","Sonntags ist Ruhe. Genau richtig für ein paar Wörter."]]],
 "12-24":[["Frohe Weihnachten",["Сьогодні Heiligabend, Святвечір. Кілька слів, і до столу.","Today is Heiligabend, Christmas Eve. A few words, then dinner.","Heute ist Heiligabend. Ein paar Wörter, dann ab zum Essen."]]],
 "12-25":[["Frohe Weihnachten",["Крамниці зачинені, а твій маршрут працює.","The shops are closed, your route is open.","Die Läden sind zu, deine Strecke ist offen."]]],
 "12-26":[["Frohe Weihnachten",["У Німеччині сьогодні другий день Різдва, теж вихідний.","In Germany today is the second day of Christmas, also a holiday.","Zweiter Weihnachtstag: noch einmal frei."]]],
 "12-31":[["Guten Rutsch!",["Так бажають гарно перейти в новий рік. Дослівно: добре прослизнути.","A wish for a good start into the new year. Literally: a good slide.","Komm gut ins neue Jahr, am besten mit ein paar neuen Wörtern."]]],
 "1-1":[["Frohes neues Jahr",["Новий рік, перша зупинка: кілька слів німецькою.","New year, first stop: a few German words.","Neues Jahr, erster Halt: ein paar Wörter Deutsch."]]]};
// state of the learning first, then level, then time of day; {0} is a number or a name of a topic
const LINES={
 first:[["Перша зупинка зовсім поруч. Почнімо з малого.","The first stop is close. Let’s start small.","Der erste Halt ist ganz nah. Fangen wir klein an."],["П'ять завдань, і ти вже в дорозі.","Five tasks and you are on your way.","Fünf Aufgaben, und du bist unterwegs."]],
 back:[["Потяг тебе дочекався. Почнімо з легкого.","The train waited for you. Let’s start with something easy.","Der Zug hat auf dich gewartet. Fangen wir leicht an."],["Гарно, що ти знову тут. Усе вивчене на місці.","Good to have you back. Everything you learned is still here.","Schön, dass du wieder da bist. Dein Fortschritt ist noch da."]],
 today:[["Сьогодні вже зроблено: {0}. Гарний хід!","Done today: {0}. Nice pace!","Heute schon geschafft: {0}. Gutes Tempo!"],["Сьогодні вже зроблено: {0}. Ще одну зупинку?","Done today: {0}. One more stop?","Heute schon geschafft: {0}. Noch ein Halt?"]],
 much:[["Сьогодні вже зроблено: {0}. Це більше, ніж треба. Кава заслужена.","Done today: {0}. That’s more than enough. You’ve earned a coffee.","Heute schon geschafft: {0}. Mehr als genug. Der Kaffee ist verdient."],["Сьогодні вже зроблено: {0}. Навіть Deutsche Bahn заздрить такому темпу.","Done today: {0}. Even Deutsche Bahn envies this pace.","Heute schon geschafft: {0}. Bei dem Tempo wird die Bahn neidisch."]],
 streak:[["Днів без запізнень: {0}. Deutsche Bahn так не вміє.","Days without a delay: {0}. Deutsche Bahn can’t do that.","Tage ohne Verspätung: {0}. Das schafft die Bahn nicht."],["Днів поспіль: {0}. Сьогодні додамо ще один?","Days in a row: {0}. Shall we add one more today?","Tage in Folge: {0}. Kommt heute noch einer dazu?"]],
 bad:[["Помилки чекають на повторення: {0}. Другого разу буде легше.","Mistakes waiting for review: {0}. The second time is easier.","Fehler zum Wiederholen: {0}. Beim zweiten Mal geht es leichter."]],
 near:[["{0}: до кінця теми зовсім трохи.","{0}: this topic is almost done.","{0}: Das Thema ist fast geschafft."],["{0}: більша частина шляху вже позаду.","{0}: most of the way is behind you.","{0}: Der größte Teil liegt hinter dir."]],
 words:[["Слів уже знаєш: {0}. Вистачить на добру розмову.","Words you know: {0}. Enough for a good chat.","Wörter, die du schon kennst: {0}. Das reicht für ein gutes Gespräch."]],
 a1:[["Рівень A: уже сьогодні можна замовити каву німецькою.","Level A: you can order a coffee in German today.","Stufe A: Kaffee auf Deutsch bestellen geht schon heute."],["der, die, das? Німці теж іноді сперечаються.","der, die, das? Germans argue about it too sometimes.","der, die, das? Da streiten manchmal sogar Deutsche."],["Кожне нове слово сьогодні стане в пригоді завтра в магазині.","Every new word today helps you in the shop tomorrow.","Jedes neue Wort hilft morgen schon beim Einkaufen."]],
 b1:[["Рівень B1: ти вже можеш більше, ніж здається.","Level B1: you can already do more than you think.","Stufe B1: Du kannst schon mehr, als du denkst."],["weil, dass, wenn: дієслово їде в останньому вагоні.","weil, dass, wenn: the verb rides in the last carriage.","weil, dass, wenn: Das Verb fährt im letzten Wagen."],["На B1 уже можна поскаржитися на погоду. Це майже інтеграція.","At B1 you can complain about the weather. That’s almost integration.","Mit B1 kann man übers Wetter meckern. Das ist fast schon Integration."]],
 lid:[["Leben in Deutschland: щодня по кілька питань, і тест стане знайомим.","Leben in Deutschland: a few questions a day and the test feels familiar.","Leben in Deutschland: jeden Tag ein paar Fragen, dann kennst du den Test."],["Для громадянства досить 17 правильних відповідей із 33.","For citizenship, 17 correct answers out of 33 are enough.","Für die Einbürgerung reichen 17 richtige Antworten von 33."]],
 b2:[["Рівень B2: час писати листи, після яких не перепитують.","Level B2: time for emails that need no follow-up questions.","Stufe B2: Zeit für E-Mails, bei denen niemand nachfragt."],["На B2 вже можна ввічливо не погодитися на нараді.","At B2 you can politely disagree in a meeting.","Mit B2 kann man im Meeting höflich widersprechen."],["Одне точне слово на роботі варте десяти приблизних.","One exact word at work beats ten rough ones.","Ein genaues Wort ist im Job mehr wert als zehn ungefähre."]],
 morning:[["Поки вариться кава, встигнеш пʼять завдань.","You can fit in five tasks while the coffee brews.","Fünf Aufgaben passen in eine Kaffeepause."]],
 noon:[["Коротка перерва, коротке завдання.","Short break, short task.","Kurze Pause, kurze Aufgabe."]],
 day:[["Десять хвилин зараз, і ввечері совість спокійна.","Ten minutes now and a clear conscience tonight.","Zehn Minuten jetzt, und abends ist das Gewissen rein."]],
 evening:[["Спокійний вечір, кілька слів, і день зараховано.","A quiet evening, a few words, and the day counts.","Ein ruhiger Abend, ein paar Wörter, und der Tag zählt."]],
 any:[["Почнімо з малого.","Let’s start small.","Fangen wir klein an."],["Помилятися тут можна скільки завгодно.","You can make as many mistakes here as you like.","Hier darfst du so viele Fehler machen, wie du willst."]]};
