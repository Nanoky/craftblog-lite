import type { Article as MockArticle } from '@/lib/mock-data';

export type Article = MockArticle;

export interface ArticlePort {
  getArticles(): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | null>;
}
