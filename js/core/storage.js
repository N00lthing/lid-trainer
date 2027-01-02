/** Saved progress. The whole state of a learner is one object, P, kept in localStorage under one key. */

/** Never rename: existing learners would lose their progress. */
const KEY = 'deutsch-trainer-1';

/** Empty progress. New fields must be added here, so that older saved copies get a default. */
const blank = () => ({
  v: 1, // version of the format
  q: {}, // answers by task id, see mark() in progress.js
  days: {}, // answers per day, key YYYY-MM-DD
  read: {}, // theory chapters that were read
  ach: {}, // achievements: id -> time
  steps: {}, // finished steps: course-step -> time
  did: {}, // accepted real-life challenges
  ex: {}, // last test result per course: {g right, n all, t time}
  c: 'a1', // current course
  lang: 'ua', // interface language
  mode: 'auto', // theme: 'auto', 'light' or 'dark'
  rm: 'all', // filter on the mistakes screen
  pos: 0, // position in the official catalogue
  fix: 0, // number of corrected mistakes
  best: 0, // longest streak
  fact: 0, // offset of the fact of the day
  sound: 1, // sounds on or off
  w: {}, // words on cards, see js/words/word-progress.js
  my: [], // the learner's own words
  wf: [], // word folders
  wp: {}, // own pictures and notes for words
  wo: {}, // options of the word cards
  wc: {}, // word levels that were added as a whole
  ph: {}, // phrases, see js/phrases/phrases.js
  reps: 0, // word repetitions in total
  dn: {}, // passed topics, they stay passed
  lv: [], // levels to show, empty = all
  jb: 0, // the level "Jobsuche" was offered
  lvd: 0, // the levels have been chosen
  jt: '', // field of work chosen in "Jobsuche", id from JOB_TRACKS, '' = none
  jk: {}, // ticked points of its checklists: id -> 1
  gd: 0, // the guided tour was seen or declined
});

/** The progress of the learner. Change it directly, then call save(). */
let P = { ...blank(), ...read(KEY, {}) };
if (!KS.includes(P.c)) P.c = 'a1';

/** How often saving has failed, so that the warning is shown only once. */
let fails = 0;

/** Writes P to localStorage. Private mode or a full storage only shows a warning, the app goes on. */
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(P));
  } catch (e) {
    if (!fails++) toast(t('Не вдалося зберегти прогрес у цьому браузері'), 'x');
  }
};
