/** Fun facts and study tips for the home screen, and short words of praise. */

// Every fact needs a source.
// facts and tips in turn: [group, title, text, link]
const FACTS = [
  [
    'Побут',
    'У Німеччині печуть понад 3000 видів хліба.',
    'З 2014 року хлібна культура є в переліку нематеріальної спадщини країни.',
  ], // brotinstitut.de, Fakten zum Welttag des Brotes 2022
  [
    'Порада',
    'Спершу відповідай сам, а вже потім дивись переклад.',
    'Згадувати важче, ніж читати, але так слова тримаються в памʼяті довше.',
  ], // Dunlosky, Strengthening the Student Toolbox: practice testing
  [
    'Мова',
    'Слова на -ung, -heit, -keit і -schaft завжди мають артикль die.',
    'А зменшені на -chen і -lein завжди das: das Mädchen, das Brötchen.',
  ], // suffix rule of German grammar; -ung as a suffix (not der Sprung)
  ['Мова', 'Літера ß довго не мала офіційної великої форми.', 'Велику ẞ додали до правил правопису лише у 2017 році.'], // rechtschreibrat.com, press release 2017-06-29
  [
    'Життя',
    'Захворів увечері, але це не загрожує життю? Дзвони 116117.',
    'Це черговий лікар, коли практики зачинені. Якщо є загроза життю, одразу 112.',
    'https://www.116117.de/',
  ], // 116117.de
  [
    'Порада',
    'Краще 10 хвилин щодня, ніж годину раз на тиждень.',
    'Коли повторення розкладені на кілька днів, матеріал запамʼятовується надовше.',
  ], // Dunlosky: distributed practice
  [
    'Держава',
    'Конституція Німеччини зветься Grundgesetz, а не Verfassung.',
    'У 1949 році її вважали тимчасовою. Вона діє досі.',
  ], // bpb.de/39014
  [
    'Життя',
    'Потяг спізнився на годину? Можна повернути частину грошей.',
    'Від 60 хвилин запізнення повертають 25 % ціни разового квитка, від 120 хвилин 50 %.',
    'https://www.bahn.de/faq/welche-entschaedigung-erhalte-ich-wenn-mein-zug-verspaetet-am-zielbahnhof-ankommt',
  ], // bahn.de
  [
    'Порада',
    'Не розумієш речення? Виділи його і відкрий у DeepL.',
    'Розширення для браузера і застосунок для телефона є в налаштуваннях.',
    '#settings',
  ],
  [
    'Порада',
    'Не розчув? Скажи: «Könnten Sie das bitte wiederholen?»',
    'Це ввічливо, і співрозмовник зазвичай повторює повільніше.',
  ],
  [
    'Порада',
    'Для B2 Beruf є безкоштовний онлайн-курс.',
    'Його зробили народні університети, Volkshochschulen. Потрібна лише реєстрація.',
    'https://www.vhs-lernportal.de/',
  ], // vhs-lernportal.de; grundbildung-wirkt.de says it is free
];

/** Shown in turn after a right answer. */
const PRAISE = ['Prima!', 'Super!', 'Чудово!', 'Genau!', 'Klasse!', 'Молодець!', 'Stimmt!', 'Так тримати!'];
