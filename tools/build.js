/**
 * Writes everything that is derived from other files. Run it after every change: `npm run build`.
 * With --release it first raises the version number: `npm run release`.
 *
 * It writes
 * - the version number into index.html and app.css, and the number of scripts into the loading message of index.html;
 * - the content policy into index.html: which addresses the page may load from, and the hashes of its inline scripts;
 * - deutsch/index.html, a copy of index.html for people who installed the older trainer from that address. An installed
 *   app shows a browser bar when it leaves its own address, so the app has to open there too;
 * - the manifests for the light and the dark theme;
 * - the list of offline files with their fingerprints into sw.js. Without it phones would refuse the update.
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LIVE = 'https://n00lthing.github.io/lid-trainer/';
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const write = (file, text) => fs.writeFileSync(path.join(ROOT, file), text);

/** Folders whose files are all needed offline. Clips are listed separately, they are saved after the app has opened. */
const OFFLINE_FOLDERS = ['js', 'data', 'icons', 'assets/fonts', 'assets/img'];
const CLIP_FOLDER = 'assets/clips';
const OFFLINE_ROOT_FILES = ['./', 'deutsch/', 'app.css'];
const MANIFEST_FOLDERS = ['', 'deutsch/'];

/** Colours of the installed app: the lower end of --sky in app.css. */
const THEMES = {
  light: { background_color: '#c3d6dc', theme_color: '#dfe7e6' },
  dark: { background_color: '#132b3a', theme_color: '#0e1e29' },
};

const GENERATED = /(\/\* generated:start.*?\*\/\n)[\s\S]*?(\/\* generated:end \*\/)/;

function listFiles(folder) {
  return fs
    .readdirSync(path.join(ROOT, folder), { withFileTypes: true })
    .flatMap((entry) => {
      const file = `${folder}/${entry.name}`;
      return entry.isDirectory() ? listFiles(file) : [file];
    })
    .filter((file) => !file.endsWith('.txt'))
    .sort();
}

/** First 16 characters of the SHA-256 of a file. Folder addresses stand for their index.html. */
function fingerprint(file) {
  const content = fs.readFileSync(path.join(ROOT, file.replace(/\/$/, '/index.html')));
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 16);
}

const fingerprints = (files) => Object.fromEntries(files.map((file) => [file, fingerprint(file)]));

function version() {
  return Number(read('sw.js').match(/^const VERSION = (\d+);/m)[1]);
}

/**
 * Content-Security-Policy: only files of the app itself run or load, and nothing is sent anywhere else.
 * LIVE is named besides 'self' because the older preview address (tools/preview) shows this page from another host.
 * blob: in connect-src is needed by the Android shell, which reads files made by the page.
 */
function contentPolicy(html) {
  const own = `'self' ${LIVE}`;
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
    ([, code]) => `'sha256-${crypto.createHash('sha256').update(code).digest('base64')}'`,
  );
  return [
    "default-src 'none'",
    `script-src ${own} ${inline.join(' ')}`,
    `style-src ${own} 'unsafe-inline'`,
    `img-src ${own} data: blob:`,
    `font-src ${own}`,
    `connect-src ${own} blob:`,
    `manifest-src ${own}`,
    "worker-src 'self'",
    `base-uri ${own}`,
    "form-action 'none'",
  ].join('; ');
}

/** index.html with the current version number, number of scripts and content policy. */
function mainPage() {
  const source = read('index.html');
  const scripts = source.match(/<script src=/g).length;
  const html = source.replace(/\?v=\d+/g, '?v=' + version()).replace(/SCRIPT_COUNT = \d+/, 'SCRIPT_COUNT = ' + scripts);
  const policy = /(<meta http-equiv="Content-Security-Policy" content=")[^"]*/;
  if (!policy.test(html)) throw Error('index.html has lost its content policy');
  return html.replace(policy, (_, start) => start + contentPolicy(html));
}

/** The same page for the address deutsch/: all paths still lead to the site root, only the manifest is its own. */
function deutschPage() {
  const html = mainPage()
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">\n<link rel="canonical" href="./">')
    .replace('href="manifest.webmanifest"', 'href="deutsch/manifest.webmanifest"');
  if (!html.includes('<base') || !html.includes('deutsch/manifest'))
    throw Error('index.html has changed: update deutschPage() in tools/build.js');
  return html;
}

function styles() {
  return `/* v${version()} */\n` + read('app.css').replace(/^\/\* v\d+ \*\/\n/, '');
}

/** [file, content] of the manifests for a chosen theme; js/app/shell.js links the right one. */
function themeManifests() {
  return MANIFEST_FOLDERS.flatMap((folder) => {
    const base = JSON.parse(read(folder + 'manifest.webmanifest'));
    return Object.entries(THEMES).map(([name, colours]) => [
      `${folder}manifest-${name}.webmanifest`,
      JSON.stringify({ ...base, ...colours }, null, 2) + '\n',
    ]);
  });
}

function serviceWorker() {
  const manifests = MANIFEST_FOLDERS.flatMap((folder) =>
    ['', '-light', '-dark'].map((theme) => `${folder}manifest${theme}.webmanifest`),
  );
  const app = fingerprints([...OFFLINE_ROOT_FILES, ...manifests, ...OFFLINE_FOLDERS.flatMap(listFiles)]);
  const clips = fingerprints(listFiles(CLIP_FOLDER));
  const block =
    '// prettier-ignore\n' +
    `const PRECACHE = ${JSON.stringify(app, null, 2)};\n` +
    '// prettier-ignore\n' +
    `const CLIPS = ${JSON.stringify(clips, null, 2)};\n`;
  return read('sw.js').replace(GENERATED, (_, start, end) => start + block + end);
}

/**
 * All generated files in the order in which they depend on each other. The order matters: sw.js needs the fingerprints of
 * the finished files, so every content is produced only when its turn comes.
 */
const OUTPUTS = [
  ['index.html', mainPage],
  ['app.css', styles],
  ['deutsch/index.html', deutschPage],
  ...themeManifests().map(([file], i) => [file, () => themeManifests()[i][1]]),
  ['sw.js', serviceWorker],
];

/** Generated files that do not match their sources. */
const outdated = () => OUTPUTS.filter(([file, content]) => read(file) !== content()).map(([file]) => file);

module.exports = { outdated, version };

if (require.main === module) {
  if (process.argv.includes('--release'))
    write('sw.js', read('sw.js').replace(/^const VERSION = \d+;/m, `const VERSION = ${version() + 1};`));
  for (const [file, content] of OUTPUTS) write(file, content());
  console.log('Built version ' + version());
}
