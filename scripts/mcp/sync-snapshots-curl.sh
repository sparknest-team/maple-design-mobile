#!/usr/bin/env bash
# Sync completed release assets into a persistent directory on the website host.
set -euo pipefail
dest=${1:-${DATA_DIR:-/data}}
if [[ -z ${GH_TOKEN:-} ]]; then
  echo 'Set GH_TOKEN to a GitHub token with access to the release assets.' >&2
  exit 1
fi

script_dir=$(cd "$(dirname "$0")" && pwd)
repo=sparknest-team/maple-design-mobile
api="https://api.github.com/repos/$repo"
mkdir -p "$dest"
stage=$(mktemp -d "$dest/.sync.XXXXXXXX")
trap 'rm -rf "$stage"' EXIT

page=1
while :; do
  curl --fail --silent --show-error \
    -H "Authorization: Bearer $GH_TOKEN" -H 'Accept: application/vnd.github+json' \
    --dump-header "$stage/headers" --output "$stage/releases.json" \
    "$api/releases?per_page=100&page=$page"
  node --input-type=module - "$stage/releases.json" <<'JS' >> "$stage/assets"
import { readFileSync } from 'node:fs'

const prefix = '@maple-design/ui-vue@'
const releases = JSON.parse(readFileSync(process.argv[2], 'utf8'))
for (const release of releases) {
  if (release.draft !== false || !release.tag_name.startsWith(prefix)) continue
  const version = release.tag_name.slice(prefix.length)
  const asset = release.assets.find(({ name, state }) => name === version + '.json.gz' && state === 'uploaded')
  if (!asset) continue
  if (!/^[0-9]+\.[0-9]+\.[0-9]+([+-][a-zA-Z0-9.+-]+)?$/.test(version)) {
    throw new Error('Invalid snapshot version: ' + JSON.stringify(version))
  }
  console.log(version + '\t' + asset.id)
}
JS
  next=$(node --input-type=module - "$stage/headers" <<'JS'
import { readFileSync } from 'node:fs'

const headers = readFileSync(process.argv[2], 'utf8')
const links = headers.split(/\r?\n/).filter((line) => /^link:/i.test(line))
if (links.some((line) => />\s*;\s*rel="next"/i.test(line))) console.log('next')
JS
)
  [[ $next == next ]] || break
  page=$((page + 1))
done

while IFS=$'\t' read -r version asset_id; do
  asset="$version.json.gz"
  [[ -f "$dest/$asset" ]] && continue
  curl --fail --silent --show-error --location \
    -H "Authorization: Bearer $GH_TOKEN" -H 'Accept: application/octet-stream' \
    --output "$stage/$asset" "$api/releases/assets/$asset_id"
  node --input-type=module - "$stage/$asset" "$version" "$script_dir/snapshots.mjs" <<'JS'
import { pathToFileURL } from 'node:url'
const { loadSnapshot } = await import(pathToFileURL(process.argv[4]))
await loadSnapshot(process.argv[2], process.argv[3])
JS
  chmod 0644 "$stage/$asset"
  mv "$stage/$asset" "$dest/$asset"
done < "$stage/assets"
