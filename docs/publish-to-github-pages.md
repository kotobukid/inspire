# GitHub Pages へのパブリッシュ手順

このプロジェクトは `master` ブランチで開発し、`pub` ブランチにビルド成果物をデプロイして GitHub Pages で公開する構成です。

## ブランチ構成

| ブランチ | 用途 |
|----------|------|
| `master` | ソースコード（開発用） |
| `pub`    | ビルド成果物（GitHub Pages 公開用） |

## デプロイ手順

`master` ブランチのクリーンな作業ツリーで、次のコマンドを実行します。

```bash
npm run publish:pages
```

スクリプトは静的ファイルを `.output/public/` に生成し、リモートの `pub` ブランチを元にした一時 worktree へ公開物だけを配置します。既存の `CNAME` を維持してコミット・プッシュし、一時 worktree を削除します。メインの作業ツリーではブランチを切り替えないため、完了後も `master` のままです。途中でエラーが発生した場合は、その時点で停止して公開ブランチを更新しません。

通常は SSH の `origin` へプッシュします。HTTPS の `github` を使用する場合は、次のようにリモートを指定できます。

```bash
DEPLOY_REMOTE=github npm run publish:pages
```

## GitHub Pages の設定

リポジトリの Settings → Pages で以下を設定してください:

- **Source**: Deploy from a branch
- **Branch**: `pub` / `(root)`

## 注意事項

- `pub` ブランチには **ソースコードをコミットしない**。ビルド成果物のみを管理する。
- `master` ブランチへの変更は `pub` ブランチに直接影響しない。デプロイ時に手動でビルド・コピーを行う。
- `.gitignore` により `node_modules/`, `.idea/`, `.nuxt/`, `.output/`, `dist/` は `master` ブランチでは追跡されない。
