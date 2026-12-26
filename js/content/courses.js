/**
 * Course catalogue: levels, the order of topics on the route, topic names, and which theory chapter belongs to which step.
 * Every Ukrainian string needs an English and a German version in js/i18n/ui-texts.js (checked by tools/check.js).
 */

/** The four courses plus the word trainer (w): badge, names, short description, label of the exam. */
const COURSES = {
  a1: {
    badge: 'A',
    name: 'A1–A2 · Alltag',
    side: 'Рівень A1–A2',
    tab: 'A1–A2',
    about: 'Перші кроки німецькою, пʼять етапів.',
    exam: 'Контрольна A1–A2',
  },
  b1: {
    badge: 'B1',
    name: 'B1 · DTZ',
    side: 'Рівень B1, DTZ',
    tab: 'DTZ',
    about: 'Від простого до складного, чотири кроки.',
    exam: 'Контрольна B1',
  },
  lid: {
    badge: 'LiD',
    name: 'Leben in Deutschland',
    side: 'Leben in Deutschland',
    tab: 'Тест',
    about: 'Тест про устрій, історію й життя в Німеччині.',
    words: 'Каталог BAMF',
    exam: 'Пробний іспит',
  },
  b2: {
    badge: 'B2',
    name: 'B2 · Beruf',
    side: 'Рівень B2, Beruf',
    tab: 'Beruf',
    about: 'Німецька для роботи, чотири кроки.',
    exam: 'Контрольна B2',
  },
  w: { badge: 'Wort', name: 'Слова', side: 'Слова', tab: 'Слова' },
};

/** Course keys in learning order. Used everywhere a list of levels is shown. */
const KS = ['a1', 'b1', 'lid', 'b2'];

// Route of each course: grammar (or key facts) from simple to complex. "map" is the short label on the route map.
const STEPS = {
  a1: [
    { n: 'Крок 1. Перші слова', map: 'Крок 1', t: ['sein', 'verb1', 'frage', 'zahl'] },
    { n: 'Крок 2. Люди й речі', map: 'Крок 2', t: ['artikel', 'plural', 'akk', 'kein', 'poss'] },
    { n: 'Крок 3. Мій день', map: 'Крок 3', t: ['trenn', 'modal1', 'imp', 'wann'] },
    { n: 'Крок 4. Учора і тут', map: 'Крок 4', t: ['perf1', 'war', 'dat', 'wo', 'pron'] },
    { n: 'Крок 5. Цілі думки', map: 'Крок 5', t: ['komp', 'weil', 'adj1', 'refl1'] },
    { n: 'Перед іспитом', map: 'Іспит', t: ['kurz'] },
  ],
  b1: [
    { n: 'Крок 1. Основа', map: 'Крок 1', t: ['praes', 'kasus', 'modal', 'perf', 'prat'] },
    { n: 'Крок 2. Будуємо речення', map: 'Крок 2', t: ['praep', 'neben', 'konn', 'refl'] },
    { n: 'Крок 3. Точність', map: 'Крок 3', t: ['inf', 'zeit', 'vprep', 'adj'] },
    { n: 'Крок 4. Складні конструкції', map: 'Крок 4', t: ['rel', 'k2', 'pass'] },
    { n: 'Перед іспитом', map: 'Іспит', t: ['brief'] },
  ],
  lid: [
    { n: 'Держава', map: 'Держава', t: ['gg', 'wahl', 'org', 'fed'] },
    { n: 'Історія', map: 'Історія', t: ['ns', 'ddr', 'jued'] },
    { n: 'Життя', map: 'Життя', t: ['eu', 'all', 'bw'] },
  ],
  b2: [
    { n: 'Крок 1. Складніші речення', map: 'Крок 1', t: ['plusq', 'neben2', 'gen', 'rel2'] },
    { n: 'Крок 2. Пасив і форми', map: 'Крок 2', t: ['zweit', 'pass2', 'k2v', 'vprep2'] },
    { n: 'Крок 3. Діловий стиль', map: 'Крок 3', t: ['nvv', 'passers', 'nom', 'part'] },
    { n: 'Крок 4. Тонкощі', map: 'Крок 4', t: ['k1', 'modsub'] },
    { n: 'Перед іспитом', map: 'Іспит', t: ['beruf'] },
  ],
};

/** Topic id -> name of the topic. Keys starting with "c-" belong to the official BAMF catalogue. */
const NAMES = {
  sein: 'sein und haben',
  verb1: 'Verben im Präsens',
  frage: 'Fragen stellen',
  zahl: 'Zahlen und Uhrzeit',
  artikel: 'der, die, das',
  plural: 'Plural',
  akk: 'Akkusativ: den, einen',
  kein: 'nicht und kein',
  poss: 'mein, dein, sein',
  trenn: 'Trennbare Verben',
  modal1: 'können, müssen, möchten',
  imp: 'Imperativ',
  wann: 'am, um, im',
  perf1: 'Perfekt: der Anfang',
  war: 'war und hatte',
  dat: 'Dativ: mit, bei, zu',
  wo: 'Wo? Wohin?',
  pron: 'mich, mir, ihn, ihm',
  komp: 'groß, größer, am größten',
  weil: 'weil, dass, wenn',
  adj1: 'ein neuer Tisch',
  refl1: 'sich freuen, sich waschen',
  kurz: 'Kurze Nachrichten',
  praes: 'Präsens',
  kasus: 'Відмінки й артиклі',
  modal: 'Модальні дієслова',
  perf: 'Perfekt: haben чи sein',
  prat: 'Präteritum',
  praep: 'Прийменники',
  neben: 'Підрядні речення',
  konn: 'Сполучники',
  refl: 'Зворотні дієслова',
  inf: 'Інфінітив із zu',
  zeit: 'Часові сполучники',
  vprep: 'Дієслова з прийменником',
  adj: 'Закінчення прикметників',
  rel: 'Відносні речення',
  k2: 'Konjunktiv II',
  pass: 'Passiv',
  brief: 'Лист на іспиті',
  gg: 'Основний закон і права',
  wahl: 'Вибори',
  org: 'Органи влади',
  fed: 'Федералізм і земля',
  ns: 'Час нацизму',
  ddr: 'НДР і обʼєднання',
  jued: 'Єврейське життя',
  eu: 'Європа',
  all: 'Побут і право',
  bw: 'Баден-Вюртемберг',
  plusq: 'Plusquamperfekt',
  neben2: 'Підрядні речення B2',
  gen: 'Genitiv',
  rel2: 'Відносні речення B2',
  zweit: 'Zweiteilige Konnektoren',
  pass2: 'Пасив: усі часи',
  k2v: 'Konjunktiv II: Vergangenheit',
  vprep2: 'Дієслова з прийменником B2',
  nvv: 'Nomen-Verb-Verbindungen',
  passers: 'Заміна пасиву',
  nom: 'Номінальний стиль',
  part: 'Дієприкметник як означення',
  k1: 'Konjunktiv I',
  modsub: 'Модальні: припущення',
  beruf: 'Мова на роботі',
  'c-gg': 'Основний закон',
  'c-re': 'Права і свободи',
  'c-wa': 'Вибори',
  'c-de': 'Демократія і партії',
  'c-fe': 'Федеративний устрій',
  'c-st': 'Держава, право, суди',
  'c-hi': 'Історія і географія',
  'c-bi': 'Освіта, сімʼя, релігія',
  'c-ar': 'Робота й соціальна система',
  'c-bw': 'Баден-Вюртемберг',
};

// notes for topics whose name is German in every language
const GLOSS = {
  sein: 'Бути і мати',
  verb1: 'Дієслова: ich wohne, du wohnst',
  frage: 'Питання',
  zahl: 'Числа і час',
  artikel: 'Рід і артикль',
  plural: 'Множина',
  akk: 'Знахідний відмінок: кого? що?',
  kein: 'Заперечення',
  poss: 'Мій, твій, його',
  trenn: 'Відокремлювані дієслова',
  modal1: 'Модальні дієслова: перші кроки',
  imp: 'Наказова форма',
  wann: 'Коли? Прийменники часу',
  perf1: 'Минулий час: початок',
  war: 'Був і мав',
  dat: 'Давальний відмінок із прийменниками',
  wo: 'Де і куди',
  pron: 'Мене, мені, його, йому',
  komp: 'Порівняння',
  weil: 'Бо, що, якщо',
  adj1: 'Прикметник перед іменником',
  refl1: 'Зворотні дієслова: перші кроки',
  kurz: 'SMS, лист, формуляр',
  praes: 'Теперішній час',
  prat: 'Минулий час у розповіді',
  k2: 'Умовний спосіб і ввічливість',
  pass: 'Пасивний стан',
  plusq: 'Передминулий час',
  gen: 'Родовий відмінок',
  zweit: 'Двочастинні сполучники',
  k2v: 'Нереальне минуле',
  nvv: 'Сталі сполучення іменника з дієсловом',
  k1: 'Непряма мова',
};

/** Sections of the official question catalogue and the topics inside them. */
const CATALOG = [
  { n: 'Держава і право', t: ['c-gg', 'c-re', 'c-wa', 'c-de', 'c-fe', 'c-st'] },
  { n: 'Історія й суспільство', t: ['c-hi', 'c-bi', 'c-ar'] },
  { n: 'Твоя земля', t: ['c-bw'] },
];

/** Category name in the BAMF data -> topic id used in the app. */
const CAT_TOPIC = {
  Constitution: 'c-gg',
  'Rights & Freedoms': 'c-re',
  'Assembly & Protests': 'c-re',
  Elections: 'c-wa',
  'Democracy & Politics': 'c-de',
  'Federal System': 'c-fe',
  'Law & Governance': 'c-st',
  'History & Geography': 'c-hi',
  'Education & Religion': 'c-bi',
  'Economy & Employment': 'c-ar',
};

// Theory chapters in the same order as the steps.
const CHAPTERS = {
  a1: [
    ['laut', 'sein', 'verb1', 'frage', 'zahl'],
    ['artikel', 'plural', 'akk', 'kein', 'poss'],
    ['trenn', 'modal1', 'imp', 'wann'],
    ['perf1', 'war', 'dat', 'wo', 'pron'],
    ['komp', 'weil', 'adj1', 'refl1'],
    ['kurz'],
  ],
  b1: [
    ['praes', 'kasus', 'modal', 'perfekt', 'verbs', 'praet'],
    ['praep', 'satz', 'konn'],
    ['inf', 'zeit', 'vprep', 'adj'],
    ['rel', 'k2', 'passiv'],
    ['brief'],
  ],
  lid: [
    ['gg', 'wahl', 'org', 'fed'],
    ['ns', 'ddr', 'jued'],
    ['eu', 'all', 'bw'],
  ],
  b2: [
    ['verbs', 'plusq', 'neben2', 'gen', 'rel2'],
    ['zweit', 'passiv2', 'k2v', 'vprep2'],
    ['nvv', 'passers', 'nom', 'part'],
    ['k1', 'modsub'],
    ['beruf'],
  ],
};

/** Topic of the official catalogue -> theory chapter that explains it. */
const CAT_CHAPTER = {
  'c-gg': 'gg',
  'c-re': 'gg',
  'c-wa': 'wahl',
  'c-de': 'wahl',
  'c-fe': 'fed',
  'c-st': 'org',
  'c-bi': 'all',
  'c-ar': 'all',
  'c-bw': 'bw',
  'c-hi': 'ddr',
};
