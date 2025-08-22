'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArticleCard } from '@/components/ArticleCard';
import { useArticles } from '@/hooks/use-articles';

export default function Home() {
  const { articles, isLoading } = useArticles();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">Welcome to CraftBlog Lite</h1>
            <p className="text-lg text-muted-foreground mt-2">Discover insights, stories, and ideas.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }).map((_, i) => <ArticleCard.Skeleton key={i} />)
              : articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
