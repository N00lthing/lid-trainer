/**
 * Service worker: the app opens at once from its saved copy and works without a connection.
 *
 * - The saved copy always comes first. A new version is downloaded in the background and used from the next opening
 *   (see js/app/boot.js).
 * - A version goes into use only when every file has arrived and its fingerprint is right, so old and new never mix.
 * - Files that did not change, or only moved to another folder, are taken from the version before.
 *
 * Release: `npm run release` raises VERSION and rewrites the generated block below. Never edit that block by hand.
 */
const VERSION = 37;
const CACHE = 'trainer-v' + VERSION;
const CLIP_CACHE = 'clips';

/* generated:start (tools/build.js) */
// prettier-ignore
const PRECACHE = {
  "./": "45044e11d49bd8f8",
  "deutsch/": "60be062d9ff12b3d",
  "app.css": "210b9165dfe4b486",
  "manifest.webmanifest": "adda37fd17445385",
  "manifest-light.webmanifest": "93970ccddc67eb5d",
  "manifest-dark.webmanifest": "78b6ecdf2aa20b1b",
  "deutsch/manifest.webmanifest": "3eca889cda5bdee7",
  "deutsch/manifest-light.webmanifest": "35585c8dc905e173",
  "deutsch/manifest-dark.webmanifest": "913767d9d723a16b",
  "js/app/actions.js": "a9ec0ea636f7d5d7",
  "js/app/boot.js": "05d6dcfa910bf048",
  "js/app/events.js": "7a880da0074c8850",
  "js/app/guide.js": "ccdb4d57e015904f",
  "js/app/launch.js": "390d601cc1630dcd",
  "js/app/motion.js": "0a7d8a5a8217e3ff",
  "js/app/router.js": "d842d9048ee6d606",
  "js/app/setup.js": "7dec5181e57c4ae3",
  "js/app/shell.js": "b2504674aaec4ab2",
  "js/app/transitions.js": "3c18144685f62cd7",
  "js/content/achievements.js": "220d7d6b637b8ee2",
  "js/content/advice.js": "d1962bd8cb64b9e0",
  "js/content/courses.js": "4792e8db12fc5034",
  "js/content/facts.js": "1b7802d23e026608",
  "js/content/greetings.js": "2b1d11ddc6a423d5",
  "js/core/language.js": "83324a107035595e",
  "js/core/legacy-import.js": "1d3dc7e7171fbbe0",
  "js/core/progress.js": "688e88787ec47046",
  "js/core/sound.js": "8646fa653675ad49",
  "js/core/storage.js": "a9ae9541abb512d8",
  "js/core/tasks.js": "b07d8cf64e28d879",
  "js/core/ui-kit.js": "a1060454f3eb5ed8",
  "js/core/utils.js": "e916f4c8e4af606b",
  "js/i18n/ui-texts.js": "7abd0493213b63e5",
  "js/phrases/phrases.js": "7a596e0fa9ad1a45",
  "js/phrases/practice.js": "d3b1a4b33b0842bc",
  "js/session/session.js": "e1e23dab243134bd",
  "js/views/course.js": "36f3d03467f8c53f",
  "js/views/home.js": "f79fd17c752170d2",
  "js/views/interview.js": "4ec3c4aed29c4150",
  "js/views/mistakes.js": "0cfd911daed1020b",
  "js/views/official-questions.js": "24e6586b498c92b0",
  "js/views/profile.js": "c1a5de9018b05127",
  "js/views/reference.js": "e910ce085259161b",
  "js/views/route-map.js": "71ca2e4a5989e375",
  "js/views/search.js": "4b906d7648bba187",
  "js/views/shared.js": "df0f5bcb9aa92dfb",
  "js/views/step.js": "7d7ca4fd9f7ff3a9",
  "js/views/theory.js": "9a0f1b35ec7f410d",
  "js/views/tracks.js": "d53518641f173844",
  "js/words/actions.js": "8634606c6b14b63c",
  "js/words/components.js": "fbb9c3334b997a1a",
  "js/words/crossword.js": "a28335303ebca9df",
  "js/words/dictionary-data.js": "3d54907c9798b681",
  "js/words/dictionary.js": "df9ce9157224ca45",
  "js/words/exercises.js": "6f7574aa5c6ce336",
  "js/words/flashcards.js": "262ad1255308bd18",
  "js/words/import-export.js": "3b9299cd4c4cadc2",
  "js/words/listening.js": "ce5032b33c5889c4",
  "js/words/reading.js": "00b916cad2034efa",
  "js/words/sets.js": "d7aae4deb48650d2",
  "js/words/speech.js": "0070f6836941b061",
  "js/words/statistics.js": "4bd1b280e113efac",
  "js/words/word-details.js": "271925e09c9b9330",
  "js/words/word-picker.js": "35d46a32f9d8d13b",
  "js/words/word-progress.js": "83c9e67ff382fd2d",
  "data/guides/about.js": "12f97a686a330160",
  "data/guides/prep.js": "a82454c0ece3bf4a",
  "data/guides/tools.js": "c14f29b31a1179b4",
  "data/i18n.js": "415d3fb978373e78",
  "data/job/ai.js": "92df420bb2270a13",
  "data/job/job.js": "f5d5d28e07c636e5",
  "data/job/prep.js": "f539ee37d4186b65",
  "data/job/tracks.js": "b5f7e891e0393309",
  "data/phrases/phrases.js": "d92e5232b6872847",
  "data/tasks/data-a1.js": "92d476e2f82d4e9a",
  "data/tasks/data-b1.js": "eed94d466120c4c5",
  "data/tasks/data-b2.js": "a5d8ca4fe11c762d",
  "data/tasks/extra-b1.js": "e75469606c1e9f0f",
  "data/tasks/lid.js": "21c24427a2fed370",
  "data/tasks/logic.js": "3692a13c79d5874c",
  "data/tasks/more-a1.js": "31f99fb768b8d1b2",
  "data/tasks/more-b1.js": "59eae087e4bfb895",
  "data/tasks/more-b2.js": "528d794a1f901cd7",
  "data/tasks/more.js": "ccf2846725d9768f",
  "data/theory/theory-a1.js": "aaf7576df0302643",
  "data/theory/theory-b1a.js": "6773dcfa255018a3",
  "data/theory/theory-b1b.js": "c5f5eba06b2763f0",
  "data/theory/theory-b2a.js": "d75ddeaac5c5c652",
  "data/theory/theory-b2b.js": "88e4eb172e629219",
  "data/theory/theory-lid.js": "6966d41bb1d4ffab",
  "data/theory/theory-verbs.js": "e06d0384f098ae45",
  "data/words/clips.js": "aa91bf867d53e1ec",
  "data/words/memes.js": "8a7979d6244d12dd",
  "data/words/pics.js": "a07650507c744c79",
  "data/words/vocab-a1.js": "6ce469b415632c73",
  "data/words/vocab-b1.js": "30236901ede66f73",
  "data/words/vocab-b2.js": "fcab99a723a7a543",
  "data/words/vocab.js": "54b41c03dc7d2d98",
  "data/words/word-meta.js": "4ac6c80bcedd5937",
  "data/words/words.js": "4cf803af65c15b6d",
  "icons/icon-180.png": "abed0a2f26708b48",
  "icons/icon-192.png": "3a93e1e2ef39a750",
  "icons/icon-512.png": "35d53c6b9660379a",
  "icons/icon.svg": "b277f0d18f1b4820",
  "assets/fonts/jost-cyrillic.woff2": "732ac61fdb7b964d",
  "assets/fonts/jost-latin-ext.woff2": "312ef2b80cefd8d6",
  "assets/fonts/jost-latin.woff2": "7726a5cd6f3c0e87",
  "assets/img/130.webp": "37805b3bc3f83bf6",
  "assets/img/176.webp": "4416538a5f076106",
  "assets/img/181.webp": "cbf30b9324a3b478",
  "assets/img/187.webp": "1f648ec213c271a1",
  "assets/img/209.webp": "26301be44e1ae4a5",
  "assets/img/21.webp": "26301be44e1ae4a5",
  "assets/img/216.webp": "8cb6ea62e20eff04",
  "assets/img/226.webp": "02ca5ca626a9e564",
  "assets/img/235.webp": "964fbbd1d9b15053",
  "assets/img/55.webp": "84bdfb203e16b02b",
  "assets/img/70.webp": "143814a458d74e78",
  "assets/img/BW-1.webp": "3f443f96bc7e9d09",
  "assets/img/BW-8.webp": "61e14a6d341ea0a2"
};
// prettier-ignore
const CLIPS = {
  "assets/clips/ehrlich.webp": "1b3247ef5b705fb9",
  "assets/clips/essen.webp": "0f2aadcc178a3edd",
  "assets/clips/fangen.webp": "6e5b18a7b68b6756",
  "assets/clips/langsam.webp": "d256fff9a18733e2",
  "assets/clips/rennen.webp": "565b3066afad888d",
  "assets/clips/tanzen.webp": "b46d172a6630b402",
  "assets/clips/ueberrascht.webp": "1382e6f20241e5af"
};
/* generated:end */

const FILES = Object.keys(PRECACHE);

/** A download that delivers nothing for this long is given up and tried again. */
const STALL_MS = 15000;
/** Attempts per file before the update is left for the next opening. */
const MAX_RETRIES = 4;
const PARALLEL_DOWNLOADS = 4;

/** Where the files are: here, or on the live site when tools/preview/sw.js runs this file at the older preview address. */
const BASE = self.LIVE || self.registration.scope;
const urlOf = (file) => new URL(file, BASE).href;
const findSaved = (cache, file) => cache.match(urlOf(file), { ignoreSearch: true });

/** Up to version 30 these folders lay in the site root. Pages of that version may still be open and ask for them. */
const currentPath = (path) => path.replace(/^(clips|img|fonts)\//, 'assets/$1/');
const formerPath = (path) => path.replace(/^assets\/(clips|img|fonts)\//, '$1/');

/** First 16 characters of the SHA-256 of a file, the same as in tools/build.js. */
async function fingerprint(buffer) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', buffer));
  return [...digest.slice(0, 8)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Is this the content that belongs to the current version? */
async function isCurrent(buffer, file) {
  if ((await fingerprint(buffer)) === PRECACHE[file]) return true;
  // The personal Android app changes the page and the styles on their way, so these are recognised by their version number.
  if (!['./', 'deutsch/', 'app.css'].includes(file)) return false;
  const mark = file === 'app.css' ? `/* v${VERSION} */` : `app.css?v=${VERSION}"`;
  return new TextDecoder().decode(buffer).includes(mark);
}

/**
 * Downloads a whole file, or fails once nothing has arrived for STALL_MS. In roaming a download can stop halfway without
 * ever reporting an error. Also used by tools/preview/sw.js, so keep the name and the arguments.
 */
async function load(url, options) {
  const abort = new AbortController();
  let timer;
  const restartTimer = () => {
    clearTimeout(timer);
    timer = setTimeout(() => abort.abort(), STALL_MS);
  };
  restartTimer();
  try {
    const response = await fetch(url, { ...options, signal: abort.signal });
    const parts = [];
    if (response.body) {
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        restartTimer();
      }
    }
    const empty = response.status === 204 || response.status === 304;
    return new Response(empty ? null : new Blob(parts), {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  } finally {
    clearTimeout(timer);
  }
}

/** Everything saved in the given caches by fingerprint, so that a file is found again after it moved to another folder. */
async function indexByFingerprint(stores) {
  const index = new Map();
  for (const cache of stores)
    for (const request of await cache.keys()) {
      const response = await cache.match(request);
      if (response) index.set(await fingerprint(await response.arrayBuffer()), { cache, request });
    }
  return index;
}

/** Copies a file with this fingerprint from an older place. Returns false when there is none. */
async function reuse(index, print, cache, file) {
  const found = index.get(print);
  const response = found && (await found.cache.match(found.request));
  if (!response) return false;
  await cache.put(urlOf(file), response);
  return true;
}

/** Fills the cache of this version. Finished files stay when the connection breaks, the next try goes on from there. */
async function precache() {
  const cache = await caches.open(CACHE);
  const older = (await caches.keys()).filter((key) => key !== CACHE && key.startsWith('trainer-'));
  const index = await indexByFingerprint(await Promise.all(older.map((key) => caches.open(key))));

  const fetchFile = async (file) => {
    const saved = await findSaved(cache, file);
    if (saved && (await isCurrent(await saved.arrayBuffer(), file))) return;
    if (await reuse(index, PRECACHE[file], cache, file)) return;
    const url = urlOf(/\.(js|css)$/.test(file) ? `${file}?v=${VERSION}` : file);
    for (let attempt = 0; ; attempt++) {
      try {
        const response = await load(url, { cache: attempt ? 'reload' : 'default' });
        if (!response.ok || !(await isCurrent(await response.clone().arrayBuffer(), file)))
          throw Error('not this version: ' + file);
        await cache.put(urlOf(file), response);
        return;
      } catch (error) {
        if (attempt >= MAX_RETRIES) throw error;
        await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
      }
    }
  };

  // One failed file does not stop the others: what arrives now need not be fetched again next time.
  const queue = [...FILES];
  let failure;
  const worker = async () => {
    while (queue.length) {
      try {
        await fetchFile(queue.shift());
      } catch (error) {
        failure = error;
      }
    }
  };
  await Promise.all(Array.from({ length: PARALLEL_DOWNLOADS }, worker));
  if (failure) throw failure;
}

/**
 * Saves the clips of the word cards, one after another. They are large, so they come after the app itself and live in a
 * cache of their own that stays over releases. An interrupted download goes on at the next opening.
 */
async function saveClips() {
  const cache = await caches.open(CLIP_CACHE);
  const complete = JSON.stringify(CLIPS);
  const marker = urlOf('assets/clips/done');
  const mark = await cache.match(marker);
  if (mark && (await mark.text()) === complete) return;

  const index = await indexByFingerprint([cache]);
  for (const [file, print] of Object.entries(CLIPS)) {
    const saved = await cache.match(urlOf(file));
    if (saved && (await fingerprint(await saved.arrayBuffer())) === print) continue;
    if (await reuse(index, print, cache, file)) continue;
    const response = await load(urlOf(file), { cache: saved ? 'reload' : 'default' });
    if (!response.ok || (await fingerprint(await response.clone().arrayBuffer())) !== print)
      throw Error('clip: ' + file);
    await cache.put(urlOf(file), response);
  }
  // only now is it safe to remove clips that are no longer used or were saved under a former address
  for (const request of await cache.keys()) if (!CLIPS[request.url.slice(BASE.length)]) await cache.delete(request);
  await cache.put(marker, new Response(complete));
}

let savingClips = null;
self.addEventListener('message', (event) => {
  if (event.data !== 'clips') return;
  savingClips ??= saveClips()
    .catch(() => {})
    .then(() => (savingClips = null));
  event.waitUntil(savingClips);
});

self.addEventListener('install', (event) => event.waitUntil(precache().then(() => self.skipWaiting())));

self.addEventListener('activate', (event) => {
  const activate = async () => {
    const keys = await caches.keys();
    const outdated = keys.filter((key) => /^(trainer|lid)-/.test(key) && key !== CACHE);
    await Promise.all(outdated.map((key) => caches.delete(key)));
    await self.clients.claim();
    // 'lid-' was the offline copy of the older trainer at this address: reload the pages that still show it
    if (keys.some((key) => key.startsWith('lid-')))
      for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url).catch(() => {});
  };
  event.waitUntil(activate());
});

/** Addresses that show the app itself, with and without index.html. */
const PAGES = { '': './', 'deutsch/': 'deutsch/' };

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(BASE)) return;
  const url = new URL(request.url);
  const path = currentPath(url.href.slice(BASE.length).replace(/[?#].*/, ''));
  const page = PAGES[path.replace(/index\.html$/, '')];
  const key = page || path;
  const version = url.searchParams.get('v');
  // a page of another version must not get the files of this one
  const sameVersion = page || !version || version === String(VERSION);

  const respond = async () => {
    const cache = await caches.open(path.startsWith('assets/clips/') ? CLIP_CACHE : CACHE);
    const saved = (await findSaved(cache, key)) || (await findSaved(cache, formerPath(key)));
    if (saved && sameVersion) return saved;
    try {
      const moved = !page && !request.url.startsWith(urlOf(path));
      const response = await load(moved ? urlOf(path) : request.url, { cache: 'no-cache' });
      if (response.ok && sameVersion && !page) event.waitUntil(cache.put(urlOf(key), response.clone()).catch(() => {}));
      return response;
    } catch {
      if (saved) return saved;
      return request.mode === 'navigate' && !page ? Response.redirect(BASE) : Response.error();
    }
  };
  event.respondWith(respond());
});
