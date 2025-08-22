import type { Article, ArticlePort } from '@/ports/article-port';

export async function getArticles(articlePort: ArticlePort): Promise<Article[]> {
  return articlePort.getArticles();
}
