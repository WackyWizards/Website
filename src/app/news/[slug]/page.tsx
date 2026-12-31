import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getAllNewsPosts, getNewsPost } from '@/lib/markdown';
import { ArticleFooter } from '@/app/components/articlefooter';
import { SpoilerScript } from '@/app/components/spoilerscript';
import { HeadingLinks } from '@/app/components/headinglinks';
import type { Metadata } from 'next';

// Generate static params for all news articles at build time
export async function generateStaticParams() {
  const posts = await getAllNewsPosts();

  // If no posts exist, return a dummy post to satisfy static export
  if (posts.length === 0) {
    return [{ slug: '__no_posts__' }];
  }

  return posts.map((post) => ({
    slug: post.id,
  }));
}

/**
 * Generate metadata for articles.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (slug === '__no_posts__') {
    return {
      title: 'No Articles Yet | News',
      description: 'No news articles have been published yet.',
    };
  }

  const post = await getNewsPost(slug);

  if (!post) {
    return {
      title: 'Article Not Found | News',
      description: 'The requested article could not be found.',
    };
  }

  return {
    title: `${post.title} | News`,
    description: post.excerpt || `Read about ${post.title}`,
    openGraph: {
      title: post.title,
      description: post.excerpt || `Read about ${post.title}`,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      ...(post.featuredImage && {
        images: [
          {
            url: post.featuredImage,
            width: 1200,
            height: 630,
            alt: post.title,
          },
        ],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt || `Read about ${post.title}`,
      ...(post.featuredImage && {
        images: [post.featuredImage],
      }),
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Handle the dummy case when no posts exist
  if (slug === '__no_posts__') {
    notFound();
  }

  const post = await getNewsPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen bg-slate-950 text-white py-16">
      <SpoilerScript />
      <HeadingLinks />

      <article className="mx-auto max-w-3xl px-6 md:px-10 pt-6 md:pt-10">
        <header className="mb-12 border-b border-white/10 pb-8">
          <div className="flex flex-wrap justify-between content-center items-center gap-3 text-sm text-slate-400">
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-white">
              {post.title}
            </h1>

            <time dateTime={post.date} className="uppercase tracking-wider text-xs">
              {new Date(post.date).toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              Written by{' '}
              {post.authorAvatar && (
                <Image
                  src={post.authorAvatar}
                  alt={post.author}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full ring-1 ring-white/10"
                />
              )}
              <span className="text-slate-300">{post.author}</span>
            </div>
          </div>
        </header>

        <div
          className="
          prose prose-lg prose-invert max-w-none text-justify
          prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-white
          prose-p:leading-relaxed prose-p:text-slate-300
          prose-a:text-sky-300 prose-a:no-underline hover:prose-a:underline
          prose-strong:text-white
          prose-blockquote:border-l-sky-400 prose-blockquote:text-slate-400
          prose-code:text-sky-200
          prose-hr:border-white/10
          prose-img:rounded-xl
        "
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <ArticleFooter title={post.title} />
      </article>
    </main>
  );
}
