import Link from 'next/link';
import { getLatestNewsPosts } from '@/lib/markdown';

export default async function LatestNews() {
  const posts = await getLatestNewsPosts(3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section id="news" className="px-6 py-20 border-b border-white/10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Latest News</h2>
          <Link href="/news" className="text-slate-400 hover:text-sky-300 transition-colors">
            View all &rarr;
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/news/${post.id}`}
              className="group flex flex-col rounded-lg border border-white/10 bg-white/5 p-5 transition-colors hover:border-sky-400/40 hover:bg-white/10"
            >
              <time
                dateTime={post.date}
                className="mb-3 text-xs uppercase tracking-wider text-slate-400"
              >
                {new Date(post.date).toLocaleDateString('en-GB', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <h3 className="mb-2 text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">
                  {post.excerpt}
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
