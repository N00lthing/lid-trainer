/**
 * What the learner sees after finishing a step: a real-life challenge, skills gained, films and music for the level.
 */

// After each step: a small real-life challenge, two things you can already do, and now and then something to watch or listen to.
// [row title, row icon, challenge, German phrase, can 1, can 2]
const ADVICE = {
  a1: [
    [
      'Після кроку 1: перше знайомство',
      'ask',
      'Познайомся з кимось німецькою, хоч на хвилину.',
      'Hallo, ich heiße … Und wie heißt du?',
      'Сказати, хто ти і звідки',
      'Запитати, котра година і скільки це коштує',
    ],
    [
      'Після кроку 2: булочка з пекарні',
      'cup',
      'Зайди в пекарню і замов щось смачне німецькою.',
      'Ich nehme ein Brötchen und einen Kaffee, bitte.',
      'Замовити їжу й напій',
      'Розповісти про свою родину',
    ],
    [
      'Після кроку 3: мій день',
      'note',
      'Розкажи комусь, що ти робиш щоранку.',
      'Ich stehe um sieben auf und trinke Kaffee.',
      'Домовитися про день і годину',
      'Попросити про допомогу',
    ],
    [
      'Після кроку 4: як минули вихідні',
      'screen',
      'Запитай когось про вихідні і розкажи про свої.',
      'Wie war dein Wochenende? Ich war im Park.',
      'Розповісти, що було вчора',
      'Запитати дорогу і зрозуміти відповідь',
    ],
    [
      'Після кроку 5: своя думка',
      'note',
      'Скажи, що тобі подобається більше, і поясни чому.',
      'Ich trinke lieber Tee, weil Kaffee zu stark ist.',
      'Порівняти дві речі',
      'Пояснити, чому так: weil',
    ],
  ],
  b1: [
    [
      'Після кроку 1: кава німецькою',
      'cup',
      'Порадуй себе кавою і замов її впевненою німецькою.',
      'Ich möchte einen Cappuccino, bitte. Zum Mitnehmen.',
      'Розповісти, що було вчора',
      'Попросити про щось і відмовити',
    ],
    [
      'Після кроку 2: перший серіал',
      'screen',
      'Запитай дорогу, навіть якщо знаєш, куди йти.',
      'Entschuldigung, wie komme ich zum Bahnhof?',
      'Пояснити причину: weil, deshalb',
      'Сказати, де це і куди йти',
    ],
    [
      'Після кроку 3: комплімент німецькою',
      'note',
      'Похвали комусь річ: куртку, велосипед або собаку.',
      'Sie haben aber einen netten Hund!',
      'Докладно описати людину або річ',
      'Розповісти історію по порядку',
    ],
    [
      'Після кроку 4: дзвінок без хвилювання',
      'phone',
      'Зателефонуй і запишись на прийом.',
      'Ich hätte gern einen Termin. Wann wäre etwas frei?',
      'Ввічливо просити: könnte, hätte, wäre',
      'Описати річ, коли слово забулось',
    ],
  ],
  lid: [
    [
      'Після теми: хто тут бургомістр?',
      'flag',
      'Дізнайся, хто керує твоїм містом.',
      'Wer ist hier Bürgermeisterin oder Bürgermeister?',
      'Пояснити, хто обирає Бундестаг',
      'Назвати свої основні права',
    ],
    [
      'Після теми: імʼя на бруківці',
      'screen',
      'Знайди у своєму місті Stolperstein і прочитай імʼя.',
      'Hier wohnte …',
      'Розповісти, чому 3 жовтня вихідний',
      'Пояснити, що сталося 9 листопада 1989',
    ],
    [
      'Після теми: розмова із сусідами',
      'note',
      'Привітайся із сусідами й запитай, як справи.',
      'Guten Morgen! Wie geht es Ihnen?',
      'Розповісти про свою федеральну землю',
      'Назвати свої права в побуті',
    ],
  ],
  b2: [
    [
      'Після кроку 1: історія для колеги',
      'note',
      'Розкажи колезі, що сталося ще до роботи.',
      'Bevor ich zur Arbeit kam, hatte ich schon drei Kaffee getrunken.',
      'Розповісти, що сталося раніше за інше',
      'Звʼязати кілька думок в одне речення',
    ],
    [
      'Після кроку 2: ідея для команди',
      'screen',
      'Запропонуй на роботі ідею: один плюс, один мінус.',
      'Das kostet zwar Zeit, aber es lohnt sich.',
      'Зважити за і проти: zwar … aber',
      'Описати процес, а не хто його робить',
    ],
    [
      'Після кроку 3: лист без перекладача',
      'note',
      'Напиши робочий лист без перекладача.',
      'Könnten Sie mir bitte bis Freitag Bescheid geben?',
      'Читати офіційні листи без паніки',
      'Писати в діловому стилі',
    ],
    [
      'Після кроку 4: новина своїми словами',
      'screen',
      'Перекажи комусь новину німецькою.',
      'Der Minister sagt, er habe davon nichts gewusst.',
      'Передати чужі слова: er sagt, er habe …',
      'Висловити припущення: er dürfte …',
    ],
  ],
  job: [
    [
      'Після кроку 1: дві хвилини про себе',
      'talk',
      'Розкажи про себе вголос, ніби на співбесіді, і засічи час.',
      'Zurzeit arbeite ich als …, davor war ich …',
      'Коротко розповісти про свій шлях',
      'Показати досвід на прикладі',
    ],
    [
      'Після кроку 2: справжнє оголошення',
      'find',
      'Знайди одне оголошення про роботу й назви дві причини, чому воно тобі цікаве.',
      'Mich interessiert diese Stelle, weil …',
      'Пояснити, чому саме ця робота',
      'Спокійно говорити про зміну роботи',
    ],
    [
      'Після кроку 3: твоя сума',
      'chart',
      'Подивись, скільки платять за таку роботу, і скажи свою суму вголос.',
      'Meine Gehaltsvorstellung liegt bei … Euro brutto im Jahr.',
      'Говорити про сильні й слабкі сторони',
      'Назвати зарплату й дату початку',
    ],
    [
      'Після кроку 4: дзвінок без страху',
      'phone',
      'Подзвони кудись німецькою: у практику, у майстерню чи щодо роботи.',
      'Guten Tag, hier spricht … Ich rufe wegen … an.',
      'Поставити власні запитання',
      'Домовитися про зустріч телефоном',
    ],
  ],
};

// [title, note, YouTube search]. Levels: goethe.de, storylearning.com, olesentuition.co.uk
const WATCH = {
  'a1-1': [['Nicos Weg A1', 'Безкоштовний серіал від DW для початківців', 'DW Nicos Weg A1']],
  'a1-3': [
    ['Die Sendung mit der Maus', 'Дитяча класика, усе пояснюють просто', 'Die Sendung mit der Maus Sachgeschichten'],
    ['Peppa Wutz', 'Мультфільм із короткими реченнями', 'Peppa Wutz deutsch'],
  ],
  'b1-1': [
    ['Nicos Weg', 'Безкоштовний серіал від DW, рівні A1–B1', 'DW Nicos Weg'],
    ['Easy German', 'Розмови з людьми на вулиці, із субтитрами', 'Easy German'],
  ],
  'b1-3': [
    ['tagesschau in Einfacher Sprache', 'Новини простою мовою, у будні, від A2', 'tagesschau in Einfacher Sprache'],
    ['Der Tatortreiniger', 'Чорна комедія про прибиральника, B1', 'Der Tatortreiniger NDR'],
  ],
  'lid-1': [
    ['logo!', 'Новини ZDF для дітей, усе пояснюють просто', 'ZDF logo! Nachrichten'],
    ['Good Bye, Lenin!', 'Фільм про падіння Муру й одну родину, від B1', 'Good Bye Lenin Trailer deutsch'],
  ],
  'b2-1': [
    ['Stromberg', 'Комедія про офіс страхової компанії, B1–B2', 'Stromberg Serie'],
    ['Tatort', 'Детектив, щоразу інше місто, B2', 'Tatort Trailer ARD'],
  ],
  'b2-3': [
    ['Dark', 'Трилер на Netflix, чітка вимова, B2', 'Dark Netflix Trailer deutsch'],
    ['heute-show', 'Сатира про новини тижня, ZDF', 'ZDF heute-show'],
  ],
};

/** Songs for a step, same format as WATCH. Key: course-step. */
const MUSIC = {
  'a1-2': [
    ['Donikkl: So ein schöner Tag', 'Пісня-руханка з простими словами, A1'],
    ['Alle meine Entchen', 'Дитяча пісня, кілька рядків, A1'],
  ],
  'a1-4': [
    ['Kraftwerk: Das Model', 'Короткі речення, повільно й чітко, A2'],
    ['Peter Schilling: Major Tom', 'Хіт 1983 року, приспів легко запамʼятати, A2'],
  ],
  'b1-0': [
    ['Namika: Lieblingsmensch', 'Прості слова на щодень, A2'],
    ['Helene Fischer: Atemlos', 'Хіт для танців, чітка вимова, A2'],
  ],
  'b1-2': [
    ['Andreas Bourani: Auf uns', 'Тост за друзів і гарні моменти, B1'],
    ['Die Toten Hosen: Tage wie diese', 'Рок-гімн, приспів легко запамʼятати, B1'],
  ],
  'lid-2': [['Nicole: Ein bisschen Frieden', 'Повільна пісня про мир, A2']],
  'b2-0': [
    ['Wir sind Helden: Nur ein Wort', 'Багато Konjunktiv II, співають чітко, B1'],
    ['Nena: 99 Luftballons', 'Хіт 1983 року про холодну війну, B2'],
  ],
  'b2-2': [
    ['Peter Fox: Haus am See', 'Мрія про дім біля озера, розмовна мова, B2'],
    ['Die Fantastischen Vier: MfG', 'Реп зі скорочень, як у ділових листах, B2'],
  ],
};
