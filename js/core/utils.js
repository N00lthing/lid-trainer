/**
 * Small helpers without any knowledge of the app.
 * The app has no framework and no bundler: the scripts are loaded in the order of index.html and share one global scope,
 * so every top-level name must be unique across all files in js/ (tools/check.js verifies this).
 */

/** Shortcut for document.getElementById. */
const $ = (id) => document.getElementById(id);

/** Escapes a value for use inside HTML text or attributes. Everything typed by the learner must go through this. */
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

/** Escapes a lesson text and turns **bold** into <b>. */
const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/** Removes the ** markers, for searching in lesson texts. */
const plain = (s) => String(s ?? '').replace(/\*\*/g, '');

/**
 * djb2 string hash (xor variant) in base 36. Task ids and translation keys depend on it: changing it would lose saved progress.
 */
const hash = (s) => {
  let h = 5381;
  for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return h.toString(36);
};

/** Returns a shuffled copy (Fisher-Yates). */
const shuf = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** DAY: one day in ms. INT: days until a corrected mistake is asked again. */
const DAY = 864e5,
  INT = [1, 3, 7];

/** Local date as YYYY-MM-DD, the key of the activity calendar P.days. */
const dkey = (t = Date.now()) => {
  const d = new Date(t);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
const daysAgo = (n) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return +d;
}; // noon, so clock changes don't shift a day

/** End of today in ms. Everything due before it counts as due today. */
const eod = () => {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return +d;
};

/** Reads JSON from localStorage; returns the default when it is missing or damaged. */
const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch (e) {
    return d;
  }
};
