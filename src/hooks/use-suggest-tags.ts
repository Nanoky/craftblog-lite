'use client';

import * as React from 'react';
import { suggestArticleTags } from '@/lib/actions';

export function useSuggestTags() {
  const [isSuggesting, setIsSuggesting] = React.useState(false);

  const suggestTags = async (
    content: string
  ): Promise<{ tags?: string[]; error?: string }> => {
    setIsSuggesting(true);
    try {
      const result = await suggestArticleTags(content);
      return result;
    } catch (e: any) {
      return { error: e.message || 'An unknown error occurred.' };
    } finally {
      setIsSuggesting(false);
    }
  };

  return { suggestTags, isSuggesting };
}
