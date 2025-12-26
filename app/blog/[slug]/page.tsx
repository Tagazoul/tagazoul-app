// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';

interface Params {
  params: Promise<{
    slug: string; 
  }>;
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;

  try {
    const { default: Post } = await import(`@/content/${slug}.mdx`);

    return (
      <article className="prose lg:prose-xl mx-auto py-10">
        <Post />
      </article>
    );
  } catch (error) {
    // If the file doesn't exist, show the 404 page
    notFound();
  }
}