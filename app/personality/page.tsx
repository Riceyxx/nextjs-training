import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { StaticPhoto, StaticGallery } from "@/components/photo-gallery";
import { Sun, Smile, Trophy, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "性格編 | ようこそ私の世界へ",
  description: "明るい・ポジティブ・面白い・頑張り屋さん・ストレート",
};

export default function PersonalityPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="性格編" />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Section 1: 明るい、ポジティブ */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Sun className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">明るい、ポジティブ</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <p className="text-primary leading-relaxed font-medium">
                  心の天気予報は基本的に☀️
                  <span className="text-muted-foreground text-sm block mt-1">
                    （同期に「曇りの日はあったの？」って聞かれたことある）
                  </span>
                </p>
                <ul className="space-y-2 text-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">-</span>
                    <span>どんなことに対しても、すべてをポジティブに捉える超前向きな人間</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">-</span>
                    <span>悪意とは無縁の、善意の塊のような人</span>
                  </li>
                </ul>
              </div>
              <div className="flex-shrink-0">
                <StaticPhoto src="/photos/personality-1.jpg" size="lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 面白い */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Smile className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">面白い</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <p className="text-primary leading-relaxed font-medium">
                  自称・世界一面白い人
                </p>
                <p className="text-foreground leading-relaxed">
                  <span className="text-primary">-</span> 今までの人生で、自分より面白い人にほとんど会ったことがない
                </p>
              </div>
              <div className="flex-shrink-0">
                <StaticGallery srcs={["/photos/funny-1.jpg", "/photos/funny-2.jpg"]} />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: 頑張り屋さん */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">頑張り屋さん</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <p className="text-foreground leading-relaxed font-medium text-primary">
                  難しく感じるものほど、挑戦したくなる人間
                </p>
                <ul className="space-y-2 text-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">-</span>
                    <span>学生時代に独学で、一年で日本語を習得できた</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">-</span>
                    <span>
                      文系から文理融合の心理学に進んで、統計学に苦戦していた日々が続いたが、何度も挑戦して、やっと習得できた
                      <span className="text-muted-foreground text-sm block mt-1">
                        （バイトで学生に心理統計を教えていた）
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex-shrink-0">
                <StaticGallery srcs={["/photos/hardworker-1.jpg", "/photos/hardworker-2.jpg"]} />
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: ストレート */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">ストレート</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="space-y-4">
              <p className="text-primary leading-relaxed font-medium">
                基本的に自分の考えをすぐ素直に伝えるタイプ
              </p>
              <div className="bg-secondary/50 rounded-lg p-4 border-l-4 border-primary space-y-4">
                <p className="text-foreground leading-relaxed">
                  <span className="text-primary">-</span> 修士の進学面接で、なぜこの先生を志望したのかが聞かれ、私は大真面目に
                  <span className="font-medium">「OO先生は爽やかな人だと感じたからです」</span>
                  と答えたら、面接官の先生たちが全員で大爆笑した
                </p>
                <p className="text-foreground leading-relaxed">
                  <span className="text-primary">-</span> 初めて博士の指導教員と面談したときのこと。研究計画書などの真面目な相談をいろいろと終えたあと、
                  <span className="font-medium">「もしお時間があったら、少しお喋りしましょうか」</span>
                  と声をかけた
                </p>
              </div>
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
