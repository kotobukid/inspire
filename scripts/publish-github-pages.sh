#!/usr/bin/env bash

set -euo pipefail

readonly source_branch="master"
readonly publish_branch="pub"
readonly remote="${DEPLOY_REMOTE:-origin}"
readonly commit_message="${DEPLOY_COMMIT_MESSAGE:-Deploy GitHub Pages}"

project_root=$(git rev-parse --show-toplevel)
cd "$project_root"

if [[ $(git branch --show-current) != "$source_branch" ]]; then
  printf 'エラー: %s ブランチで実行してください。\n' "$source_branch" >&2
  exit 1
fi

if [[ -n $(git status --porcelain --untracked-files=normal) ]]; then
  printf 'エラー: コミットされていない変更があります。作業ツリーをクリーンにしてから実行してください。\n' >&2
  exit 1
fi

if ! git remote get-url "$remote" >/dev/null 2>&1; then
  printf 'エラー: Git remote "%s" がありません。\n' "$remote" >&2
  exit 1
fi

printf '静的サイトを生成しています...\n'
npm run generate

readonly public_dir="$project_root/.output/public"
if [[ ! -f "$public_dir/index.html" || ! -d "$public_dir/_nuxt" ]]; then
  printf 'エラー: .output/public に必要な生成物がありません。\n' >&2
  exit 1
fi

printf '%s/%s の最新状態を取得しています...\n' "$remote" "$publish_branch"
git fetch "$remote" "$publish_branch"

deploy_parent=$(mktemp -d)
readonly deploy_dir="$deploy_parent/$publish_branch"

cleanup() {
  git -C "$project_root" worktree remove --force "$deploy_dir" >/dev/null 2>&1 || true
  rm -rf "$deploy_parent"
}
trap cleanup EXIT

git worktree add --detach "$deploy_dir" FETCH_HEAD

if [[ -f "$deploy_dir/CNAME" ]]; then
  cp "$deploy_dir/CNAME" "$deploy_parent/CNAME"
fi

git -C "$deploy_dir" rm -r --ignore-unmatch .
cp -a "$public_dir/." "$deploy_dir/"

if [[ -f "$deploy_parent/CNAME" ]]; then
  cp "$deploy_parent/CNAME" "$deploy_dir/CNAME"
fi

git -C "$deploy_dir" add -A

if git -C "$deploy_dir" diff --cached --quiet; then
  printf '公開内容に変更はありません。%s ブランチは更新しませんでした。\n' "$publish_branch"
  exit 0
fi

git -C "$deploy_dir" commit -m "$commit_message"
git -C "$deploy_dir" push "$remote" "HEAD:$publish_branch"

printf '%s/%s へのパブリッシュが完了しました。現在のブランチは %s です。\n' \
  "$remote" "$publish_branch" "$(git branch --show-current)"