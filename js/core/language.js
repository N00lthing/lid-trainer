/** Interface language and translation helpers. */

/** [code used in the app, name shown to the learner, code for the browser] */
const LANGS = [
  ['ua', 'Українська', 'uk'],
  ['en', 'English', 'en'],
  ['de', 'Deutsch', 'de'],
];

/** Index of the current language in [Ukrainian, English, German] arrays. */
const li = () => (P.lang === 'en' ? 1 : P.lang === 'de' ? 2 : 0);

/**
 * Translates a text. Accepts [ua, en, de] or a Ukrainian string, which is looked up in UI and then in the lesson
 * translations.
 */
function T(s) {
  if (Array.isArray(s)) return s[li()] ?? '';
  if (!s || P.lang === 'ua' || !/[а-яіїєґ]/i.test(s)) return s;
  const u = UI[s];
  return u ? u[li() - 1] : (window.TR[P.lang][hash(s)] ?? s);
}

/** Translates an interface text and fills in {0}, {1} … */
const t = (s, ...a) => T(s).replace(/\{(\d)\}/g, (_, i) => a[i]);

// Topic names are always German, because that is how a lesson or an exam calls them; the translation goes into a small note under the name.
const DE = (s) =>
  Array.isArray(s) ? s[2] : /[а-яіїєґ]/i.test(s || '') ? (UI[s]?.[1] ?? window.TR.de[hash(s)] ?? s) : s;

/** Translation for the small note under a German name, or '' when it would only repeat the name. */
function noteTo(n, tr) {
  if (P.lang === 'de' || !tr) return '';
  const bare = (x) => x.replace(/^(das|der|die) /i, '').toLowerCase();
  return bare(tr) === bare(n) ? '' : tr;
}

/** Counted nouns: three Ukrainian plural forms, then English and German singular and plural. */
const UNITS = {
  task: ['завдання', 'завдання', 'завдань', 'task', 'tasks', 'Aufgabe', 'Aufgaben'],
  question: ['питання', 'питання', 'питань', 'question', 'questions', 'Frage', 'Fragen'],
  mistake: ['помилка', 'помилки', 'помилок', 'mistake', 'mistakes', 'Fehler', 'Fehler'],
  day: ['день', 'дні', 'днів', 'day', 'days', 'Tag', 'Tage'],
  topic: ['тема', 'теми', 'тем', 'topic', 'topics', 'Thema', 'Themen'],
  table: ['таблиця', 'таблиці', 'таблиць', 'table', 'tables', 'Tabelle', 'Tabellen'],
  card: ['картка', 'картки', 'карток', 'card', 'cards', 'Karte', 'Karten'],
  word: ['слово', 'слова', 'слів', 'word', 'words', 'Wort', 'Wörter'],
  point: ['пункт', 'пункти', 'пунктів', 'point', 'points', 'Punkt', 'Punkte'],
  min: ['хвилина', 'хвилини', 'хвилин', 'minute', 'minutes', 'Minute', 'Minuten'],
};

/** A number with its noun in the right plural form: pl(5, 'task') -> "5 завдань". */
function pl(n, u) {
  const w = UNITS[u],
    d = n % 10,
    h = n % 100;
  return (
    n +
    ' ' +
    (P.lang === 'ua'
      ? d === 1 && h !== 11
        ? w[0]
        : d >= 2 && d <= 4 && (h < 12 || h > 14)
          ? w[1]
          : w[2]
      : w[(P.lang === 'en' ? 3 : 5) + (n === 1 ? 0 : 1)])
  );
}
