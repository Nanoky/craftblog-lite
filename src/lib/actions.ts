'use server';

import { suggestArticleTags as suggestArticleTagsFlow } from '@/ai/flows/suggest-article-tags';

export async function suggestArticleTags(articleContent: string): Promise<{ tags?: string[]; error?: string }> {
  if (!articleContent.trim() || articleContent.trim().split(' ').length < 10) {
    return { error: 'Please provide more content for better tag suggestions (at least 10 words).' };
  }
  try {
    const result = await suggestArticleTagsFlow({ articleContent });
    return { tags: result.tags };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to suggest tags due to an internal error. Please try again.' };
  }
}
