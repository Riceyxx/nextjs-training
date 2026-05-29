import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { StaticPhoto, StaticGallery } from "@/components/photo-gallery";
import { Tv, Plane, MessageSquare, Camera, Dumbbell } from "lucide-react";

export const metadata: Metadata = {
  title: "趣味編 | ようこそ私の世界へ",
  description: "アニメ・旅行・お喋り・写真撮影・運動",
};

export default function HobbiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="趣味編" />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Section 1: アニメ */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Tv className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">アニメ</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="space-y-4">
              <p className="text-foreground leading-relaxed">
                JOJO、ハイキュー、進撃の巨人…
              </p>
              <p className="text-foreground leading-relaxed">
                ミーハーじゃないが、最近は
                <span className="text-primary font-medium">「とんがり帽子のアトリエ」</span>
                <span className="text-primary font-medium">「黄泉のツガイ」</span>
                <span className="text-primary font-medium">「杖と剣のウィストリア」</span>
                <span className="text-primary font-medium">「ドロヘドロ」</span>
                を観ている
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: 旅行 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Plane className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">旅行</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 space-y-6">
            {/* 経県値 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <p className="text-foreground leading-relaxed">
                  経県値での実績 → <span className="text-2xl font-bold text-primary">109点</span>
                </p>
              </div>
              <div className="flex-shrink-0">
                <StaticPhoto src="/photos/keiken-1.jpg" size="md" />
              </div>
            </div>

            {/* 東北旅行 */}
            <div className="border-t border-border pt-6">
              <p className="text-foreground leading-relaxed mb-4">
                学生時代の最後は、<span className="font-medium text-primary">東北旅行（秋田、青森、仙台）</span>をめっちゃ楽しんだ
              </p>
              <StaticGallery srcs={["/photos/tohoku-1.jpg", "/photos/tohoku-2.jpg", "/photos/tohoku-3.jpg"]} />
            </div>

            {/* ゴールデンウィーク */}
            <div className="border-t border-border pt-6">
              <p className="text-foreground leading-relaxed mb-4">
                最近のゴールデンウィークでは、<span className="font-medium text-primary">群馬県の奥四万湖や四万温泉</span>に行った
              </p>
              <StaticGallery srcs={["/photos/gunma-1.jpg", "/photos/gunma-2.jpg", "/photos/gunma-3.jpg"]} />
            </div>
          </div>
        </section>

        {/* Section 3: お喋り */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">お喋り</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 space-y-6">
            {/* 日本語サロン */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <p className="text-foreground leading-relaxed font-medium">日本語サロンへの参加</p>
              </div>
              <div className="flex-shrink-0">
                <StaticGallery srcs={["/photos/salon-1.jpg", "/photos/salon-2.jpg"]} />
              </div>
            </div>

            {/* フォークダンス */}
            <div className="border-t border-border pt-6 flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <p className="text-foreground leading-relaxed font-medium">フォークダンスへの参加</p>
              </div>
              <div className="flex-shrink-0">
                <StaticGallery srcs={["/photos/folkdance-1.jpg", "/photos/folkdance-2.jpg", "/photos/folkdance-3.jpg"]} />
              </div>
            </div>

            {/* 学会発表 */}
            <div className="border-t border-border pt-6 flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <p className="text-foreground leading-relaxed font-medium">学会発表</p>
              </div>
              <div className="flex-shrink-0">
                <StaticGallery srcs={["/photos/conference-1.jpg", "/photos/conference-2.jpg", "/photos/conference-3.jpg"]} />
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: 写真撮影 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Camera className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">写真撮影</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <p className="text-foreground leading-relaxed">
              写真撮影全般が好きだけど、実は<span className="font-medium text-primary">撮られる方をもっと愛している</span>
            </p>
          </div>
        </section>

        {/* Section 5: 運動 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">運動</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <p className="text-foreground leading-relaxed mb-4">
              チームプレイの運動が苦手で、個人でゆっくりできる系が好き
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-foreground">
                水泳
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-foreground">
                ジョギング
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-medium">
                筋トレ（最近はこれがメイン）
              </span>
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
