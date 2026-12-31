# Architecture

## Overview

The app is a static single page. `index.html` loads plain scripts in a fixed order; they share one global scope. First comes the lesson data, which registers itself on `window`, then the app:

```text
data/*  →  js/i18n  →  js/content  →  js/core  →  js/views  →  js/words  →  js/phrases  →  js/session  →  js/app
```

`js/app/boot.js` starts everything. The order in `index.html` is the only list of scripts: the build and the checks read it from there.

## From an address to a screen

1. The part of the address after `#` names the screen: `#theory/b1/praes`.
2. `travel()` in `js/app/router.js` reacts to every change and chooses the transition; `route()` reads the address.
3. `render()` calls the function in `VIEW`, here `VIEW.theory('b1/praes')`. It returns HTML and a few properties, described in `js/views/shared.js`.
4. Pages of the word trainer are in `WV` and live under `#words/…`.

Buttons carry `data-act="name"`. One listener in `js/app/events.js` calls `ACT.name(dataset, element)`, so redrawn HTML needs no listeners of its own. Buttons with `data-go` open an address.

## Short names

These names are used in almost every file:

| Name             | Meaning                                                  | Defined in                                        |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------- |
| `P`              | Progress and settings of the learner; `save()` stores it | `js/core/storage.js`                              |
| `B`, `ALL`       | Branches of tasks, and every task by its id              | `js/core/tasks.js`                                |
| `t()`, `T()`     | Translate an interface text, a lesson text               | `js/core/language.js`                             |
| `esc()`, `fmt()` | Escape a text, escape it and apply `**bold**`            | `js/core/utils.js`                                |
| `SH()`, `KS`     | Levels the learner wants to see, all levels              | `js/core/tasks.js`, `js/content/courses.js`       |
| `W`, `SETS`      | Words by id, thematic sets                               | `js/words/dictionary-data.js`                     |
| `run`, `C`       | The open session, the open round of word cards           | `js/session/session.js`, `js/words/flashcards.js` |
| `D`, `ask()`     | The window, and opening it                               | `js/app/shell.js`                                 |

## Progress

Everything about a learner is one object in `localStorage` under `deutsch-trainer-1`; the fields are explained in `js/core/storage.js`. Task ids contain a hash of the German question, so correcting a question resets its progress, while correcting an explanation does not.

- A grammar topic is passed with at least ten right answers (fewer in small topics) that make up 80 % of the given ones, and it stays passed.
- A mistake returns after 1, 3 and 7 days.
- Words return after 90 seconds, 30 minutes, 12 hours, 2 days, 2 weeks and 2 months.
- Phrases use the same steps with progress of their own (`P.ph`), five new ones a day. Their ids are fixed names, so a text can be corrected without losing progress. They are shown and hidden together with the level B2 (`phOn()`).
- Hiding a level never touches its progress, and a direct link to it still works.

## Styles

`app.css` starts with the design tokens: colours for both themes, seven text sizes (`--t1` to `--t7`) and three corner radii (`--r1` to `--r3`). Courses have no colours of their own, only a badge.

All sizes are in rem. From 900 px the root size grows with the window and with the size chosen in the settings, so large screens show the same layout bigger. The route map is computed in design pixels and enlarged by `unit()`.

## Offline use and updates

`sw.js` holds a list of all files with their fingerprints, written by `tools/build.js`.

- The saved copy always comes first; the app never waits for the network.
- A new version is downloaded in the background. Unchanged and moved files are taken from the version before, a stalled download is tried again, and an interrupted update goes on at the next opening.
- A version is used only when it is complete.
- Clips are saved after the app has opened, and not while the phone saves data.

## Security

There is no server, no account and no key: progress stays in the browser of the learner. What can go wrong is foreign text that becomes part of the page, so:

- Everything typed, imported, restored or opened from a link goes through `esc()` before it is drawn. `cleanCopy()` checks restored copies, `WV.add` checks shared folders. `tests/security.test.js` tries to break in through each of these ways.
- The content policy in `index.html` allows only files of the app. `npm run build` writes it, including the hashes of the inline scripts. A new outside address, such as a video or an API, has to be added to `contentPolicy()` in `tools/build.js`.
- No inline event handlers (`onclick="…"`) in HTML strings: the policy blocks them. Use `data-act`.
- Signing keys and the personal Android build never belong in this repository; `.gitignore` refuses them.

## Addresses that must not change

People have the app installed from several addresses, and nobody should have to install it again.

| Path                                                                            | Why it stays                                                                                                                               |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.html`, `app.css`, `sw.js`, `manifest*.webmanifest`, `icons/` in the root | Installed copies and the Android shell look for them there. The shell also relies on `<head>` and on `env(safe-area-inset-*)` in `app.css` |
| `deutsch/`                                                                      | Address of the former B1/B2 trainer. `deutsch/index.html` is generated from `index.html`; `deutsch/sw.js` removes the old service worker   |
| `trainer/`                                                                      | Former address of the app, redirects to the root                                                                                           |
| Branch `new-trainer`                                                            | Older preview address. Its page (source: `tools/preview/`) loads the live site and runs the live `sw.js`. Never delete it                  |
| `clips/…`, `img/…`, `fonts/…`                                                   | Folders used up to version 30. `sw.js` answers for them, so pages still open during the update keep working                                |

The former trainers are kept in the branch `old-trainers`, the former design in `before-calm-redesign`.
