import { BackButton, SectionCard, PhotoSlot, PhotoRow } from '@/app/_components/blog'

export default function PersonalityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50">
      <main className="max-w-3xl mx-auto px-6 py-16">
        <BackButton />

        <h1 className="text-4xl font-bold text-center text-amber-600 mb-10">✨ 性格編 ✨</h1>

        <SectionCard title="☀️ 明るい・ポジティブ">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-2 text-gray-700 text-sm leading-7">
              <p className="italic text-amber-600 font-medium">
                心の天気予報は基本的に☀️（同期に「曇りの日はあったの？」って聞かれたことある）
              </p>
              <p>・どんなことに対しても、すべてをポジティブに捉える超前向きな人間</p>
              <p>・悪意とは無縁の、善意の塊のような人</p>
            </div>
            <PhotoSlot caption="ポジティブな一枚" />
          </div>
        </SectionCard>

        <SectionCard title="😄 面白い">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-2 text-gray-700 text-sm leading-7">
              <p className="font-semibold text-gray-800">自称・世界一面白い人</p>
              <p>今までの人生で、自分より面白い人にほとんど会ったことがない</p>
            </div>
            <PhotoRow captions={['面白い一枚 ①', '面白い一枚 ②']} />
          </div>
        </SectionCard>

        <SectionCard title="💪 頑張り屋さん">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-2 text-gray-700 text-sm leading-7">
              <p className="font-semibold text-gray-800">難しく感じるものほど、挑戦したくなる人間</p>
              <p>・学生時代に独学で、一年で日本語を習得できた</p>
              <p>
                ・文系から文理融合の心理学に進んで、統計学に苦戦していた日々が続いたが、何度も挑戦して、やっと習得できた（バイトで学生に心理統計を教えていた）
              </p>
            </div>
            <PhotoRow captions={['挑戦の一枚 ①', '挑戦の一枚 ②']} />
          </div>
        </SectionCard>

        <SectionCard title="💬 ストレート">
          <div className="space-y-3 text-gray-700 text-sm leading-7">
            <p className="font-semibold text-gray-800">基本的に自分の考えをすぐ素直に伝えるタイプ</p>
            <p>
              ・修士の進学面接で、なぜこの先生を志望したのかが聞かれ、私は大真面目に
              「OO先生は爽やかな人だと感じたからです」と答えたら、面接官の先生たちが全員で大爆笑した
            </p>
            <p>
              ・初めて博士の指導教員と面談したときのこと。研究計画書などの真面目な相談をいろいろと終えたあと、「もしお時間があったら、少しお喋りしましょうか」と声をかけた
            </p>
          </div>
        </SectionCard>
      </main>
    </div>
  )
}
