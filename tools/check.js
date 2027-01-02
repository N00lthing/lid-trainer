/**
 * Content and release checks: `npm run check`. Prints every problem and ends with an error code when there is one.
 *
 * Covered: interface translations, lessons and theory in all three languages, complete tasks, the dictionary with its
 * pictures and clips, unique names in the shared script scope, and generated files that are up to date.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const build = require('./build.js');

process.chdir(path.join(__dirname, '..'));

const CYRILLIC = /[а-яіїєґ]/i;
const read = (file) => fs.readFileSync(file, 'utf8');
const isTranslated = (texts) => texts.every((text) => text && !CYRILLIC.test(text));

let problems = 0;
function report(message) {
  problems++;
  console.log('✗ ' + message);
}

/* ---------- load the data the way the browser does ---------- */

const scripts = [...read('index.html').matchAll(/<script src="([^"?]+)/g)].map((match) => match[1]);
const appScripts = scripts.filter((file) => file.startsWith('js/'));

const data = { console };
data.window = data;
vm.createContext(data);
for (const file of scripts.filter((file) => /^(data|js\/i18n|js\/content)\//.test(file)))
  vm.runInContext(read(file), data, file);

/** Top-level constants of the app are not properties of window, so they are read by name. */
const constant = (name) => vm.runInContext(name, data);
const UI = constant('UI');

/** The hash used as translation key, see hash() in js/core/utils.js. */
function hash(text) {
  let h = 5381;
  for (const char of text) h = ((h * 33) ^ char.charCodeAt(0)) >>> 0;
  return h.toString(36);
}

/** Walks through lesson data and reports Ukrainian texts that have no English and German version beside them. */
function checkTexts(value, where) {
  if (typeof value === 'string') {
    if (CYRILLIC.test(value)) report(`${where}, text without translation: ${value}`);
    return;
  }
  if (!value || typeof value !== 'object') return;
  if (!Array.isArray(value)) {
    for (const key in value) checkTexts(value[key], where);
    return;
  }
  if ((value[0] === 'ex' || value[0] === 'say') && Array.isArray(value[1])) {
    // examples and ready phrases: [German, Ukrainian, English]
    for (const example of value[1])
      if (
        example.length !== 3 ||
        CYRILLIC.test(example[0]) ||
        !CYRILLIC.test(example[1]) ||
        !isTranslated([example[2]])
      )
        report(`${where}, phrase: ${example[0]}`);
    return;
  }
  if (typeof value[0] === 'string' && CYRILLIC.test(value[0])) {
    if (value.length !== 3 || !isTranslated(value.slice(1))) report(`${where}: ${value[0]}`);
    return;
  }
  value.forEach((item) => checkTexts(item, where));
}

/* ---------- interface ---------- */

function checkInterfaceTexts() {
  // texts that are put together in the code or are the same in every language
  const exceptions = new Set(['Українська', ' днів', ' поспіль', 'Лише ']);
  for (const file of appScripts.filter((file) => !file.startsWith('js/i18n/'))) {
    const code = read(file)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/([;\]}, ])\/\/ .*$/gm, '$1')
      .replace(/^const UNITS = \{[\s\S]*?^\};/m, '');
    for (const [, single, double] of code.matchAll(/'([^'\n]*)'|"([^"\n]*)"/g)) {
      const text = single ?? double;
      // HTML and template pieces are not texts; [ua, en, de] lines are checked in checkHomeScreen()
      if (!CYRILLIC.test(text) || /[<$]/.test(text) || UI[text] || exceptions.has(text)) continue;
      if (file === 'js/content/greetings.js') continue;
      // Prettier uses double quotes only around an apostrophe, any other pair belongs to HTML
      if (double && !double.includes("'")) continue;
      report(`${file}: no translation for "${text}"`);
    }
  }
  for (const text in UI) if (!isTranslated(UI[text])) report('bad translation: ' + text);
}

function checkHomeScreen() {
  const checkLine = (line) => {
    const placeholders = new Set(line.map((text) => text.includes('{0}')));
    if (line.length !== 3 || !CYRILLIC.test(line[0]) || !isTranslated(line.slice(1)) || placeholders.size > 1)
      report('home screen, line: ' + line[0]);
  };
  for (const greetings of Object.values(constant('GREET'))) for (const [, line] of greetings) if (line) checkLine(line);
  for (const lines of Object.values(constant('LINES'))) lines.forEach(checkLine);
}

/** All scripts share one scope in the browser: the same name twice stops the whole app. */
function checkSharedScope() {
  try {
    new vm.Script(appScripts.map(read).join('\n;'));
  } catch (error) {
    report('scripts together: ' + error.message);
  }
}

/* ---------- lessons ---------- */

/** Task format: see the head of data/tasks/data-b1.js. */
function checkTasks() {
  const isComplete = ([, , , options, , , , reasons]) =>
    options.length === 4 && new Set(options).size === 4 && reasons.length === 3 && reasons.every(Boolean);

  for (const level in data.LEVELS) {
    const seen = new Set();
    for (const task of data.LEVELS[level].q) {
      const [, question, translation, , why, rule, examples, reasons, , isNew] = task;
      if (seen.has(question)) report(`${level}, task twice: ${question}`);
      seen.add(question);

      // the first tasks of B1 and B2 keep their translations in data/i18n.js, all others carry them in the task
      if (level === 'a1' || isNew) {
        checkTexts([translation], level);
        checkTexts([why], level);
        checkTexts([rule], level);
        checkTexts(['ex', examples], level);
        reasons.forEach((reason) => checkTexts([reason], level));
        if (!isComplete(task)) report(`${level}, incomplete task: ${question}`);
      }
      if (level === 'a1' && (question.split('___').length > 2 || (!isNew && !question.includes('___'))))
        report(`${level}, a task needs exactly one gap: ${question}`);
    }
  }

  for (const language of ['en', 'de'])
    for (const level of ['b1', 'b2']) {
      const missing = data.LEVELS[level].q.flatMap(([, , translation, , why, rule, , reasons, formula]) =>
        [language === 'de' ? '' : translation, why, rule, formula, ...(reasons || [])].filter(
          (text) => typeof text === 'string' && CYRILLIC.test(text) && !data.TR[language][hash(text)],
        ),
      );
      if (missing.length)
        report(`${language} ${level}: ${missing.length} lesson texts without translation, for example: ${missing[0]}`);
    }
}

function checkTheory() {
  for (const course in data.TH)
    for (const chapter of data.TH[course])
      JSON.stringify(chapter, (key, value) => {
        // positions 0 and 1 are the Ukrainian text or a translation of an example
        if (typeof value === 'string' && CYRILLIC.test(value) && key !== '0' && key !== '1' && !UI[value])
          report(`theory ${course}/${chapter.id}: ${value}`);
        return value;
      });
}

/** Every topic is compared with the learner's own language. */
function checkComparisons() {
  for (const level in data.LEVELS)
    for (const topic of Object.keys(data.LEVELS[level].topics))
      if (!data.logicOf(topic)) report('no language comparison for topic ' + topic);
  for (const topic in data.LOGIC) {
    const { v: kind, t: text, ex: examples } = data.LOGIC[topic];
    checkTexts(text, 'comparison ' + topic);
    checkTexts(['ex', examples], 'comparison ' + topic);
    if (!['same', 'part', 'diff'].includes(kind)) report(`comparison ${topic}: unknown kind`);
  }
}

function checkLebenInDeutschland() {
  const shortOk = data.LID.s.every((question) => question.length >= 8 && question.slice(5).every(Boolean));
  const officialOk = data.LID.o.every(
    (question) => question.qu && question.qe && question.e && question.ee && question.ed,
  );
  if (!shortOk || !officialOk) report('LiD: missing translation');
}

/* ---------- words ---------- */

function checkVocabulary() {
  const topics = data.VOCAB.a1.topics;
  for (const id in topics) {
    const { n: name, th: theory, verbs, nouns } = topics[id];
    for (const text of [name, ...theory, ...(verbs || nouns).flatMap((line) => line.split('|'))])
      if (CYRILLIC.test(text) && !['en', 'de'].every((language) => data.TR[language][hash(text)]))
        report('a1 words, no translation: ' + text);
  }
}

/** Line formats: see the head of data/words/words.js. */
function checkDictionary() {
  const levels = {};
  for (const level in data.WORD_META)
    for (const entry of data.WORD_META[level].split(';')) {
      const [word, pictures] = entry.split('=');
      if (levels[word]) report('level given twice: ' + word);
      levels[word] = level;
      for (const name of (pictures || '').split(' '))
        if (name && !data.PICS[name]) report(`no picture ${name} for ${word}`);
    }

  const seen = new Set();
  for (const line of data.WORDS.trim().split('\n')) {
    const parts = line.split('|');
    const count = parts.length;
    if (line[0] === '#') {
      if (count !== 5 || parts.some((part) => !part)) report('words, set: ' + line);
      continue;
    }
    const word = parts[0].replace('·', '');
    // the plural of a noun (9 parts) may be missing
    if (![8, 9, 12].includes(count) || parts.some((part, i) => !part && !(count === 9 && i === 1)))
      report('words, incomplete line: ' + line);
    if (seen.has(word)) report('word twice: ' + word);
    seen.add(word);
    if (!levels[word]) report('word without a level: ' + word);

    // counted from the end: 7 UA, 6 EN, 5 German meaning, 4 example, 3 UA, 2 EN, 1 pictures
    const ukrainian = [count - 7, count - 3];
    const other = [count - 6, count - 5, count - 4, count - 2];
    if (ukrainian.some((i) => !CYRILLIC.test(parts[i])) || other.some((i) => CYRILLIC.test(parts[i])))
      report('words, languages mixed up: ' + line);
    for (const name of parts[count - 1].split(' ')) if (!data.PICS[name]) report(`no picture ${name} for ${word}`);
  }
}

function checkMemes() {
  const known = new Set(
    Object.values(data.WORD_META).flatMap((list) => list.split(';').map((entry) => entry.split('=')[0])),
  );
  for (const word in data.MEME_LINES)
    if (!known.has(word) || data.MEME_LINES[word].length !== 3) report('memes, not in the dictionary: ' + word);

  for (const pack in data.MEMES)
    for (const [word, ...phrase] of data.MEMES[pack].w) {
      const [german, ukrainian, english] = phrase;
      if (phrase.length !== 3 || !isTranslated([german, english]) || !CYRILLIC.test(ukrainian))
        report('memes, phrase: ' + word);
      const own = data.MEME_WORDS[word];
      if (!own) continue;
      const complete =
        own.tr.length === 3 &&
        CYRILLIC.test(own.tr[0]) &&
        isTranslated(own.tr.slice(1)) &&
        own.ex &&
        own.et.length === 2;
      if (!complete || !data.PICS[own.pic]) report('memes, incomplete word: ' + word);
    }

  for (const word in data.CLIPS)
    if (!fs.existsSync(`assets/clips/${data.CLIPS[word][0]}.webp`)) report('missing clip: ' + data.CLIPS[word][0]);
}

/** Format: see the head of data/phrases/phrases.js. */
function checkPhrases() {
  const ids = new Set();
  for (const group of data.PHRASES) {
    if (!CYRILLIC.test(group.tr[0]) || !isTranslated([group.n, group.tr[1]])) report('phrases, group: ' + group.id);
    for (const phrase of group.p) {
      if (ids.has(phrase.id)) report('phrase twice: ' + phrase.id);
      ids.add(phrase.id);
      for (const field of ['m', 'h', 's']) {
        const texts = phrase[field];
        if (texts.length !== 3 || !CYRILLIC.test(texts[0]) || !isTranslated(texts.slice(1)))
          report(`phrase ${phrase.id}, languages of "${field}"`);
      }
      if (phrase.et.length !== 2 || !CYRILLIC.test(phrase.et[0]) || !isTranslated([phrase.et[1], phrase.de, phrase.ex]))
        report(`phrase ${phrase.id}, example`);
      const [sentence, ...options] = phrase.g.split('|');
      if (sentence.split('___').length !== 2 || options.length !== 4 || new Set(options).size !== 4)
        report(`phrase ${phrase.id}, gap task`);
      if (!['f', 'n', 'i'].includes(phrase.r)) report(`phrase ${phrase.id}, register`);
    }
  }
}

/* ---------- release ---------- */

function checkFiles() {
  for (const file of scripts) if (!fs.existsSync(file)) report('index.html loads a missing file: ' + file);
  const loaded = new Set(scripts);
  const listScripts = (folder) =>
    fs
      .readdirSync(folder, { withFileTypes: true })
      .flatMap((entry) => (entry.isDirectory() ? listScripts(`${folder}/${entry.name}`) : [`${folder}/${entry.name}`]));
  for (const file of [...listScripts('js'), ...listScripts('data')])
    if (!loaded.has(file)) report('not loaded by index.html: ' + file);
  for (const file of build.outdated()) report(`${file} is out of date, phones would refuse the update: npm run build`);
}

checkInterfaceTexts();
checkHomeScreen();
checkSharedScope();
checkTasks();
checkTheory();
checkComparisons();
checkTexts(data.PREP, 'exam preparation');
checkTexts(data.TOOLS, 'useful services');
checkLebenInDeutschland();
checkVocabulary();
checkDictionary();
checkMemes();

/** Format: see the head of data/job/job.js. */
function checkJob() {
  const line = ([de, ua, en, ...rest], where) => {
    if (rest.length || !CYRILLIC.test(ua) || !isTranslated([de, en])) report('job, phrase: ' + where);
  };
  for (const topic of data.JOB) {
    for (const field of ['sub', 'p', 'tip', 'warn', 'r']) checkTexts([topic[field]], `job ${topic.id}, ${field}`);
    if (!CYRILLIC.test(topic.tr[0]) || !isTranslated([topic.n, topic.tr[1]])) report('job, name: ' + topic.id);
    for (const phrase of [...topic.f, ...topic.a]) line(phrase, phrase[0]);
    for (const [de, ua, en, plan, ...sample] of topic.i) {
      line([de, ua, en], de);
      checkTexts([plan], 'job, plan: ' + de);
      line(sample, 'answer to ' + de);
    }
    for (const [de, ua, en, options, why] of topic.q) {
      line([de, ua, en], de);
      checkTexts([why], 'job, reason: ' + de);
      const list = options.split('|');
      if (list.length !== 4 || new Set(list).size !== 4 || !isTranslated(list)) report('job, options: ' + de);
    }
  }
}

/** Format: see the heads of data/job/tracks.js and data/job/ai.js. */
function checkTracks() {
  const { JOB_ITEMS, JOB_LINKS, JOB_STAGES, JOB_TRACKS, JOB_AI } = data;
  const used = new Set();
  const text = (value, where) => {
    if (!Array.isArray(value) || value.length !== 3 || !isTranslated(value.slice(1)))
      report('job field, text: ' + where);
  };
  const link = ([name, about, url], where) => {
    text(name, where);
    text(about, where);
    if (!/^https:\/\/[^\s]+$/.test(url)) report('job field, address: ' + where);
  };
  for (const id in JOB_ITEMS) {
    text(JOB_ITEMS[id], id);
    if (!CYRILLIC.test(JOB_ITEMS[id][0])) report('job field, point without Ukrainian: ' + id);
  }
  for (const id in JOB_LINKS) link(JOB_LINKS[id], id);
  for (const track of JOB_TRACKS) {
    if (!/^[a-z]+$/.test(track.id)) report('job field, id: ' + track.id);
    for (const field of ['n', 's', 'p']) text(track[field], `${track.id}, ${field}`);
    if (track.g.length !== JOB_STAGES.length) report('job field, number of stages: ' + track.id);
    const own = JOB_STAGES.flatMap((stage, i) => [stage, track.g[i]]).flatMap((x) => [...(x.m || []), ...(x.b || [])]);
    if (new Set(own).size !== own.length) report('job field, the same point twice: ' + track.id);
    checkTexts(['say', track.q], 'job field, questions: ' + track.id);
  }
  for (const part of [...JOB_STAGES, ...JOB_TRACKS.flatMap((track) => track.g)]) {
    for (const id of [...(part.m || []), ...(part.b || [])]) {
      used.add(id);
      if (!JOB_ITEMS[id]) report('job field, unknown point: ' + id);
    }
    for (const id of part.l || []) if (!JOB_LINKS[id]) report('job field, unknown link: ' + id);
    checkTexts(['say', part.say || []], 'job field, phrases');
  }
  for (const id in JOB_ITEMS) if (!used.has(id)) report('job field, point is not used: ' + id);
  const ids = Object.keys(JOB_ITEMS);
  for (const step of JOB_AI) {
    for (const field of ['n', 's']) text(step[field], `AI guide ${step.id}, ${field}`);
    checkTexts(step.b, 'AI guide ' + step.id);
    for (const [prompt, about] of step.q || []) {
      if (CYRILLIC.test(prompt)) report('AI guide, prompt is not German: ' + step.id);
      text(about, 'AI guide, prompt of ' + step.id);
    }
    for (const [id, point] of step.c) {
      ids.push(id);
      text(point, id);
    }
    for (const page of step.l || []) link(page, 'AI guide ' + step.id);
  }
  if (new Set(ids).size !== ids.length) report('job field, two points share an id');
}
checkPhrases();
checkJob();
checkTracks();
checkFiles();

console.log(
  problems
    ? `${problems} problems`
    : `All good: version ${build.version()}, ${Object.keys(UI).length} interface texts, ${scripts.length} scripts`,
);
process.exitCode = problems ? 1 : 0;
