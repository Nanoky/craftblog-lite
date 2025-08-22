import type { ArticlePort, Article } from '@/ports/article-port';
import { articles as mockArticles } from '@/lib/mock-data';

class ArticleRepository implements ArticlePort {
  async getArticles(): Promise<Article[]> {
    // In a real application, this would fetch data from a database or a CMS
    return Promise.resolve(mockArticles);
  }

  async getArticleBySlug(slug: string): Promise<Article | null> {
    // In a real application, this would query the database for a specific article
    const article = mockArticles.find((a) => a.slug === slug);
    return Promise.resolve(article || null);
  }
}

export const articleRepository = new ArticleRepository();
