#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

if [[ ! -f deploy-docs.env ]]; then
  printf '错误：缺少仓库根目录的 deploy-docs.env，请从 deploy-docs.env.example 复制并填写。\n' >&2
  exit 1
fi

source ./deploy-docs.env

for variable in DOCS_HOST DOCS_KEY DOCS_TARGET; do
  if [[ -z "${!variable:-}" ]]; then
    printf '错误：请在 deploy-docs.env 中设置 %s。\n' "$variable" >&2
    exit 1
  fi
done

if [[ "$DOCS_KEY" != /* ]]; then
  printf '错误：DOCS_KEY 必须是 SSH 私钥的绝对路径。\n' >&2
  exit 1
fi

pnpm build:doc

docs_source=${DOCS_SOURCE:-packages/ui/site}
# rsync 将 -e 的值拆成参数，成对的单引号表示路径中的字面单引号。
ssh_key=${DOCS_KEY//\'/\'\'}
rsync_options=(-az --delete -s -e "ssh -i '$ssh_key' -o StrictHostKeyChecking=accept-new")
if [[ "${DRY_RUN:-0}" == 1 ]]; then
  rsync_options+=(-n)
fi

rsync "${rsync_options[@]}" -- "${docs_source%/}/" "$DOCS_HOST:${DOCS_TARGET%/}/"
