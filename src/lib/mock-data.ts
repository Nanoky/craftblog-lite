export type Article = {
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  coverImage: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  tags: string[];
};

export const articles: Article[] = [
  {
    slug: 'the-art-of-minimalism',
    title: 'The Art of Minimalism in Web Design',
    content: `
<p>Minimalism isn't just an aesthetic; it's a principle. In web design, it translates to creating clean, uncluttered, and functional user interfaces. The core idea is "less is more." By removing unnecessary elements, we can guide the user's attention to what truly matters: the content and the call to action.</p>
<p>One of the primary benefits of a minimalist design is improved performance. Fewer elements mean faster loading times, which is crucial for user retention and SEO. A clean codebase is also easier to maintain and scale.</p>
<h2 class="text-2xl font-bold my-4 font-headline">Key Principles</h2>
<ul class="list-disc list-inside space-y-2 my-4">
<li><strong>Negative Space:</strong> Embrace whitespace to create a sense of calm and focus.</li>
<li><strong>Limited Color Palette:</strong> Use a few colors strategically to create a cohesive look.</li>
<li><strong>Simple Typography:</strong> Choose readable fonts that complement the design without overwhelming it.</li>
</ul>
<p>Ultimately, minimalism is about intentionality. Every element on the page should have a purpose. If it doesn't serve the user or the business goal, it's probably just noise.</p>
    `,
    excerpt: 'Discover how the "less is more" approach can lead to more effective, efficient, and beautiful websites.',
    coverImage: 'https://placehold.co/600x400.png',
    author: {
      name: 'Jane Doe',
      avatar: 'https://placehold.co/100x100.png',
    },
    date: 'October 26, 2023',
    tags: ['web design', 'minimalism', 'ui/ux'],
  },
  {
    slug: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js 14',
    content: `
<p>Next.js 14 continues to push the boundaries of what's possible in web development. With the stable release of the App Router, Server Components, and Server Actions, it offers a powerful and streamlined developer experience.</p>
<p>The App Router introduces a new paradigm for building applications. Instead of a 'pages' directory, you now have an 'app' directory where you co-locate your components, layouts, and routes. This file-system based routing makes organizing complex applications intuitive.</p>
<h2 class="text-2xl font-bold my-4 font-headline">Server Components are the Default</h2>
<p>One of the biggest shifts is the move to React Server Components (RSCs) by default. This means your components render on the server, and only the necessary interactive pieces are sent to the client as "Client Components" (marked with the "use client" directive). This significantly reduces the client-side JavaScript bundle size, leading to faster initial page loads.</p>
<p>Server Actions allow you to run server-side code directly from your components without needing to create separate API routes for data mutations. It's a game-changer for form submissions and user interactions.</p>
    `,
    excerpt: 'A beginner-friendly guide to setting up a new project with the latest features of Next.js, including the App Router and Server Actions.',
    coverImage: 'https://placehold.co/600x400.png',
    author: {
      name: 'John Smith',
      avatar: 'https://placehold.co/100x100.png',
    },
    date: 'October 22, 2023',
    tags: ['next.js', 'react', 'web development'],
  },
  {
    slug: 'the-power-of-tailwind-css',
    title: 'The Power of Tailwind CSS',
    content: `
<p>Tailwind CSS is a utility-first CSS framework that has taken the web development world by storm. Instead of pre-built components, it provides low-level utility classes that you can compose to build any design directly in your markup.</p>
<h2 class="text-2xl font-bold my-4 font-headline">Why Utility-First?</h2>
<ul class="list-disc list-inside space-y-2 my-4">
<li><strong>Rapid Prototyping:</strong> Quickly build complex interfaces without ever leaving your HTML.</li>
<li><strong>Consistency:</strong> Work with a constrained set of design tokens for spacing, colors, and typography.</li>
<li><strong>Performance:</strong> Tailwind's JIT (Just-In-Time) compiler scans your files and only generates the CSS you're actually using, resulting in tiny production builds.</li>
</ul>
<p>While it might seem verbose at first, the ability to style elements without context-switching between your markup and a separate stylesheet is incredibly efficient. Combined with component-based frameworks like React or Vue, you can create reusable, consistently styled components with ease.</p>
    `,
    excerpt: 'Exploring why a utility-first CSS framework like Tailwind CSS can dramatically improve your development speed and maintainability.',
    coverImage: 'https://placehold.co/600x400.png',
    author: {
      name: 'Alex Johnson',
      avatar: 'https://placehold.co/100x100.png',
    },
    date: 'September 15, 2023',
    tags: ['css', 'tailwind css', 'frontend'],
  },
];

export const dashboardStats = {
  readingCount: 78942,
  reactions: 3401,
  articlesCount: articles.length,
  monthlyViews: [
    { name: 'Jan', views: 4000 },
    { name: 'Feb', views: 3000 },
    { name: 'Mar', views: 5000 },
    { name: 'Apr', views: 4500 },
    { name: 'May', views: 6000 },
    { name: 'Jun', views: 7500 },
  ],
};
