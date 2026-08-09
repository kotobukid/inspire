# GitHub Pages へのパブリッシュ手順

このプロジェクトは `master` ブランチで開発し、`pub` ブランチにビルド成果物をデプロイして GitHub Pages で公開する構成です。

## ブランチ構成

| ブランチ | 用途 |
|----------|------|
| `master` | ソースコード（開発用） |
| `pub`    | ビルド成果物（GitHub Pages 公開用） |

## デプロイ手順

### 1. masterブランチで開発・ビルド

```bash
git checkout master

# 開発・変更を加える
# ...

# Nuxt アプリをビルド（静的ファイルを生成）
npm run generate
```

ビルド成果物は `.output/public/` ディレクトリに出力されます。

### 2. pubブランチにビルド成果物をコピー

```bash
git checkout pub

# .output/public の内容をpubブランチのルートにコピー
cp -r .output/public/. .

# ステージング・コミット
git add -A
git commit -m "deploy"
```

### 3. GitHub へプッシュ

SSH キーが設定されている場合:

```bash
git push origin pub
```

SSH キーが未設定で GitHub CLI 認証済みの場合:

```bash
git -c credential.helper='!gh auth git-credential' push github pub
```

### 4. masterブランチに戻る

```bash
git checkout master
```

## GitHub Pages の設定

リポジトリの Settings → Pages で以下を設定してください:

- **Source**: Deploy from a branch
- **Branch**: `pub` / `(root)`

## 注意事項

- `pub` ブランチには **ソースコードをコミットしない**。ビルド成果物のみを管理する。
- `master` ブランチへの変更は `pub` ブランチに直接影響しない。デプロイ時に手動でビルド・コピーを行う。
- `.gitignore` により `node_modules/`, `.idea/`, `.nuxt/`, `.output/`, `dist/` は `master` ブランチでは追跡されない。
