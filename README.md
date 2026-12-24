# Integration App

One trainer for four courses: German A1–A2, German B1 (DTZ), Leben in Deutschland and German B2 (Beruf).
Interface and hints in Ukrainian, English and German. Plain HTML, CSS and JavaScript: no framework, no build step.

## Run

Serve the repository with any static server and open `/`:

    python3 -m http.server 8000

## Files

| Path | What it holds |
| --- | --- |
| `index.html`, `app.css` | page shell, colours for the light and dark theme, animations |
| `js/content.js` | order of topics, steps, advice after a step, facts, achievements |
| `js/texts.js` | interface texts: Ukrainian source, then `[English, German]` |
| `js/core.js` | language, tasks, progress, mistakes, small interface parts |
| `js/views.js` | all screens except a session |
| `js/sound.js` | short sounds, made in the browser |
| `js/session.js` | practice, exam, summary |
| `js/words.js` | words: cards, dictionary, sets, exercises, folders, import and sharing |
| `js/main.js` | menu, routing, buttons, settings |
| `data/` | tasks, theory and translations |
| `data/more.js`, `data/more-*.js` | extra practice tasks for the grammar topics, 12 per topic |
| `data/logic.js` | how each topic compares with Ukrainian and English |
| `data/tools.js` | useful apps and sites, with the date they were checked |
| `data/prep.js` | exam preparation: stages, speaking cases, plan, with sources |
| `data/words.js`, `data/vocab*.js` | the words, one line each: forms, three languages, an example, pictures |
| `data/word-meta.js` | level and picture of every word; A1, A2 and B1 follow the word lists of the Goethe-Institut |
| `data/pics.js` | pictures: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) flat by Microsoft, MIT licence |
| `data/clips.js`, `clips/` | short clips for word cards, from free [Pexels](https://www.pexels.com/license/) videos; the list names every author. They are saved for offline use in the background after the app has opened, not while the phone saves data |
| `sw.js` | offline mode and updates |

Progress is stored in the browser under `deutsch-trainer-1`. Progress from the two older trainers can be imported once, when all of them live on the same address.

All sizes in `app.css` are in rem. On windows from 900 px the root size grows with the window (and with the size chosen in the settings), so large screens show the same layout bigger. Because of that, browser zoom has little effect there until about 150 %; the size setting does the same job. The route map is computed in design pixels and enlarged by `unit()`.

Text sizes are `--t1` to `--t7` and corner radii `--r1` to `--r3`, all at the top of `app.css`. Lists with thin lines are built by `li2()` in `core.js`, the start card of the home screen by `trip()` in `views.js`. The whole app shares one navy and teal palette (`--a`, `--af`, `--at`, `--teal`); courses have no colours of their own, only a badge. Cards are see-through (`--surf`) on the sky gradient `--sky`. The font is Jost, one variable file per script in `fonts/`. On large screens the level is chosen at the top of the side menu (`#lvl`), whose entries are the parts of that level (`.do`); on phones each level has its own place in the bottom menu (`.mo`). Hover rules sit in one block for mouse and trackpad only. A screen slides in only when it is opened for the first time; exercises never do. `seeTw` in `main.js` marks tables that are wider than the screen, so they can be scrolled by touch and keyboard.

The learner chooses which levels to see, on the first visit and later in the settings. `P.lv` holds the shown levels (empty means all), `P.lvd` says that the choice was made. Always go through `SH()` for the shown levels. Hiding a level never touches its progress, and a direct link to it still works.

A grammar topic is passed with 80 % right answers in at least a dozen tasks and then stays passed (`P.dn`). Its sheet offers the whole topic again, only the mistakes, or tasks not seen yet.

Words are repeated after 90 seconds, 30 minutes, 12 hours, 2 days, 2 weeks and 2 months. Progress of a word is `P.w[word]`: `b` step, `d` next time, `n` answers, `k` already known. Own words are in `P.my`, folders in `P.wf`, own pictures and notes in `P.wp`.

## Before a commit

    node tools/check.js

It finds missing translations, incomplete questions and files missing from the offline list. With every release raise the number in `sw.js`, then run `node tools/pages.js`: it writes the number into `index.html` and `app.css` and the fingerprint of every offline file into `sw.js`. After any later change run it again, or phones will refuse the update.

The app opens from its saved copy first and never waits for the network. A new version is fetched in the background: only files whose fingerprint changed are downloaded, a download that stops for 15 seconds is tried again, and an interrupted update goes on at the next opening. The new version is used only when it is complete.

## Older addresses

Nobody should have to install the app again, so every older address keeps working and keeps getting updates:

- the site root was the Leben in Deutschland trainer; `sw.js` removes its offline copy (`lid-*`);
- `deutsch/` was the B1/B2 trainer. The app opens there too, because an installed app must stay at its own address. `deutsch/index.html` is made from `index.html` by `node tools/pages.js`; its old service worker (`deutsch/sw.js`) removes itself;
- the preview in the branch `new-trainer`, folder `trainer/` (opened through raw.githack.com). That service can keep old copies of files for a long time, so the page there (source: `tools/preview/`) only loads the live site and keeps the progress saved at its own address. Its service worker runs `sw.js` of the live site (`self.LIVE`), so offline use and updates are the same there. It needs no update with new versions. Do not delete that branch.

Both old trainers are kept in the branch `old-trainers`.
