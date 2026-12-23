#!/bin/sh
# Copies the app into a checkout of the branch new-trainer. Usage: sh tools/mirror.sh <folder of that checkout>
# People installed the preview from raw.githack.com/.../new-trainer/trainer/. That copy keeps its own progress, so it has to
# stay at its address and receive every new version. .github/workflows/mirror.yml runs this after each push to main.
set -eu
src=$(cd "$(dirname "$0")/.." && pwd); out=$(cd "$1" && pwd)
[ "$src" != "$out" ] && [ -e "$out/.git" ] || { echo "not another checkout: $out"; exit 1; }
find "$out" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
mkdir "$out/trainer"
for f in index.html app.css sw.js manifest.webmanifest js data fonts icons img deutsch; do cp -R "$src/$f" "$out/"; cp -R "$src/$f" "$out/trainer/"; done
# the preview was published with this id, an installed app is recognised by it
sed -i 's/"start_url"/"id":".\/","start_url"/' "$out/trainer/manifest.webmanifest"
echo 'Automatic copy of the branch main (tools/mirror.sh) for people who installed the app from this branch. Do not edit here.' > "$out/README.md"
