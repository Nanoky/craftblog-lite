import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">About CraftBlog Lite</h1>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    CraftBlog Lite is a demonstration of what modern web development can achieve. It's a space for creative individuals to share their thoughts, stories, and expertise with the world. Our platform is built on the principles of simplicity, elegance, and performance.
                  </p>
                  <p>
                    We believe that a clean, uncluttered interface allows the content to shine. That's why we've focused on a minimalist design that prioritizes readability and user experience.
                  </p>
                  <p>
                    This project is powered by Next.js, TypeScript, and Tailwind CSS, showcasing a robust and scalable architecture. The AI-powered tag suggestion feature is a glimpse into the future of content creation, making it easier for writers to categorize their work effectively.
                  </p>
                </div>
              </div>
              <div className="relative min-h-[300px] md:min-h-0">
                <Image
                  src="https://placehold.co/800x600.png"
                  alt="A modern, clean workspace"
                  fill
                  className="object-cover"
                  data-ai-hint="modern workspace"
                />
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
