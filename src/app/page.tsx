import Link from "next/link";
import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import CourseCard, { type Lesson } from "@/components/CourseCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getFeaturedArticles } from "@/data/articles";

// ─── Static data ──────────────────────────────────────────────────────────────

const previewLessons: Lesson[] = [
  {
    id: "automate-finances",
    number: 1,
    title: "Automate Your Finances: The System That Makes Wealth Automatic",
    description:
      "Set up a financial automation system that saves, invests, and pays bills without you thinking about it. The ultimate set-it-and-forget-it money framework.",
    duration: "42 min",
    locked: false,
  },
  {
    id: "conscious-spending-plan",
    number: 2,
    title: "The Conscious Spending Plan: Spend Richly on What You Love",
    description:
      "Stop budgeting. Start consciously spending. Build a plan that lets you splurge on what matters while cutting mercilessly on what doesn't.",
    duration: "38 min",
    locked: false,
  },
  {
    id: "credit-optimization",
    number: 3,
    title: "Credit Optimization: Build an 800+ Score and Leverage It",
    description:
      "Understand exactly how credit scores work and how to leverage excellent credit for rewards, lower rates, and more financial power.",
    duration: "35 min",
    locked: true,
  },
  {
    id: "investing-basics",
    number: 5,
    title: "Investing Basics: Index Funds, ETFs, and the Power of Simplicity",
    description:
      "The simple, evidence-based approach to investing that outperforms 90% of professional fund managers.",
    duration: "50 min",
    locked: true,
  },
  {
    id: "rich-life-design",
    number: 12,
    title: "Rich Life Design: Build Your Personalized Financial Vision",
    description:
      "Define your rich life, create a 10-year financial roadmap, and build systems that make your vision inevitable.",
    duration: "52 min",
    locked: true,
  },
];

const testimonials = [
  {
    quote:
      "I spent years feeling guilty about every purchase. SmartMoneyPath's conscious spending approach completely changed my relationship with money. I automated everything in one weekend and now I actually look forward to checking my accounts.",
    author: "Maya Johnson",
    role: "Software Engineer, Austin TX",
    avatar: "M",
    rating: 5,
  },
  {
    quote:
      "The AI Money Coach is incredible. I asked about negotiating my salary at 11pm before a big meeting and got genuinely useful, specific advice. I ended up getting $12,000 more than the initial offer.",
    author: "Carlos Rivera",
    role: "Marketing Manager, Chicago",
    avatar: "C",
    rating: 5,
  },
  {
    quote:
      "I was drowning in credit card debt and felt ashamed. The debt payoff lesson gave me a clear strategy without judgment. 18 months later, I'm debt-free and investing for the first time. This site changed my life.",
    author: "Priya Nair",
    role: "Teacher, Portland",
    avatar: "P",
    rating: 5,
  },
];

const stats = [
  { value: "5M+", label: "Monthly Readers" },
  { value: "110+", label: "In-Depth Articles" },
  { value: "30K+", label: "Active Students" },
  { value: "97%", label: "Satisfaction Rate" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function HomePage() {
  const articles = getFeaturedArticles(6);

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Stats bar */}
      <section className="bg-[#0a1120] border-y border-emerald-600/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p
                  className="text-3xl font-bold text-emerald-400 mb-1"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  {s.value}
                </p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured articles */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
                Finance Library
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Latest Articles
              </h2>
            </div>
            <Link
              href="/articles"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              View all articles
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <ArticleCard key={article.slug} article={article} priority={i < 3} />
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              View all articles
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Course preview */}
      <section className="py-20 bg-gradient-to-b from-[#0a1120] to-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
                Free Course
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                12 Lessons to Master
                <br />
                <span className="text-emerald-gradient">Your Money</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                A comprehensive personal finance course covering automation,
                conscious spending, investing, debt freedom, and designing your
                rich life. Based on proven strategies that actually work.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                {[
                  { icon: "🎯", text: "12 in-depth lessons" },
                  { icon: "⚡", text: "Self-paced" },
                  { icon: "💚", text: "Completely free" },
                ].map((f) => (
                  <div
                    key={f.text}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E293B] border border-emerald-600/15 text-sm text-slate-300"
                  >
                    <span>{f.icon}</span>
                    {f.text}
                  </div>
                ))}
              </div>

              <Link
                href="/course"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all duration-200 hover:scale-[1.02]"
              >
                Start for Free
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Right: lesson list */}
            <div className="flex flex-col gap-3">
              {previewLessons.map((lesson) => (
                <CourseCard key={lesson.id} lesson={lesson} />
              ))}
              <div className="glass-card rounded-2xl px-5 py-4 text-center text-slate-400 text-sm border-dashed">
                + 7 more lessons covering retirement, taxes, side income &amp; more
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
              Success Stories
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Real People, Real Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 flex flex-col gap-4 hover:border-emerald-600/25 transition-colors duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg
                      key={j}
                      className="w-4 h-4 text-emerald-400 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-slate-300 text-sm leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-emerald-600/10">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSignup />
    </>
  );
}
