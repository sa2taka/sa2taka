# sa2taka.com

とっぷら（t0p_l1ght / sa2taka）のポートフォリオ / ホームページ。

- **技術構成**: React + Vite + TypeScript（SPA）
- **デザイン**: ダーク・ターミナル風、全面モノスペース（JetBrains Mono）
- **デプロイ先**: Cloudflare Pages を想定

## 開発

```sh
pnpm install
pnpm dev        # 開発サーバー
pnpm build      # 型チェック + 本番ビルド（dist/ に出力）
pnpm preview    # ビルド成果物のプレビュー
```

## アイコン

Hero のアバターには `public/avatar.png` を表示する（正方形推奨、144px 以上）。存在しない場合は `>_` のフォールバックが出る。

## 目

アイコンの目をなぞった SVG（`src/components/Eyes.tsx`）を、オープニングと背景に使っている。

- 読み込むと目だけが現れ、左右を見てまばたきしてから本文が出る（約 2 秒）。クリック・キー・スクロールで飛ばせる。
- その後は本文の後ろに残り、黒目がマウスやタップの位置を追う。
- OS の「視差効果を減らす」が有効なら、オープニングも追従もまばたきもしない。
- 背景での濃さは `src/styles/global.css` の `--eyes`。明るくすると文字が読みにくくなるので、コントラストを確認する。

## 掲載プロジェクトの編集

`src/data/projects.ts` の配列を編集する。`featured: true` を付けたものが `main` として上部に大きく表示される。
プロフィール（名前・ハンドル・肩書き・各種リンク・タグライン）は `src/data/profile.ts`。
ページタイトルと OGP は連動しないので、`index.html` も合わせて直す。

## Cloudflare Pages へのデプロイ

- **Build command**: `pnpm build`
- **Build output directory**: `dist`
- 単一ページの静的サイトなので SPA フォールバックの設定は不要。
- カスタムドメイン `sa2taka.com` は Cloudflare Pages のダッシュボードから割り当てる。
