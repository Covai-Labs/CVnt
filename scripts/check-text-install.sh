#!/usr/bin/env bash
set -euo pipefail

# Test the tarball outside the repository so local dependencies cannot mask missing types.
project=$(mktemp -d)
trap 'rm -rf "$project"' EXIT
tsc="$PWD/node_modules/.bin/tsc"
npm pack --ignore-scripts --pack-destination "$project" --silent
cd "$project"
echo '{"private":true}' > package.json
npm install --omit=optional --ignore-scripts --no-audit --no-fund ./*.tgz
test ! -d node_modules/puppeteer
cat > consumer.mts <<'TS'
import { renderText } from '@deadrat/cvnt'
import { render } from '@deadrat/cvnt/text'
const resume = { basics: { name: 'Example' } }
const output: string = renderText(resume)
if (!output.includes('Example') || output !== render(resume)) throw Error('Unexpected text')
TS
"$tsc" --strict --skipLibCheck false --module nodenext consumer.mts
node consumer.mjs
