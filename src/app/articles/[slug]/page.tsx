import { articles } from '@/data/articles';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.title} | SmartMoneyPath`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#0F172A]">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[400px]">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-4 py-1 bg-emerald-600 text-white text-sm font-semibold rounded-full mb-4">
              {article.category}
            </span>
            <h1
              className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-slate-300 text-sm">
              <span>{article.author}</span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-[#1E293B] rounded-2xl border border-emerald-600/10 p-8 md:p-12">
          <div
            className="article-body prose prose-lg max-w-none prose-headings:font-serif prose-p:text-slate-300 prose-a:text-emerald-400 prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: article.content ?? "" }}
          />

          {/* Tags */}
          <div className="mt-10 pt-6 border-t border-emerald-600/10">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-emerald-600/10 text-emerald-400 text-sm rounded-full border border-emerald-600/20"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Newsletter CTA */}
          <div className="mt-10 p-8 bg-gradient-to-r from-[#052e16] to-[#0F172A] rounded-2xl text-center border border-emerald-600/20">
            <h3
              className="text-2xl text-white mb-2"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Want More Money Tips?
            </h3>
            <p className="text-slate-300 mb-6">
              Join 30,000+ readers getting weekly actionable personal finance tips.
            </p>
            <div className="flex max-w-md mx-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-emerald-600/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-16">
            <h2
              className="text-3xl font-bold text-white mb-8"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/articles/${related.slug}`}
                  className="group bg-[#1E293B] rounded-xl overflow-hidden border border-emerald-600/10 hover:border-emerald-600/30 transition-all duration-300"
                >
                  <div className="aspect-video overflow-hidden relative">
                    <Image
                      src={related.imageUrl}
                      alt={related.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-emerald-400 uppercase">
                      {related.category}
                    </span>
                    <h3
                      className="text-base font-semibold text-white mt-1 group-hover:text-emerald-400 transition-colors line-clamp-2"
                      style={{ fontFamily: "var(--font-playfair, serif)" }}
                    >
                      {related.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-2">{related.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
