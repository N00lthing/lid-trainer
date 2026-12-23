# Integration App

One trainer for four courses: German A1–A2, German B1 (DTZ), Leben in Deutschland and German B2 (Beruf).
Interface and hints in Ukrainian, English and German. Plain HTML, CSS and JavaScript: no framework, no build step.

## Run

Serve the repository with any static server and open `/trainer/`:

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
| `js/main.js` | menu, routing, buttons, settings |
| `data/` | tasks, theory and translations |
| `data/logic.js` | how each topic compares with Ukrainian and English |
| `data/tools.js` | useful apps and sites, with the date they were checked |
| `data/prep.js` | exam preparation: stages, speaking cases, plan, with sources |
| `sw.js` | offline mode |

Progress is stored in the browser under `deutsch-trainer-1`. Progress from the two older trainers can be imported once, when all of them live on the same address.

## Before a commit

    node trainer/tools/check.js

It finds missing translations, incomplete questions and files missing from the offline list. After changing files that are already published, raise the cache version in `sw.js`.

## Before replacing the old trainers

The old `sw.js` in the repository root deletes every cache except its own. Limit it to its own cache names first, otherwise it wipes the offline copy of this trainer.
