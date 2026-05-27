import { BackButton, SectionCard, PhotoRow } from '@/app/_components/blog'

export default function RecentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      <main className="max-w-3xl mx-auto px-6 py-16">
        <BackButton />

        <h1 className="text-4xl font-bold text-center text-emerald-600 mb-10">🌟 最近やっている編 🌟</h1>

        <SectionCard title="💻 プログラミングの勉強">
          <div className="space-y-4 text-gray-700 text-sm leading-7">
            <p>
              プログラミング完全初心者の私は今、技術研修で毎日脳みその限界を突破し、人類の限界を超えながら一生懸命に知識を吸収している。
            </p>
            <p>
              どれくらい凄いかというと、先々週の時点では「サーバーって美味しいの？」というレベルだった人間が、先輩や同期、そしてAIをこれでもかと使い倒した結果、気がつけばReactでショッピングカートを実装し、Next.jsで簡単なウェブサイトを作れるようになってしまった。
            </p>
            <p className="italic text-emerald-700 font-medium">
              「どんな環境でも、すべてを前向きに捉えて楽しむ」。私の心の天気予報がいつも『晴れ』だからこそ起こせる、ちょっとした奇跡のストーリーだ。
            </p>
            <div className="pt-2">
              <PhotoRow
                captions={[
                  '学習の記録 ①',
                  '学習の記録 ②',
                  '学習の記録 ③',
                  '学習の記録 ④',
                ]}
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="🏋️ 筋トレ">
          <div className="space-y-6 text-gray-700 text-sm leading-7">
            <div>
              <p className="mb-3">
                学生時代はパーソナルジムに通っていたが、最近は家でダンベルを使って徹底的に、週3回ほどのペースで筋トレをしている。
              </p>
              <PhotoRow captions={['筋トレの記録 ①', '筋トレの記録 ②']} />
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="italic text-gray-600 mb-3">あの頃の全盛期に戻りたい。</p>
              <PhotoRow captions={['全盛期の記録 ①', '全盛期の記録 ②']} />
            </div>
          </div>
        </SectionCard>
      </main>
    </div>
  )
}
