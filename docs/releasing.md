# Releasing

GitHub Pages publishes `main`. Phones notice a new version only when `sw.js` changes.

1. Finish the change and describe it in [CHANGELOG.md](../CHANGELOG.md).
2. Raise the version number and rebuild:

   ```sh
   npm run release
   ```

3. Check the result:

   ```sh
   npm run format:check && npm run check && npm test
   ```

4. Merge into `main`. The site is updated within a few minutes.

If anything in the app changes after step 2, run `npm run build` again. The fingerprints in `sw.js` must match the files, otherwise phones refuse the update and stay on the version they have.

## What learners see

The update is downloaded in the background and appears at the next opening, or at once when nothing has been touched yet. Progress is kept.

## Going back

Revert the commit and publish the result as a **new, higher** version. A lower number would leave phones on the faulty version.
