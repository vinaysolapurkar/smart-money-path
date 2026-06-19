"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { tools, toolCategories, type ToolCategory } from "@/data/tools";

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "All">("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return tools.filter((t) => {
      const matchesCategory = activeCategory === "All" || t.category === activeCategory;
      const matchesSearch =
        search.trim() === "" ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const categoryColors: Record<string, string> = {
    Calculators: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Planners: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    Analyzers: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Trackers: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    Optimizers: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  return (
    <main className="min-h-screen bg-[#0F172A] pt-24 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
            Free Tools
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            50 Financial Tools
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Free, interactive calculators, planners, and analyzers to help you make smarter money
            decisions. No signup required.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#1E293B] border border-emerald-600/20 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveCategory("All")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              activeCategory === "All"
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-transparent text-slate-400 border-slate-600 hover:border-emerald-500 hover:text-emerald-400"
            }`}
          >
            All 50
          </button>
          {toolCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-transparent text-slate-400 border-slate-600 hover:border-emerald-500 hover:text-emerald-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Tools grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg">No tools found for &ldquo;{search}&rdquo;</p>
          </div>
        ) : (
          <>
            <p className="text-slate-500 text-sm mb-6">
              Showing {filtered.length} tool{filtered.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((tool) => (
                <Link
                  key={tool.id}
                  href={`/tools/${tool.id}`}
                  className="group glass-card rounded-2xl p-5 hover:border-emerald-600/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-900/20"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-3xl">{tool.icon}</span>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full border ${categoryColors[tool.category]} mt-1`}
                    >
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-emerald-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{tool.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-emerald-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Open tool
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
