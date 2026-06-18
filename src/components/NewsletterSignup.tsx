"use client";

import { useState, useEffect } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("smp_newsletter_email");
      if (stored) setAlreadySubscribed(true);
    } catch {
      // localStorage not available
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      if (res.ok) {
        try {
          localStorage.setItem("smp_newsletter_email", trimmed);
        } catch {
          // ignore
        }
        setStatus("success");
        setEmail("");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg((data as { error?: string }).error ?? "Subscription failed. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  if (alreadySubscribed) {
    return (
      <section
        id="newsletter"
        className="relative overflow-hidden py-24 bg-gradient-to-br from-[#0F172A] via-[#052e16] to-[#0F172A]"
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #059669 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-600/15 mb-6">
            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2
            className="text-3xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            You&apos;re already subscribed!
          </h2>
          <p className="text-slate-400">
            Your weekly money tip is on its way. Check your inbox every Tuesday.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden py-24 bg-gradient-to-br from-[#0F172A] via-[#052e16] to-[#0F172A]"
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #059669 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-emerald-600/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-600/15 border border-emerald-600/25 mb-6 animate-float">
          <svg
            className="w-8 h-8 text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        {/* Headline */}
        <h2
          className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          Join{" "}
          <span className="text-emerald-gradient">30,000+</span>
          {" "}Money Masters
        </h2>

        <p className="text-lg text-slate-300 mb-4 leading-relaxed">
          Every Tuesday, one actionable personal finance tip you can implement immediately.
          No fluff, no sales pitches — just practical money advice that works.
        </p>

        {/* Benefits */}
        <ul className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-slate-400 mb-10">
          {[
            "One tip per week",
            "No spam, ever",
            "Unsubscribe anytime",
          ].map((b) => (
            <li key={b} className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-600/20 border border-emerald-600/40 flex items-center justify-center shrink-0">
                <svg className="w-2.5 h-2.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              {b}
            </li>
          ))}
        </ul>

        {status === "success" ? (
          <div className="rounded-2xl bg-emerald-600/10 border border-emerald-600/30 px-8 py-6">
            <p className="text-emerald-400 font-semibold text-lg mb-1">You&apos;re in!</p>
            <p className="text-slate-400 text-sm">
              Welcome to SmartMoneyPath. Your first tip arrives this Tuesday.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              disabled={status === "loading"}
              className="flex-1 px-5 py-4 rounded-xl bg-[#1E293B] border border-[#334155] text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-colors text-sm disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-7 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all duration-200 disabled:opacity-70 disabled:cursor-wait whitespace-nowrap hover:scale-[1.02]"
            >
              {status === "loading" ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Subscribing...
                </span>
              ) : (
                "Subscribe Free"
              )}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-red-400 text-sm">{errorMsg}</p>
        )}
      </div>
    </section>
  );
}
