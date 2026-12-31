/** Greeting on the home screen and the sentence below it. */

// Lines are [Ukrainian, English, German].
// The greeting is always German. One with a line of its own explains itself: people learn it on the way.
const GREET = {
  morning: [
    ['Guten Morgen'],
    ['Guten Morgen'],
    [
      'Moin',
      [
        'Так вітаються на півночі Німеччини, хоч зранку, хоч увечері.',
        'People in northern Germany say this, morning or evening.',
        'So grüßt man im Norden, morgens wie abends.',
      ],
    ],
  ],
  noon: [
    ['Guten Tag'],
    [
      'Mahlzeit!',
      [
        'Так колеги вітаються в обід. Їжі в руках може й не бути.',
        'Colleagues say this around lunchtime, even with no food in sight.',
        'So grüßen sich Kollegen mittags, auch ganz ohne Essen.',
      ],
    ],
  ],
  day: [
    ['Guten Tag'],
    ['Guten Tag'],
    [
      'Servus',
      [
        'Так вітаються в Баварії та Австрії. І прощаються теж.',
        'People in Bavaria and Austria say this, for hello and goodbye.',
        'So grüßt man in Bayern und Österreich, zum Kommen und zum Gehen.',
      ],
    ],
  ],
  after: [
    ['Guten Abend'],
    [
      'Schönen Feierabend',
      [
        'Feierabend: робота скінчилася, вечір твій.',
        'Feierabend: work is over and the evening is yours.',
        'Die Arbeit ist vorbei, der Abend gehört dir.',
      ],
    ],
  ],
  evening: [
    ['Guten Abend'],
    ['Guten Abend'],
    [
      'Na, wie war der Tag?',
      [
        'Так питають про твій день. Можна відповісти: „Ganz gut!“',
        'This asks how your day was. You can answer: “Ganz gut!”',
        'Eine kurze Antwort reicht: „Ganz gut!“',
      ],
    ],
  ],
  night: [
    [
      'Noch wach?',
      [
        'Питають, чи ти ще не спиш. Один короткий підхід, і в ліжко.',
        'It means “still awake?” One short round, then off to bed.',
        'Eine kurze Runde noch, dann ab ins Bett.',
      ],
    ],
    [
      'Hallo, Nachteule',
      [
        'Nachteule це нічна сова. Тобто ти.',
        'Nachteule means night owl. That’s you.',
        'Eulen lernen nachts, sagt man. Du bist der Beweis.',
      ],
    ],
  ],
  sat: [
    [
      'Schönes Wochenende',
      [
        'Вихідні. Німецька теж може прийти на каву.',
        'It’s the weekend. German can join you for coffee.',
        'Es ist Wochenende. Deutsch darf mit zum Kaffee.',
      ],
    ],
  ],
  sun: [
    [
      'Schönen Sonntag',
      [
        'У неділю в Німеччині тихо. Саме час для кількох слів.',
        'Sundays are quiet in Germany. A good time for a few words.',
        'Sonntags ist Ruhe. Genau richtig für ein paar Wörter.',
      ],
    ],
  ],
  '12-24': [
    [
      'Frohe Weihnachten',
      [
        'Сьогодні Heiligabend, Святвечір. Кілька слів, і до столу.',
        'Today is Heiligabend, Christmas Eve. A few words, then dinner.',
        'Heute ist Heiligabend. Ein paar Wörter, dann ab zum Essen.',
      ],
    ],
  ],
  '12-25': [
    [
      'Frohe Weihnachten',
      [
        'Крамниці зачинені, а твій маршрут працює.',
        'The shops are closed, your route is open.',
        'Die Läden sind zu, deine Strecke ist offen.',
      ],
    ],
  ],
  '12-26': [
    [
      'Frohe Weihnachten',
      [
        'У Німеччині сьогодні другий день Різдва, теж вихідний.',
        'In Germany today is the second day of Christmas, also a holiday.',
        'Zweiter Weihnachtstag: noch einmal frei.',
      ],
    ],
  ],
  '12-31': [
    [
      'Guten Rutsch!',
      [
        'Так бажають гарно перейти в новий рік. Дослівно: добре прослизнути.',
        'A wish for a good start into the new year. Literally: a good slide.',
        'Komm gut ins neue Jahr, am besten mit ein paar neuen Wörtern.',
      ],
    ],
  ],
  '1-1': [
    [
      'Frohes neues Jahr',
      [
        'Новий рік, перша зупинка: кілька слів німецькою.',
        'New year, first stop: a few German words.',
        'Neues Jahr, erster Halt: ein paar Wörter Deutsch.',
      ],
    ],
  ],
};

// state of the learning first, then level, then time of day; {0} is a number or a name of a topic
const LINES = {
  first: [
    [
      'Перша зупинка зовсім поруч. Почнімо з малого.',
      'The first stop is close. Let’s start small.',
      'Der erste Halt ist ganz nah. Fangen wir klein an.',
    ],
    [
      "П'ять завдань, і ти вже в дорозі.",
      'Five tasks and you are on your way.',
      'Fünf Aufgaben, und du bist unterwegs.',
    ],
  ],
  back: [
    [
      'Потяг тебе дочекався. Почнімо з легкого.',
      'The train waited for you. Let’s start with something easy.',
      'Der Zug hat auf dich gewartet. Fangen wir leicht an.',
    ],
    [
      'Гарно, що ти знову тут. Усе вивчене на місці.',
      'Good to have you back. Everything you learned is still here.',
      'Schön, dass du wieder da bist. Dein Fortschritt ist noch da.',
    ],
  ],
  today: [
    [
      'Сьогодні вже зроблено: {0}. Гарний хід!',
      'Done today: {0}. Nice pace!',
      'Heute schon geschafft: {0}. Gutes Tempo!',
    ],
    [
      'Сьогодні вже зроблено: {0}. Ще одну зупинку?',
      'Done today: {0}. One more stop?',
      'Heute schon geschafft: {0}. Noch ein Halt?',
    ],
  ],
  much: [
    [
      'Сьогодні вже зроблено: {0}. Це більше, ніж треба. Кава заслужена.',
      'Done today: {0}. That’s more than enough. You’ve earned a coffee.',
      'Heute schon geschafft: {0}. Mehr als genug. Der Kaffee ist verdient.',
    ],
    [
      'Сьогодні вже зроблено: {0}. Навіть Deutsche Bahn заздрить такому темпу.',
      'Done today: {0}. Even Deutsche Bahn envies this pace.',
      'Heute schon geschafft: {0}. Bei dem Tempo wird die Bahn neidisch.',
    ],
  ],
  streak: [
    [
      'Днів без запізнень: {0}. Deutsche Bahn так не вміє.',
      'Days without a delay: {0}. Deutsche Bahn can’t do that.',
      'Tage ohne Verspätung: {0}. Das schafft die Bahn nicht.',
    ],
    [
      'Днів поспіль: {0}. Сьогодні додамо ще один?',
      'Days in a row: {0}. Shall we add one more today?',
      'Tage in Folge: {0}. Kommt heute noch einer dazu?',
    ],
  ],
  bad: [
    [
      'Помилки чекають на повторення: {0}. Другого разу буде легше.',
      'Mistakes waiting for review: {0}. The second time is easier.',
      'Fehler zum Wiederholen: {0}. Beim zweiten Mal geht es leichter.',
    ],
  ],
  near: [
    ['{0}: до кінця теми зовсім трохи.', '{0}: this topic is almost done.', '{0}: Das Thema ist fast geschafft.'],
    [
      '{0}: більша частина шляху вже позаду.',
      '{0}: most of the way is behind you.',
      '{0}: Der größte Teil liegt hinter dir.',
    ],
  ],
  words: [
    [
      'Слів уже знаєш: {0}. Вистачить на добру розмову.',
      'Words you know: {0}. Enough for a good chat.',
      'Wörter, die du schon kennst: {0}. Das reicht für ein gutes Gespräch.',
    ],
  ],
  a1: [
    [
      'Рівень A: уже сьогодні можна замовити каву німецькою.',
      'Level A: you can order a coffee in German today.',
      'Stufe A: Kaffee auf Deutsch bestellen geht schon heute.',
    ],
    [
      'der, die, das? Німці теж іноді сперечаються.',
      'der, die, das? Germans argue about it too sometimes.',
      'der, die, das? Da streiten manchmal sogar Deutsche.',
    ],
    [
      'Кожне нове слово сьогодні стане в пригоді завтра в магазині.',
      'Every new word today helps you in the shop tomorrow.',
      'Jedes neue Wort hilft morgen schon beim Einkaufen.',
    ],
  ],
  b1: [
    [
      'Рівень B1: ти вже можеш більше, ніж здається.',
      'Level B1: you can already do more than you think.',
      'Stufe B1: Du kannst schon mehr, als du denkst.',
    ],
    [
      'weil, dass, wenn: дієслово їде в останньому вагоні.',
      'weil, dass, wenn: the verb rides in the last carriage.',
      'weil, dass, wenn: Das Verb fährt im letzten Wagen.',
    ],
    [
      'На B1 уже можна поскаржитися на погоду. Це майже інтеграція.',
      'At B1 you can complain about the weather. That’s almost integration.',
      'Mit B1 kann man übers Wetter meckern. Das ist fast schon Integration.',
    ],
  ],
  lid: [
    [
      'Leben in Deutschland: щодня по кілька питань, і тест стане знайомим.',
      'Leben in Deutschland: a few questions a day and the test feels familiar.',
      'Leben in Deutschland: jeden Tag ein paar Fragen, dann kennst du den Test.',
    ],
    [
      'Для громадянства досить 17 правильних відповідей із 33.',
      'For citizenship, 17 correct answers out of 33 are enough.',
      'Für die Einbürgerung reichen 17 richtige Antworten von 33.',
    ],
  ],
  b2: [
    [
      'Рівень B2: час писати листи, після яких не перепитують.',
      'Level B2: time for emails that need no follow-up questions.',
      'Stufe B2: Zeit für E-Mails, bei denen niemand nachfragt.',
    ],
    [
      'На B2 вже можна ввічливо не погодитися на нараді.',
      'At B2 you can politely disagree in a meeting.',
      'Mit B2 kann man im Meeting höflich widersprechen.',
    ],
    [
      'Одне точне слово на роботі варте десяти приблизних.',
      'One exact word at work beats ten rough ones.',
      'Ein genaues Wort ist im Job mehr wert als zehn ungefähre.',
    ],
  ],
  job: [
    [
      'Найкраща відповідь на співбесіді та, яку вже сказано вголос удома.',
      'The best interview answer is one you have already said aloud at home.',
      'Die beste Antwort im Gespräch ist die, die du zu Hause schon laut gesagt hast.',
    ],
    [
      'Співбесіда це розмова двох сторін. Ти теж обираєш.',
      'An interview goes both ways. You are choosing too.',
      'Ein Vorstellungsgespräch hat zwei Seiten. Auch du wählst aus.',
    ],
  ],
  morning: [
    [
      'Поки вариться кава, встигнеш пʼять завдань.',
      'You can fit in five tasks while the coffee brews.',
      'Fünf Aufgaben passen in eine Kaffeepause.',
    ],
  ],
  noon: [['Коротка перерва, коротке завдання.', 'Short break, short task.', 'Kurze Pause, kurze Aufgabe.']],
  day: [
    [
      'Десять хвилин зараз, і ввечері совість спокійна.',
      'Ten minutes now and a clear conscience tonight.',
      'Zehn Minuten jetzt, und abends ist das Gewissen rein.',
    ],
  ],
  evening: [
    [
      'Спокійний вечір, кілька слів, і день зараховано.',
      'A quiet evening, a few words, and the day counts.',
      'Ein ruhiger Abend, ein paar Wörter, und der Tag zählt.',
    ],
  ],
  any: [
    ['Почнімо з малого.', 'Let’s start small.', 'Fangen wir klein an.'],
    [
      'Помилятися тут можна скільки завгодно.',
      'You can make as many mistakes here as you like.',
      'Hier darfst du so viele Fehler machen, wie du willst.',
    ],
  ],
};
