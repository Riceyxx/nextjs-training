'use client'

import Link from 'next/link'

const navButtons = [
  { href: '/personality', label: '性格', emoji: '✨', sub: '私の性格について' },
  { href: '/hobbies', label: '趣味', emoji: '🎨', sub: '好きなことや趣味' },
  { href: '/food', label: '好きな食べ物', emoji: '🍽️', sub: 'お気に入りのグルメ' },
  { href: '/recent', label: '最近やっていること', emoji: '🌟', sub: '最近の活動記録' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-purple-50">
      <main className="max-w-3xl mx-auto px-6 py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            ようこそ私の世界へ
          </h1>
          <p className="text-gray-500 text-base md:text-lg italic">
            〜自称・世界一面白い人間の、いつでも心は晴れ模様ブログ〜
          </p>
        </header>

        <section className="bg-white rounded-3xl shadow-md p-8 mb-12 flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="w-40 h-52 bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2">
              <span className="text-3xl">🙋‍♀️</span>
              <span className="text-gray-400 text-xs text-center px-2">プロフィール写真</span>
            </div>
          </div>

          <div className="flex-1 space-y-3 text-gray-700">
            <InfoRow label="名前" value="范 殷欣（ハン　インシン）" />
            <InfoRow label="出身" value="中国　広東省広州市" />
            <InfoRow label="職種" value="データサイエンティスト" />
            <div>
              <p className="font-semibold text-gray-600 text-sm mb-2">経歴</p>
              <div className="space-y-1.5 text-sm leading-6 ml-1 text-gray-700">
                <p>📚 2016〜2020　中国の大学　政治学部</p>
                <p>🎓 2021〜2023　東京都立大学　心理学専攻　修士課程</p>
                <p>🔬 2023〜2026　お茶の水女子大学　心理学専攻　博士課程</p>
              </div>
            </div>
          </div>
        </section>

        <nav className="flex flex-col gap-4 max-w-sm mx-auto">
          {navButtons.map((btn) => (
            <Link
              key={btn.href}
              href={btn.href}
              className="group flex items-center gap-4 bg-white hover:bg-rose-50 border-2 border-rose-100 hover:border-rose-300 rounded-2xl px-6 py-4 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="text-2xl">{btn.emoji}</span>
              <div>
                <p className="font-bold text-gray-800 group-hover:text-rose-600 transition-colors">
                  {btn.label}
                </p>
                <p className="text-xs text-gray-400">{btn.sub}</p>
              </div>
              <span className="ml-auto text-gray-300 group-hover:text-rose-400 text-xl">›</span>
            </Link>
          ))}
        </nav>
      </main>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 items-baseline">
      <span className="font-semibold text-gray-600 text-sm w-14 shrink-0">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  )
}
