import { BackButton, SectionCard, PhotoGrid } from '@/app/_components/blog'

export default function FoodPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <main className="max-w-3xl mx-auto px-6 py-16">
        <BackButton />

        <h1 className="text-4xl font-bold text-center text-orange-600 mb-3">🍽️ 好きな食べ物編 🍽️</h1>
        <p className="text-center text-gray-600 text-lg mb-10">
          基本的にお肉🥩大好き！！
        </p>

        <SectionCard title="🇯🇵 日本料理">
          <div className="space-y-4 text-gray-700 text-sm leading-7">
            <p>焼肉、ラーメン、もつ鍋…</p>
            <PhotoGrid captions={['焼肉', 'ラーメン', 'もつ鍋']} />
          </div>
        </SectionCard>

        <SectionCard title="🇰🇷 韓国料理">
          <div className="space-y-4 text-gray-700 text-sm leading-7">
            <p>サムギョプサル、キンパ、冷麺…</p>
            <PhotoGrid captions={['サムギョプサル', 'キンパ', '冷麺']} />
          </div>
        </SectionCard>

        <SectionCard title="🇹🇭 タイ料理">
          <div className="space-y-4 text-gray-700 text-sm leading-7">
            <p>ガパオ、トムヤムクン、パッタイ…</p>
            <PhotoGrid captions={['ガパオ', 'トムヤムクン', 'パッタイ']} />
          </div>
        </SectionCard>

        <SectionCard title="🇨🇳 中華料理　〜故郷（広東省）の美食編〜">
          <PhotoGrid
            captions={[
              '広東料理 ①',
              '広東料理 ②',
              '広東料理 ③',
              '広東料理 ④',
              '広東料理 ⑤',
              '広東料理 ⑥',
            ]}
          />
        </SectionCard>
      </main>
    </div>
  )
}
