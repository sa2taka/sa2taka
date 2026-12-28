# 開発メモ

ルートの README は GitHub のプロフィールに表示されるので、開発の話はここに書く。

## コマンド

```sh
pnpm install
pnpm dev        # 開発サーバー
pnpm build      # 型チェックと本番ビルド（dist/ に出力）
pnpm preview    # ビルドしたものを確認
```

## 仕組み

速さを優先して、ページは HTML 1 枚にまとめている。

- `src/page.tsx` 以下の React はビルド時に HTML を作るためだけに使う。ブラウザには送らない（`vite.config.ts` の `prerender`）。
- CSS、スクリプト、フォントは `index.html` に埋め込む（同 `inlineAssets`）。
- フォントはビルドのたびに、ページで使っている文字だけに絞る（同 `subsetFonts`）。文言を変えても手作業は要らない。
- ブラウザで動くのは `src/client/` だけ。アイコンの目を動かす。
- 動きは `transform` と `clip-path` で付ける。幅や位置を変えると、そのたびにレイアウトの計算が走る。

配信の設定は `public/_headers` にある。

- HTML は 10 分だけブラウザに残す。その間の再訪問は通信なしで開くが、公開した直後は、10 分以内に見た人には前の版が出る。再読み込みすれば新しくなる。
- `*.sa2taka.com` へのリンクは、マウスを乗せるか指が触れた時点で先に読み込む（Chrome 系だけ）。
- `sa2taka.com` は常に HTTPS で開かせる（HSTS、1 年）。

## 内容を変える

- ブログとツールの一覧: `src/data/links.ts`
- 名前、ハンドル、紹介文: `src/data/profile.ts`
- ページタイトルと OGP: `index.html`（上の 2 つとは連動しない）

## アイコンの目

- アイコンは元の AA をなぞった SVG（`src/components/Portrait.tsx`）。
- `whoami` を打つと AA が出て目が開くまでの動きは CSS だけで、1.2 秒で終わる。文字は最初から読める。
- 目は、最初にスクロールするまで AA の一部のまま。開いた時点でスクリプトが目を動かすと、ブラウザが先読みしたページなどで目が消えることがある。
- スクロールすると目だけがトップバーへ移り、マウスやタップした場所を見続ける（`src/client/eyes.ts`）。
- OS の「視差効果を減らす」が有効なら、酔いにつながる大きな動きだけを止める。目はトップバーへ移動せず、着いた先で開く。オープニングと、タップした場所を見る動きは残す。
- favicon も同じ目。16px では輪郭の線が潰れるので、眉と黒目だけの絵にしている。元の絵は `docs/favicon/` にあり、`public/favicon.ico`（16、32、48px）と `public/apple-touch-icon.png`（180px）はそこから書き出したもの。

## 守っている基準

| 項目 | 基準 |
|---|---|
| 文字のコントラスト | 7:1 以上（WCAG AAA） |
| リンクとボタンの大きさ | 44px 以上（WCAG AAA） |
| 自動で動くもの | 5 秒以内に止まる（WCAG 2.2.2） |
| 横スクロール | 幅 320px まで出ない（WCAG 1.4.10） |
| 読み込み中のずれ（CLS） | 0 |
| 転送量 | 14KB 以内（最初の 1 往復で届く量） |

## フォント

`src/fonts/jetbrains-mono-ascii.woff2` は JetBrains Mono の Regular から英数字と記号だけを抜いたもの。ビルドではここからさらに絞る。
作り直すときは fonttools を使う。

```sh
pyftsubset JetBrainsMono-Regular.ttf --unicodes=U+20-7E,U+A9 --layout-features= \
  --no-hinting --desubroutinize --flavor=woff2 \
  --output-file=src/fonts/jetbrains-mono-ascii.woff2
```

## デプロイ

`main` に push すると、Cloudflare の Workers Builds がビルドして https://sa2taka.com に公開する。
Worker は `sa2taka-home` で、ドメインなどの設定は `wrangler.jsonc` にある。

ビルドの設定は Cloudflare の管理画面（`sa2taka-home` → Settings → Builds）にある。

| 項目 | 値 |
|---|---|
| Production branch | `main` |
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |
| API token | `word-search build token`（`word-search` と共用。消すと両方の公開が止まる） |

手元から公開するときは次のとおり。

```sh
pnpm build
npx wrangler deploy
```
