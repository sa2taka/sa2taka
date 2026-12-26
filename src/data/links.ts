export type Link = {
  /** Must appear in `href`: it is picked out in the address that the page shows. */
  name: string
  href: string
  description: string
}

export const blog: Link = {
  name: 'blog',
  href: 'https://blog.sa2taka.com',
  description: '「言葉の向こうに世界を見る」。設計、TypeScript、テストの話を中心に書いています。',
}

export const tools: Link[] = [
  {
    name: 'word-search',
    href: 'https://word-search.sa2taka.com',
    description: '端末内の辞書をオフラインで引けます。',
  },
  {
    name: 'barcode-reader',
    href: 'https://barcode-reader.sa2taka.com',
    description: '画像やクリップボードからバーコードを読み取ります。',
  },
  {
    name: 'mojibake-solver',
    href: 'https://mojibake-solver.sa2taka.com',
    description: '文字化けした文字列を、元の文字コードを推定して直します。',
  },
  {
    name: 'senryu-detector',
    href: 'https://senryu-detector.sa2taka.com',
    description: '文章にまぎれた五七五を見つけます。',
  },
  {
    name: 'shinrichi',
    href: 'https://shinrichi.sa2taka.com',
    description: '論理式から真理値表とカルノー図を作ります。',
  },
  {
    name: 'pdf-fox',
    href: 'https://github.com/sa2taka/pdf-fox',
    description: 'PDF を PNG に変換する、Node.js のコマンドとライブラリです。',
  },
]
