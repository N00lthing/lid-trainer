<div align="center">

<img src="icons/icon-192.png" alt="" width="88">

# Integration App

**Learn German from A1 to B2 and prepare for the DTZ, B2 Beruf and _Leben in Deutschland_ exams.**
One app for the whole route, in Ukrainian, English and German. Works without an internet connection.

[**Open the app**](https://n00lthing.github.io/lid-trainer/) · [Architecture](docs/architecture.md) · [Content guide](docs/content.md) · [Releasing](docs/releasing.md) · [Changelog](CHANGELOG.md)

[![CI](https://github.com/N00lthing/lid-trainer/actions/workflows/ci.yml/badge.svg)](https://github.com/N00lthing/lid-trainer/actions/workflows/ci.yml)

</div>

![Home screen on a computer](docs/images/desktop.webp)

![Home screen, a task, a theory chapter and a word card on a phone](docs/images/phone.webp)

## What it does

- **Four courses**: German A1–A2, B1 (DTZ), B2 (Beruf) and Leben in Deutschland, each with theory, practice, reference tables and exam preparation.
- **Explanations, not only answers**: every grammar task says why the right option is right and why the others are wrong. Every topic is compared with the learner's own language.
- **Official questions**: the 310 questions of the BAMF catalogue for Baden-Württemberg, translated and explained.
- **Word trainer**: 701 words with pictures, spaced repetition, a dictionary, own words and folders, listening, pronunciation, pairs, a crossword and reading.
- **Mistakes come back** after 1, 3 and 7 days until they are fixed.
- **Offline first**: the app opens from its saved copy, updates itself in the background and can be installed on a phone or computer.
- **Private**: no account and no tracking. Progress stays in the browser and can be saved to a file.

## Tech stack

Plain HTML, CSS and JavaScript without a framework, a bundler or runtime dependencies. A service worker handles offline use and updates, GitHub Pages serves the files as they are. Node.js is needed only for the checks and for releases.

## Quick start

```sh
git clone https://github.com/N00lthing/lid-trainer.git
cd lid-trainer
npm install
npm start          # http://localhost:8000
```

| Command           | What it does                                                             |
| ----------------- | ------------------------------------------------------------------------ |
| `npm start`       | Serves the app locally                                                   |
| `npm run check`   | Checks translations, tasks, words and generated files                    |
| `npm test`        | Opens every screen in Chrome, finishes a round, goes offline             |
| `npm run format`  | Formats the code with Prettier                                           |
| `npm run build`   | Rewrites the generated files, needed after every change to the app       |
| `npm run release` | Raises the version number and builds, see [Releasing](docs/releasing.md) |

## Project structure

```text
├── index.html              Page shell; loads the scripts in order
├── app.css                 Design tokens, light and dark theme, all styles
├── sw.js                   Service worker: offline copy and updates
├── manifest*.webmanifest   Installable app (one manifest per theme)
├── js/
│   ├── app/                Start, routing, menus, actions, transitions, guided tour
│   ├── core/               Storage, language, tasks, progress, reusable interface parts
│   ├── content/            Courses, advice, facts, achievements, greetings
│   ├── i18n/               Interface texts
│   ├── session/            Practice, exam, summary
│   ├── views/              One file per screen
│   └── words/              Word trainer
├── data/
│   ├── tasks/              Grammar tasks, official questions, language comparison
│   ├── theory/             Theory chapters
│   ├── words/              Dictionary, levels, pictures, clips
│   ├── guides/             Exam preparation, useful services, about page
│   └── i18n.js             Translations of the lessons
├── assets/                 Fonts, pictures, clips
├── icons/                  App icons
├── tools/                  Build, checks, development server
├── tests/                  Browser tests
├── docs/                   Documentation
├── deutsch/, trainer/      Older addresses that must keep working
└── .github/workflows/      Continuous integration
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

No open-source license has been granted: the code and the lessons are published for viewing, all rights are reserved. Fonts, pictures and clips by others keep their own terms, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
