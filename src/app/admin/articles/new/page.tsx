'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Sparkles, X, Loader2 } from 'lucide-react';
import { suggestArticleTags } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

export default function NewArticlePage() {
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [tags, setTags] = React.useState<string[]>([]);
  const [tagInput, setTagInput] = React.useState('');
  const [isSuggesting, setIsSuggesting] = React.useState(false);
  const { toast } = useToast();

  const handleSuggestTags = async () => {
    setIsSuggesting(true);
    const result = await suggestArticleTags(content);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.tags) {
      const newTags = result.tags.filter((tag) => !tags.includes(tag.toLowerCase()));
      setTags([...tags, ...newTags]);
      toast({
        title: 'Tags Suggested',
        description: `${newTags.length} new tags have been added.`,
      });
    }
    setIsSuggesting(false);
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase();
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };
  
  const handlePublish = () => {
    // In a real application, this would submit the article to a backend.
    toast({
        title: "Article Published!",
        description: "Your new article is now live."
    });
    setTitle('');
    setContent('');
    setTags([]);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardContent className="p-6">
            <Input
              placeholder="Article Title..."
              className="border-none text-3xl font-bold font-headline h-auto p-0 focus-visible:ring-0 shadow-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Textarea
              placeholder="Tell your story..."
              className="border-none text-lg mt-4 min-h-[500px] p-0 focus-visible:ring-0 shadow-none resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Publish</CardTitle>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={handlePublish}>Publish Article</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Tags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button variant="outline" className="w-full" onClick={handleSuggestTags} disabled={isSuggesting || content.length < 50}>
                {isSuggesting ? <Loader2 className="animate-spin" /> : <Sparkles />}
                Suggest with AI
              </Button>
              <div className="space-y-2">
                <Label htmlFor="tags">Add tags manually</Label>
                <Input
                  id="tags"
                  placeholder="Type a tag and press Enter"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                />
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-sm">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="ml-1 rounded-full hover:bg-muted-foreground/20 p-0.5">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
