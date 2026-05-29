import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { StaticGallery } from "@/components/photo-gallery";
import { Code, Dumbbell, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "最近やっていること編 | ようこそ私の世界へ",
  description: "プログラミングの勉強・筋トレ",
};

export default function RecentPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="最近やっていること編" />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Section 1: プログラミングの勉強 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Code className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">プログラミングの勉強</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 space-y-6">
            <p className="text-foreground leading-relaxed">
              プログラミング完全初心者の私は今、技術研修で毎日脳みその限界を突破し、人類の限界を超えながら一生懸命に知識を吸収している。
            </p>

            <div className="bg-secondary/50 rounded-lg p-4 border-l-4 border-primary">
              <p className="text-foreground leading-relaxed">
                どれくらい凄いかというと、先々週の時点では
                <span className="font-medium text-primary">「サーバーって美味しいの？」</span>
                というレベルだった人間が、先輩や同期、そしてAIをこれでもかと使い倒した結果、気がつけば
                <span className="font-medium text-primary">Reactでショッピングカートを実装</span>し、
                <span className="font-medium text-primary">Next.jsで簡単なウェブサイトを作れる</span>ようになってしまった。
              </p>
            </div>

            <div className="flex items-start gap-3 bg-accent/30 rounded-lg p-4">
              <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <p className="text-foreground leading-relaxed italic">
                「どんな環境でも、すべてを前向きに捉えて楽しむ」。私の心の天気予報がいつも「晴れ」だからこそ起こせる、ちょっとした奇跡のストーリーだ。
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: 筋トレ */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">筋トレ</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 space-y-6">
            <div>
              <p className="text-foreground leading-relaxed mb-4">
                学生時代はパーソナルジムに通っていたが、最近は家でダンベルを使って徹底的に、
                <span className="font-medium text-primary">週3回ほどのペース</span>で筋トレをしている。
              </p>
              <StaticGallery srcs={["/photos/gym-1.jpg", "/photos/gym-2.jpg"]} />
            </div>

            <div className="border-t border-border pt-6">
              <p className="text-foreground leading-relaxed mb-4 font-medium">
                あの頃の全盛期に戻りたい。
              </p>
              <StaticGallery srcs={["/photos/prime-1.jpg", "/photos/prime-2.jpg"]} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary/50 border-t border-border">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-sm">
            心の天気予報はいつも晴れ
          </p>
        </div>
      </footer>
    </div>
  );
}
