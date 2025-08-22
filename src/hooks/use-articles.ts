'use client';

import { useState, useEffect } from 'react';
import type { Article } from '@/ports/article-port';
import { getArticles } from '@/usecases/get-articles';
import { articleRepository } from '@/adapters/article-repository';

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getArticles(articleRepository)
      .then((fetchedArticles) => {
        setArticles(fetchedArticles);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  return { articles, isLoading };
}
