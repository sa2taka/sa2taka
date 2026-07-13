export type Project = {
  slug: string
  name: string
  href: string
  description: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'blog',
    name: 'blog',
    href: 'https://blog.sa2taka.com',
    description: '技術ブログ「言葉の向こうに世界を見る」。設計・TypeScript・テストを中心に書いています。',
    featured: true,
  },
  {
    slug: 'word-search',
    name: 'word-search',
    href: 'https://word-search.sa2taka.com',
    description: '端末内の辞書をオフラインで引ける、ローカル辞書検索ツール。',
  },
  {
    slug: 'barcode-reader',
    name: 'barcode-reader',
    href: 'https://barcode-reader.sa2taka.com',
    description: '画像・クリップボード・貼り付けからバーコードを読み取るツール。',
  },
  {
    slug: 'svg-table-editor',
    name: 'svg-table-editor',
    href: 'https://svg-table-editor.sa2taka.com',
    description: 'SVG として書き出せるテーブルエディタ。',
  },
  {
    slug: 'mojibake-solver',
    name: 'mojibake-solver',
    href: 'https://mojibake-solver.sa2taka.com',
    description: '文字化けした文字列から、元のエンコーディングを推定して復元するツール。',
  },
  {
    slug: 'senryu-detector',
    name: 'senryu-detector',
    href: 'https://senryu-detector.sa2taka.com',
    description: '文章の中に潜む五七五（川柳）を見つけ出す検出器。',
  },
  {
    slug: 'shinrichi',
    name: 'shinrichi',
    href: 'https://shinrichi.sa2taka.com',
    description: '論理式から真理値表を生成する、論理演算のためのツール。',
  },
  {
    slug: 'pnake',
    name: 'pnake',
    href: 'https://pnake.sa2taka.com',
    description: 'PDF を扱う開発者向けツール（PDF DevTools）。',
  },
]
