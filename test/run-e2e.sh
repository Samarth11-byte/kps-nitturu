#!/bin/bash
# Builds the site against the local Supabase stub, serves the real build, and
# drives it in Chrome. Everything starts and stops inside this one script.
#
#   bash test/run-e2e.sh
#
# Needs the dev dependencies installed (npm ci) and Chrome at /usr/bin/google-chrome.
# The stub is a test double only: nothing here talks to the real Supabase project.
set -u
cd "$(dirname "$0")/.." || exit 1
HERE="$(pwd)/test"

# The pages are behind flags until the backend is live, so this turns them on
# for the length of the run and puts them back on the way out. If the run is
# killed outright, check `git diff src/content/site.ts` before committing.
cp src/content/site.ts /tmp/site.ts.orig
python3 - <<'PYFLAGS'
p = "src/content/site.ts"
s = open(p).read()
s = s.replace("  events: false,", "  events: true,").replace("  admin: false,", "  admin: true,")
open(p, "w").write(s)
PYFLAGS

export VITE_SUPABASE_URL=http://127.0.0.1:54321
export VITE_SUPABASE_ANON_KEY=stub-anon-key
npm run build > /tmp/build.log 2>&1 || { echo "BUILD FAILED"; tail -30 /tmp/build.log; exit 1; }
echo "build ok: $(grep -o 'index-[A-Za-z0-9_-]*\.js' /tmp/build.log | head -1)"

node "$HERE/supabase-stub.mjs" 54321 > /tmp/stub.log 2>&1 &
STUB_PID=$!
rm -rf node_modules/.vite/lock
npx vite preview --port 4173 --strictPort --bypass-lock > /tmp/preview.log 2>&1 &
PREVIEW_PID=$!
trap 'kill $STUB_PID $PREVIEW_PID 2>/dev/null; cp /tmp/site.ts.orig src/content/site.ts' EXIT

for _ in $(seq 1 40); do
  curl -sf -X POST http://127.0.0.1:54321/__reset > /dev/null &&
    curl -sf -o /dev/null http://127.0.0.1:4173/kps-nitturu/ && break
  sleep 0.5
done

BASE=http://127.0.0.1:4173/kps-nitturu node "$HERE/e2e-admin.mjs"
