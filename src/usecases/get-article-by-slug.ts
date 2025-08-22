import type { Article, ArticlePort } from '@/ports/article-port';

export async function getArticleBySlug(
  articlePort: ArticlePort,
  slug: string
): Promise<Article | null> {
  return articlePort.getArticleBySlug(slug);
}
