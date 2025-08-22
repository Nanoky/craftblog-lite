'use client';

import type { Article } from '@/lib/mock-data';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from './ui/badge';
import { ArrowUpRight } from 'lucide-react';

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/article/${article.slug}`} className="block relative aspect-video">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover"
            data-ai-hint="blog post"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex-1">
        <div className="flex gap-2 mb-2">
          {article.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <CardTitle className="font-headline text-xl leading-snug">
          <Link href={`/article/${article.slug}`} className="hover:text-primary transition-colors">
            {article.title}
          </Link>
        </CardTitle>
        <p className="mt-3 text-muted-foreground line-clamp-3">{article.excerpt}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={article.author.avatar} alt={article.author.name} />
            <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{article.author.name}</p>
            <p className="text-xs text-muted-foreground">{article.date}</p>
          </div>
        </div>
        <Link href={`/article/${article.slug}`} aria-label={`Read more about ${article.title}`}>
          <ArrowUpRight className="size-5 text-muted-foreground transition-colors hover:text-primary" />
        </Link>
      </CardFooter>
    </Card>
  );
}
