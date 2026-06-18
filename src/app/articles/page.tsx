'use client';

import { useState, useMemo } from 'react';
import { articles } from '@/data/articles';
import Link from 'next/link';
import Image from 'next/image';

const categories = [
  'All',
  'Budgeting',
  'Investing',
  'Credit Cards',
  'Banking',
  'Retirement',
  'Automation',
  'Side Income',
  'Debt Freedom',
  'Saving',
  'Conscious Spending',
];

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[#0F172A]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] via-[#052e16] to-[#0F172A] py-24 px-4 pt-32">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
            Finance Library
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Personal Finance Articles
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            {articles.length}+ actionable articles on budgeting, investing, debt freedom, and designing your rich life
          </p>
          <div className="max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
              className="w-full px-6 py-4 rounded-xl bg-white/10 border border-emerald-600/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 -mt-6 relative z-10">
        <div className="flex flex-wrap gap-2 justify-center bg-[#1E293B] rounded-xl border border-emerald-600/10 p-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(12);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0F172A] text-slate-400 hover:text-emerald-400 border border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <p className="text-slate-400 mb-6">{filteredArticles.length} articles found</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.slice(0, visibleCount).map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group bg-[#1E293B] rounded-2xl overflow-hidden border border-emerald-600/10 hover:border-emerald-600/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-600/5"
            >
              <div className="aspect-video overflow-hidden relative">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {article.category}
                </span>
                <h2
                  className="text-lg font-semibold text-white mt-2 mb-3 group-hover:text-emerald-400 transition-colors line-clamp-2"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  {article.title}
                </h2>
                <p className="text-slate-400 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{article.author}</span>
                  <div className="flex items-center gap-2">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {visibleCount < filteredArticles.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-colors"
            >
              Load More Articles ({filteredArticles.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
