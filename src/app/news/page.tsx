import Link from 'next/link';
import { getAllNewsPosts } from '@/lib/markdown';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News',
  description: 'Stay updated with the latest news',
};

type NewsPost = Awaited<ReturnType<typeof getAllNewsPosts>>[number];

const getYear = (date: string) => new Date(date).getFullYear();

export default async function NewsPage() {
  const posts = (await getAllNewsPosts()).sort((a, b) => {
    // Newest year first
    const yearDiff = getYear(b.date) - getYear(a.date);
    if (yearDiff !== 0) {
      return yearDiff;
    }

    // Within a year, "News" tagged posts first
    const aIsNews = a.tags.includes('News');
    const bIsNews = b.tags.includes('News');

    if (aIsNews && !bIsNews) {
      return -1;
    }

    if (!aIsNews && bIsNews) {
      return 1;
    }

    // Otherwise, sort by date (newest first)
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Group by year (Map preserves insertion order, which is already newest-first)
  const postsByYear = new Map<number, NewsPost[]>();
  for (const post of posts) {
    const year = getYear(post.date);
    const group = postsByYear.get(year);
    if (group) {
      group.push(post);
    } else {
      postsByYear.set(year, [post]);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white py-16">
      <div className="mx-auto max-w-4xl px-6 md:px-10 pt-6 md:pt-10">
        <header className="mb-12 text-center border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">Latest News</h1>
          <p className="text-slate-400">Hear about our latest updates and announcements.</p>
        </header>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-300 text-2xl mb-2">No news articles found.</p>
            <p className="text-slate-400">Check back later for updates!</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Array.from(postsByYear.entries()).map(([year, yearPosts]) => (
              <section key={year}>
                <h2 className="mb-4 text-4xl  font-bold text-white">{year}</h2>
                <div className="space-y-4">
                  {yearPosts.map((post) => (
                    <article key={post.id}>
                      <Link
                        href={`/news/${post.id}`}
                        className="block rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-sky-400/40 hover:bg-white/10"
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="mt-2 mb-2 text-2xl font-semibold text-white">
                            {post.title}
                          </h3>
                          <time
                            dateTime={post.date}
                            className="text-xs uppercase tracking-wider text-slate-400"
                          >
                            {new Date(post.date).toLocaleDateString('en-GB', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </time>
                        </div>
                        {post.excerpt && (
                          <p className="text-slate-400 leading-relaxed">{post.excerpt}</p>
                        )}
                        {post.tags.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-sky-400/30 px-3 py-0.5 text-xs text-sky-300"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
