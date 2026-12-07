#!/usr/bin/env bash
# Sync completed release assets into a persistent directory on the website host.
set -euo pipefail
dest=${1:-${DATA_DIR:-/data}}
script_dir=$(cd "$(dirname "$0")" && pwd)
repo=sparknest-team/maple-design-mobile
mkdir -p "$dest"
stage=$(mktemp -d "$dest/.sync.XXXXXXXX")
trap 'rm -rf "$stage"' EXIT
gh api --paginate "repos/$repo/releases?per_page=100" --jq '
  .[] | select(.draft == false and (.tag_name | startswith("@maple-design/ui-vue@"))) |
  (.tag_name | ltrimstr("@maple-design/ui-vue@")) as $v |
  select(any(.assets[]; .state == "uploaded" and .name == ($v + ".json.gz"))) | $v
' > "$stage/versions"
while IFS= read -r version; do
  [[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+([+-][a-zA-Z0-9.+-]+)?$ ]] || exit 1
  asset="$version.json.gz"
  [[ -f "$dest/$asset" ]] && continue
  gh release download "@maple-design/ui-vue@$version" --repo "$repo" --pattern "$asset" --dir "$stage"
  node --input-type=module - "$stage/$asset" "$version" "$script_dir/snapshots.mjs" <<'JS'
import { pathToFileURL } from 'node:url'
const { loadSnapshot } = await import(pathToFileURL(process.argv[4]))
await loadSnapshot(process.argv[2], process.argv[3])
JS
  chmod 0644 "$stage/$asset"
  mv "$stage/$asset" "$dest/$asset"
done < "$stage/versions"
