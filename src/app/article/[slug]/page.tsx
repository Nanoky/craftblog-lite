import { notFound } from 'next/navigation';
import { articles, Article } from '@/lib/mock-data';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12">
        <article className="container max-w-3xl mx-auto">
          <header className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={article.author.avatar} alt={article.author.name} />
                  <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{article.author.name}</span>
              </div>
              <span>•</span>
              <time dateTime={article.date}>{article.date}</time>
            </div>
          </header>

          <div className="relative w-full aspect-video mb-8 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={article.coverImage}
              alt={`Cover image for ${article.title}`}
              fill
              className="object-cover"
              priority
              data-ai-hint="blog banner"
            />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none font-body"
               dangerouslySetInnerHTML={{ __html: article.content }} />

          <footer className="mt-12">
            <h3 className="text-lg font-semibold font-headline mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-sm">{tag}</Badge>
              ))}
            </div>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
