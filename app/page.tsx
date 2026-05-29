import Link from "next/link";
import { Sun, Sparkles, Utensils, Code } from "lucide-react";
import { StaticPhoto } from "@/components/photo-gallery";

const navItems = [
  {
    title: "性格",
    href: "/personality",
    icon: Sun,
    description: "明るい・ポジティブ・面白い・頑張り屋さん・ストレート",
  },
  {
    title: "趣味",
    href: "/hobbies",
    icon: Sparkles,
    description: "アニメ・旅行・お喋り・写真撮影・運動",
  },
  {
    title: "好きな食べ物",
    href: "/food",
    icon: Utensils,
    description: "日本・韓国・タイ・中華料理",
  },
  {
    title: "最近やっていること",
    href: "/recent",
    icon: Code,
    description: "プログラミングの勉強・筋トレ",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-10 w-40 h-40 bg-accent/30 rounded-full blur-2xl" />

        <div className="container mx-auto px-4 py-12 md:py-20">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              ようこそ私の世界へ
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              〜自称・世界一面白い人間の、いつでも心は晴れ模様ブログ〜
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-primary">
              <Sun className="w-6 h-6 animate-pulse" />
              <span className="text-sm font-medium">心の天気予報：晴れ</span>
              <Sun className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Profile Section */}
          <div className="bg-card rounded-2xl shadow-lg border border-border p-6 md:p-10 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Profile Photo */}
              <div className="flex-shrink-0">
                <StaticPhoto src="/photos/profile.jpg" size="lg" />
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="font-medium text-muted-foreground min-w-[80px]">名前：</span>
                    <span className="text-foreground font-semibold text-lg">范 殷欣（ハン　インシン）</span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="font-medium text-muted-foreground min-w-[80px]">出身：</span>
                    <span className="text-foreground">中国　広東省広州市</span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="font-medium text-muted-foreground min-w-[80px]">職種：</span>
                    <span className="text-foreground">データサイエンティスト</span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-medium text-muted-foreground">経歴：</span>
                    <div className="pl-0 md:pl-4 space-y-2">
                      <div className="flex items-start gap-3">
                        <span className="text-primary font-mono text-sm min-w-[100px]">2016〜2020</span>
                        <span className="text-foreground">中国の大学　政治学部</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-primary font-mono text-sm min-w-[100px]">2021〜2023</span>
                        <span className="text-foreground">東京都立大学　心理学専攻　修士課程</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-primary font-mono text-sm min-w-[100px]">2023〜2026</span>
                        <span className="text-foreground">お茶の水女子大学　心理学専攻　博士課程</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Buttons */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group block bg-card hover:bg-accent/50 rounded-xl border border-border p-6 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-primary/30"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors">
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border mt-12">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-sm">
            心の天気予報はいつも晴れ
          </p>
        </div>
      </footer>
    </main>
  );
}
