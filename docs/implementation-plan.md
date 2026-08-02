# Inspire App 実装計画

## 概要

テクノ音楽制作者向けのインスピレーション生成Webアプリ。  
ワンクリックでランダムなお題を生成し、PNG保存できるシンプルなSPA。

---

## 技術スタック

| 要素 | 採用技術 | 備考 |
|---|---|---|
| フレームワーク | Nuxt 3 (SPA mode) | `ssr: false` |
| スタイリング | UnoCSS | Nuxt公式モジュールあり |
| PNG出力 | html2canvas | フォント再現性が高い |
| PWA | @vite-pwa/nuxt | オフライン対応・ホーム画面追加 |
| デプロイ | GitHub Pages | `nuxt generate` + gh-pages |

---

## Nuxt設定方針

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  ssr: false,
  modules: [
    '@vite-pwa/nuxt',
    '@unocss/nuxt',
  ],
  pwa: {
    manifest: {
      name: 'Inspire',
      short_name: 'Inspire',
      theme_color: '#0a0a0a',
      background_color: '#0a0a0a',
      display: 'standalone',
      icons: [/* 192x192, 512x512 */],
    },
    workbox: {
      navigateFallback: '/',
    },
  },
})
```

---

## 画面構成

```
┌─────────────────────────────────┐
│  INSPIRE                [🎲 生成] │
├─────────────────────────────────┤
│  🎨 カラー                        │
│  #1A1A2E  ミッドナイトブルー        │
│  #FF6B35  バーントオレンジ          │
├─────────────────────────────────┤
│  🔷 テクスチャ / 図形               │
│  ヘキサゴングリッド                  │
├─────────────────────────────────┤
│  💬 キーワード                      │
│  冷たい  /  工場  /  鼓動する        │
├─────────────────────────────────┤
│  🎵 音楽パラメータ                   │
│  BPM: 138  Key: F# minor         │
│  Scale: Dorian  Texture: Acid    │
├─────────────────────────────────┤
│  🎸 コード進行                      │
│  i → VI → III → VII              │
│  (Fm → D♭ → A♭ → E♭)            │
├─────────────────────────────────┤
│  ⚡ 制約ルール                      │
│  「ハイハットのみでグルーヴを作る」     │
├─────────────────────────────────┤
│  📝 メモ欄 (自由記述)               │
│  ________________________        │
├─────────────────────────────────┤
│  [📷 PNG保存]  [🔄 部分再生成]      │
└─────────────────────────────────┘
```

---

## ランダム生成カテゴリ詳細

### 1. カラー（1〜2色）
- カラーコード + 日本語色名のペア
- テクノ向け: ダーク系・ネオン系・モノクロ系を重点的に収録
- 例: `#0D0D0D 漆黒`, `#00FF41 マトリックスグリーン`, `#FF0080 ホットピンク`

### 2. テクスチャ / 図形
- グリッド、ノイズ、波形、ヘキサゴン、コンクリート、錆、霧、回路基板 など

### 3. キーワード（3語）
- 形容詞 + 名詞 + 動詞（現在分詞）の組み合わせ
- 例: 「冷たい / 工場 / 鼓動する」「暗い / 地下鉄 / 反響する」

### 4. 音楽パラメータ
- **BPM帯**: 120-130 / 130-140 / 140-150 / 150-160
- **キー**: 全12キー（シャープ/フラット表記）
- **スケール**: Minor, Dorian, Phrygian, Locrian, Minor Pentatonic
- **テクスチャ**: Acid, Deep, Techno, Industrial, Ambient, Glitch, Hypnotic

### 5. コード進行（テクノ向け）
- ローマ数字表記 + 実音表記を両方表示
- キーに連動して実音を自動計算
- 詳細は [chord-progressions.md](./chord-progressions.md) 参照

### 6. 制約ルール（ボーナス）
- 制作上の縛りを1つランダムに提示
- 例: 「3音以内のメロディ」「単一のシンセのみ」「4小節ループ限定」

---

## コンポーネント設計

```
app/
├── components/
│   ├── InspirationCard.vue      # メインカード全体
│   ├── ColorChip.vue            # カラー表示
│   ├── MusicParams.vue          # BPM/Key/Scale/Texture
│   ├── ChordProgression.vue     # コード進行表示
│   ├── KeywordDisplay.vue       # キーワード3語
│   └── MemoField.vue            # テキストメモ
├── composables/
│   ├── useInspiration.ts        # 生成ロジック
│   ├── useChords.ts             # コード計算
│   └── usePngExport.ts          # html2canvas PNG出力
├── data/
│   ├── colors.ts                # カラーリスト
│   ├── keywords.ts              # キーワードリスト
│   ├── textures.ts              # テクスチャリスト
│   ├── chordProgressions.ts     # コード進行パターン
│   └── constraints.ts           # 制約ルールリスト
└── pages/
    └── index.vue                # メインページ
```

---

## PNG出力仕様

- `html2canvas` でカード全体をキャプチャ
- ファイル名: `inspire_YYYYMMDD_HHMMSS.png`
- 解像度: 2x (retina対応)
- メモ欄の内容も含める

---

## PWA対応

- オフライン動作: ワードリストはすべてビルド時にバンドルされるため、完全オフライン対応可能
- ホーム画面追加: `display: standalone` でネイティブアプリ風に
- アイコン: 192x192 / 512x512 の2サイズ用意

---

## GitHub Pages デプロイ手順

```bash
# ビルド
npm run generate

# gh-pagesブランチにデプロイ
npx gh-pages -d .output/public
```

`nuxt.config.ts` に `app.baseURL` の設定が必要（リポジトリ名に合わせる）。

---

## 実装優先順位

1. [ ] nuxt.config.ts の SPA/PWA 設定
2. [ ] ワードリスト (data/*.ts) の作成
3. [ ] useInspiration.ts の生成ロジック
4. [ ] useChords.ts のコード計算ロジック
5. [ ] InspirationCard.vue の UI実装
6. [ ] usePngExport.ts の PNG出力
7. [ ] PWAアイコン・マニフェスト調整
8. [ ] GitHub Pages デプロイ設定
