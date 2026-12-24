#!/bin/sh
# Builds the library starter the way the library skills tell an agent to, in a scratch folder.
# Usage: sh scripts/check-starters.sh
set -eu
root=$(cd "$(dirname "$0")/.." && pwd -P)
skills="$root/.agentsync/skills"
work=$(mktemp -d "${TMPDIR:-/tmp}/dotagent-starters.XXXXXXXX")
trap 'rm -rf "$work"' EXIT

cp -R "$skills/design-library/assets/starter/." "$work/"
cd "$work"
bun --no-env-file install --frozen-lockfile
bun --no-env-file run check
bun --no-env-file run build
test -f .output/public/proposals/offline-jobs/index.html

# On its own domain, with tables read from a Drizzle schema.
cp "$skills/engineering-library/assets/from-drizzle.ts" src/diagrams/
cp "$skills/engineering-library/assets/from-drizzle.test.ts" tests/
bun --no-env-file add -E drizzle-orm@0.45.4
sed "s#^export const base = .*#export const base = '/'#" library.config.ts > changed.ts
mv changed.ts library.config.ts
bun --no-env-file run check
bun --no-env-file run build
if grep -rq '/library/' .output/public/index.html; then
  echo "The build still points at /library/." >&2
  exit 1
fi

echo "The library starter passes its checks and builds."
