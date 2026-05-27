import Link from 'next/link'

const examples = [
  {
    href: '/csr',
    title: 'CSR (Client-Side Rendering)',
    description:
      'ブラウザのJSがデータ取得・描画を行う。サーバーは空のHTMLを返すだけ。',
    badge: "'use client'",
  },
  {
    href: '/ssr',
    title: 'SSR (Server-Side Rendering)',
    description:
      'リクエストのたびにサーバーが描画してHTMLを返す。データは常に最新。',
    badge: 'Suspense',
  },
  {
    href: '/ssg',
    title: 'SSG (Static Site Generation)',
    description:
      'ビルド時に一度だけHTML生成。全ユーザーが同じHTMLを受け取る。',
    badge: "'use cache'",
  },
  {
    href: '/isr',
    title: 'ISR (Incremental Static Regeneration)',
    description:
      '静的HTMLを一定期間ごとにバックグラウンドで再生成する。',
    badge: "'use cache' + cacheLife",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto font-mono">
      <h1 className="text-2xl font-bold mb-2">Next.js レンダリング方式デモ</h1>
      <p className="text-gray-600 mb-8 text-sm">
        各ページを開いてリロードし、タイムスタンプの変化を観察しよう
      </p>
      <div className="flex flex-col gap-3">
        {examples.map(({ href, title, description, badge }) => (
          <Link
            key={href}
            href={href}
            className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h2 className="font-semibold">{title}</h2>
              <span className="text-xs px-1.5 py-0.5 bg-gray-100 rounded font-mono text-gray-600">
                {badge}
              </span>
            </div>
            <p className="text-sm text-gray-600">{description}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
