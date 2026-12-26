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

## アイコンの AA と目

トップはターミナルで `whoami` を打った体裁で、答えとしてアイコンの AA とプロフィールが出る。

- AA は元のアイコンをなぞった SVG（`src/components/Portrait.tsx`）。目だけは別の SVG（`src/components/Eyes.tsx`）で、黒目がマウスやタップの位置を追う。
- 開いたときの流れ（約 2.7 秒）は `src/components/Hero.module.css` にまとめてある。クリック・キー・スクロールで飛ばせる。
- スクロールすると目だけがトップバーへ移り、`>_` と入れ替わる（`src/hooks/useDock.ts`）。
- OS の「視差効果を減らす」が有効なら、打ち込みも追従もまばたきもせず、目は移動せずに切り替わる。

## 掲載プロジェクトの編集

`src/data/projects.ts` の配列を編集する。`featured: true` を付けたものが `main` として上部に大きく表示される。
プロフィール（名前・ハンドル・肩書き・各種リンク・タグライン）は `src/data/profile.ts`。
ページタイトルと OGP は連動しないので、`index.html` も合わせて直す。

## Cloudflare Pages へのデプロイ

- **Build command**: `pnpm build`
- **Build output directory**: `dist`
- 単一ページの静的サイトなので SPA フォールバックの設定は不要。
- カスタムドメイン `sa2taka.com` は Cloudflare Pages のダッシュボードから割り当てる。
