import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { StaticGallery } from "@/components/photo-gallery";
import { Beef, UtensilsCrossed } from "lucide-react";

export const metadata: Metadata = {
  title: "好きな食べ物編 | ようこそ私の世界へ",
  description: "基本的にお肉大好き！日本料理・韓国料理・タイ料理・中華料理",
};

export default function FoodPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="好きな食べ物編" />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Main Declaration */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full">
            <Beef className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">基本的にお肉大好き！！</span>
          </div>
        </div>

        {/* Japanese Food */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">日本料理</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">焼肉</span>
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">ラーメン</span>
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">もつ鍋</span>
              <span className="text-muted-foreground self-center">…</span>
            </div>
          </div>
        </section>

        {/* Korean Food */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">韓国料理</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">サムギョプサル</span>
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">キンパ</span>
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">冷麺</span>
              <span className="text-muted-foreground self-center">…</span>
            </div>
          </div>
        </section>

        {/* Thai Food */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">タイ料理</h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">ガパオ</span>
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">トムヤムクン</span>
              <span className="px-4 py-2 bg-secondary rounded-lg text-foreground">パッタイ</span>
              <span className="text-muted-foreground self-center">…</span>
            </div>
          </div>
        </section>

        {/* Chinese Food */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">中華料理</h2>
            <span className="text-muted-foreground text-sm">〜故郷（広東省）の美食編〜</span>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <p className="text-muted-foreground mb-6">
              故郷の広東省は美食の宝庫！
            </p>
            <div className="mb-4">
              <StaticGallery srcs={["/photos/cantonese-1.jpg", "/photos/cantonese-2.jpg", "/photos/cantonese-3.jpg"]} />
            </div>
            <div>
              <StaticGallery srcs={["/photos/cantonese-4.jpg", "/photos/cantonese-5.jpg", "/photos/cantonese-6.jpg"]} />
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
