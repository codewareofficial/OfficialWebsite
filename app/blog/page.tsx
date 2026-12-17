import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/data/blogs';
import BlogCard from '@/components/blog/BlogCard';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Technical articles, tutorials, and insights from Codeware Coding Club.',
};

export default function BlogPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] pt-24">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050505]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(\"/images/bg/bg_grunge_4_1779981332543.png\")',
            backgroundRepeat: 'repeat',
          }}
        />
      </div>

      <div className="relative z-10">
        <section className="section-padding">
          <div className="container-narrow">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-mono mb-2 text-xs tracking-[0.2em]">{'// CODEWARE JOURNAL'}</p>
                <h1 className="gradient-text-primary text-[clamp(52px,8vw,80px)] leading-none tracking-[2px]" style={{ fontFamily: 'Bebas Neue, var(--font-display), sans-serif' }}>
                  BLOG
                </h1>
              </div>
            </div>

            {BLOG_POSTS.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center sm:px-12 sm:py-20">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-2xl text-[var(--accent-primary)]" aria-hidden="true">
                  {'</>'}
                </span>
                <h2 className="mt-6 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  No blogs published yet.
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Stay tuned for technical articles, tutorials and insights from Codeware Coding Club.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {BLOG_POSTS.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
