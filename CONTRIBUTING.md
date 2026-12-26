# Contributing

## Workflow

1. Create a branch from `main`. `main` is live: every push to it publishes the site.
2. Make the change and try it on a phone-sized and a large window, in both themes.
3. Run `npm run format`, `npm run build`, `npm run check` and `npm test`.
4. Push the branch, CI repeats the checks. Merge when it is green.

For a change that learners should receive, follow [docs/releasing.md](docs/releasing.md).

## Code

- Plain JavaScript in one shared scope. Every top-level name must be unique across `js/`; the check finds collisions.
- A new file must be added to `index.html` at the right place. `npm run build` adds it to the offline list.
- Comments are in English and explain why something is done or what a value means, not what the next line does.
- Escape everything a learner can type or import with `esc()`.
- Animations are slow and soft, and every one of them is left out when the system asks for less motion (`calm()`).

## Texts

- Ukrainian is the source language of the interface. Every text needs an English and a German version in `js/i18n/ui-texts.js`.
- Never use names or data of real private persons in examples.
- See [docs/content.md](docs/content.md) for the formats of lessons and words.
