import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
  priority?: boolean;
}

const categoryColors: Record<string, string> = {
  Budgeting: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  Investing: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "Credit Cards": "bg-violet-500/20 text-violet-300 border-violet-500/30",
  Banking: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  Retirement: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Automation: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  "Side Income": "bg-orange-500/20 text-orange-300 border-orange-500/30",
  "Debt Freedom": "bg-rose-500/20 text-rose-300 border-rose-500/30",
  Saving: "bg-lime-500/20 text-lime-300 border-lime-500/30",
  "Conscious Spending": "bg-pink-500/20 text-pink-300 border-pink-500/30",
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleCard({ article, priority = false }: ArticleCardProps) {
  const badgeClass =
    categoryColors[article.category] ??
    "bg-slate-500/20 text-slate-300 border-slate-500/30";

  return (
    <article className="group relative flex flex-col bg-[#1E293B] rounded-2xl overflow-hidden border border-emerald-600/10 hover:border-emerald-600/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-600/5">
      {/* Image */}
      <Link href={`/articles/${article.slug}`} className="block overflow-hidden aspect-[16/9] relative shrink-0">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category badge */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeClass}`}
          >
            {article.category}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {article.readTime}
          </span>
        </div>

        {/* Title */}
        <Link href={`/articles/${article.slug}`}>
          <h2
            className="font-semibold text-white leading-snug line-clamp-2 group-hover:text-emerald-400 transition-colors duration-200 cursor-pointer"
            style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "1.05rem" }}
          >
            {article.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 flex-1">
          {article.excerpt}
        </p>

        {/* Footer: author + date */}
        <div className="flex items-center gap-3 pt-2 border-t border-emerald-600/10">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-xs shrink-0">
            {article.author.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-300 truncate">{article.author}</p>
            <p className="text-xs text-slate-500">{formatDate(article.date)}</p>
          </div>
          <Link
            href={`/articles/${article.slug}`}
            className="ml-auto shrink-0 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors duration-200 flex items-center gap-1"
          >
            Read
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
