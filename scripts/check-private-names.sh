#!/bin/sh
# Stops a name that must stay private, such as a client's, from reaching this public repository.
# The names live outside it, one per line, because a list in here would publish them.
# Usage: sh scripts/check-private-names.sh
set -eu
list="${DOTAGENT_PRIVATE_NAMES:-$HOME/.config/dotagent/private-names.txt}"
if [ ! -e "$list" ]; then
  echo "No private names to check. Add them to $list, one per line."
  exit 0
fi
# Blank lines would match everything.
names=$(grep -v '^[[:space:]]*$' "$list") || {
  echo "Cannot read any names from $list." >&2
  exit 1
}
cd "$(dirname "$0")/.."

# 0 is a match, 1 is none. Anything else means the search itself failed, and that must not pass.
found() {
  status=0
  "$@" || status=$?
  if [ "$status" -gt 1 ]; then
    echo "The search failed, so nothing is proven. Fix the error above." >&2
    exit 1
  fi
  [ "$status" -eq 0 ]
}
bad=0
if found grep -rniIF -e "$names" . --exclude-dir=.git --exclude-dir=node_modules --exclude-dir=dist \
  --exclude-dir=.library --exclude-dir=.runs --exclude=bun.lock; then bad=1; fi
paths=$(find . \( -name .git -o -name node_modules -o -name dist -o -name .library \) -prune -o -print)
match_paths() { printf '%s\n' "$paths" | grep -iF -e "$names"; }
if found match_paths; then bad=1; fi
if [ "$bad" -eq 1 ]; then
  echo "A private name is in the files above. Remove it before you commit." >&2
  exit 1
fi
echo "No private names found."
