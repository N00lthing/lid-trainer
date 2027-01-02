# Content guide

Every lesson text exists in Ukrainian, English and German. `npm run check` finds missing translations, incomplete tasks and words without a level or picture. The exact format is described at the top of each file.

| To add                        | Edit                                                                                                            |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Grammar tasks                 | `data/tasks/more-a1.js`, `more-b1.js`, `more-b2.js` (format: `data/tasks/more.js`)                              |
| A theory chapter              | `data/theory/theory-<course>.js` (blocks: `theory-b1a.js`) and its id in `CHAPTERS` in `js/content/courses.js`  |
| A grammar topic               | Tasks as above, its id in `STEPS` and `NAMES` in `js/content/courses.js`, a comparison in `data/tasks/logic.js` |
| Words                         | `data/words/words.js`, the level in `data/words/word-meta.js`                                                   |
| Phrases (Redemittel)          | `data/phrases/phrases.js`                                                                                       |
| Job search (level "Jobsuche") | `data/job/job.js` (phrases, tasks, interview questions), `data/job/prep.js`                                     |
| Fields of work (Jobsuche)     | `data/job/tracks.js`; facts and sources in `docs/job-research.md`                                               |
| Applications with AI          | `data/job/ai.js`; facts and sources in `docs/job-research.md`                                                   |
| A clip for a word             | The file in `assets/clips/` (WebP, 480 × 360), a line with its author in `data/words/clips.js`                  |
| Exam preparation              | `data/guides/prep.js`, with the source and the date it was checked                                              |
| Useful services               | `data/guides/tools.js`, with the date it was checked                                                            |
| About page (privacy, sources) | `data/guides/about.js`; its facts must stay true, update them together with the code                            |
| Facts, advice, achievements   | `js/content/`                                                                                                   |
| Interface texts               | `js/i18n/ui-texts.js`                                                                                           |

## Rules

- Names of topics are always German, with the translation in a small note below.
- Exam tasks are written for this app. Never copy original exam material.
- Facts need a source. Official information is taken from BAMF, goethe.de, telc.net and gast.de.
- Use only pictures and clips with a free licence, and name them in `THIRD_PARTY_NOTICES.md`.
- Correcting the German question of a task gives it a new id, so learners lose their answer to it.
- Large data files are downloaded again when they change, even by one letter. Collect small corrections for one release.
