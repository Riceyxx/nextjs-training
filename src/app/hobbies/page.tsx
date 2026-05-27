import { BackButton, SectionCard, PhotoRow } from '@/app/_components/blog'

export default function HobbiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-teal-50">
      <main className="max-w-3xl mx-auto px-6 py-16">
        <BackButton />

        <h1 className="text-4xl font-bold text-center text-sky-600 mb-10">🎨 趣味編 🎨</h1>

        <SectionCard title="📺 アニメ">
          <div className="space-y-2 text-gray-700 text-sm leading-7">
            <p className="font-semibold text-gray-800">JOJO、ハイキュー、進撃の巨人…</p>
            <p>
              ミーハーじゃないが、最近は『とんがり帽子のアトリエ』『黄泉のツガイ』
              『杖と剣のウィストリア』『ドロヘドロ』を観ている
            </p>
          </div>
        </SectionCard>

        <SectionCard title="✈️ 旅行">
          <div className="space-y-6 text-gray-700 text-sm leading-7">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <p className="font-semibold text-gray-800">経県値での実績　→ 109点</p>
              </div>
              <PhotoRow captions={['経県値マップ']} />
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="font-semibold text-gray-800 mb-3">
                学生時代の最後は、東北旅行（秋田、青森、仙台）をめっちゃ楽しんだ
              </p>
              <PhotoRow captions={['東北旅行 ①', '東北旅行 ②', '東北旅行 ③']} />
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="font-semibold text-gray-800 mb-3">
                最近のゴールデンウィークでは、群馬県の奥四万湖や四万温泉に行った
              </p>
              <PhotoRow captions={['奥四万湖・四万温泉 ①', '奥四万湖・四万温泉 ②', '奥四万湖・四万温泉 ③']} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="💬 お喋り">
          <div className="space-y-6 text-gray-700 text-sm leading-7">
            <div>
              <p className="font-semibold text-gray-800 mb-3">日本語サロンへの参加</p>
              <PhotoRow captions={['日本語サロン ①', '日本語サロン ②', '日本語サロン ③']} />
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="font-semibold text-gray-800 mb-3">フォークダンスへの参加</p>
              <PhotoRow captions={['フォークダンス ①', 'フォークダンス ②', 'フォークダンス ③']} />
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="font-semibold text-gray-800 mb-3">学会発表</p>
              <PhotoRow captions={['学会発表 ①', '学会発表 ②', '学会発表 ③']} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="📸 写真撮影">
          <div className="space-y-2 text-gray-700 text-sm leading-7">
            <p>写真撮影全般が好きだけど、実は撮られる方をもっと愛している</p>
          </div>
        </SectionCard>

        <SectionCard title="🏃 運動">
          <div className="space-y-2 text-gray-700 text-sm leading-7">
            <p>チームプレイの運動が苦手で、個人でゆっくりできる系が好き</p>
            <p>🏊‍♀️ 水泳</p>
            <p>🏃 ジョギング</p>
            <p>🏋️ 筋トレ（最近はこれがメイン）</p>
          </div>
        </SectionCard>
      </main>
    </div>
  )
}
