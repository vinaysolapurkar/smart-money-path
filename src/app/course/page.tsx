'use client';

import { useState } from 'react';
import { course } from '@/data/courses';
import Link from 'next/link';

export default function CoursePage() {
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = () => {
    localStorage.setItem('smp_enrolled', JSON.stringify({ date: new Date().toISOString() }));
    setEnrolled(true);
  };

  return (
    <main className="min-h-screen bg-[#0F172A]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0F172A] via-[#052e16] to-[#0F172A] py-24 px-4 pt-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-700 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-2 bg-emerald-600/20 text-emerald-400 text-sm font-semibold rounded-full mb-6">
            12-LESSON FREE COURSE
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            {course.title}
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            {course.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <span className="text-4xl font-bold text-white">
              Free
              <span className="text-lg text-slate-400 font-normal ml-2">forever</span>
            </span>
            <a
              href="#enroll"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-lg transition-colors shadow-lg shadow-emerald-600/25"
            >
              Start Learning Now
            </a>
          </div>
          <p className="text-slate-400 mt-4 text-sm">First 2 lessons free · All 12 unlock instantly</p>
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <h2
          className="text-3xl font-bold text-center text-white mb-4"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          What You&apos;ll Learn
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          12 comprehensive lessons covering every aspect of personal finance mastery
        </p>

        <div className="grid gap-4">
          {course.lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={lesson.free || enrolled ? `/course/${lesson.id}` : '#enroll'}
              className={`group flex items-center gap-6 p-6 bg-[#1E293B] rounded-xl border transition-all duration-300 ${
                lesson.free || enrolled
                  ? 'border-emerald-600/15 hover:border-emerald-600/40 hover:shadow-lg cursor-pointer'
                  : 'border-slate-700/50 opacity-80'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                  lesson.free
                    ? 'bg-emerald-600/20 text-emerald-400'
                    : enrolled
                    ? 'bg-emerald-600/20 text-emerald-400'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {lesson.number}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3
                    className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors"
                    style={{ fontFamily: "var(--font-playfair, serif)" }}
                  >
                    {lesson.title}
                  </h3>
                  {lesson.free && (
                    <span className="px-2 py-0.5 bg-emerald-600/20 text-emerald-400 text-xs font-bold rounded-full">
                      FREE
                    </span>
                  )}
                  {!lesson.free && !enrolled && (
                    <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
                <p className="text-slate-400 text-sm mt-1">{lesson.description}</p>
              </div>
              <div className="text-sm text-slate-400 shrink-0">{lesson.duration}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-[#0a1120] border-y border-emerald-600/10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-3xl font-bold text-center text-white mb-12"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            What Students Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex T.',
                role: 'Nurse, Denver',
                text: "The automation lesson alone saved me from myself. I had been telling myself I'd 'start saving' for 3 years. I set everything up in one Saturday afternoon and now I save $600/month without even thinking about it.",
                stars: 5,
              },
              {
                name: 'Jordan K.',
                role: 'Freelance Designer',
                text: "I finally understand how to think about debt vs. investing. The order-of-operations framework in lesson 5 cleared up years of confusion. I stopped paying extra on my 4% mortgage and started maxing my Roth IRA instead.",
                stars: 5,
              },
              {
                name: 'Sam R.',
                role: 'Teacher, Brooklyn',
                text: "The conscious spending plan changed my life. I stopped budgeting (which never worked for me) and started intentionally allocating. I spend more on travel now and feel zero guilt because my savings are on autopilot.",
                stars: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 border border-emerald-600/10">
                <div className="flex mb-4">
                  {Array.from({ length: testimonial.stars }).map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 mb-4 italic text-sm leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-slate-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enroll Section */}
      <div id="enroll" className="max-w-2xl mx-auto px-4 py-20">
        <div className="bg-[#1E293B] rounded-2xl border border-emerald-600/20 p-10 text-center">
          {enrolled ? (
            <>
              <div className="w-20 h-20 bg-emerald-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                You&apos;re Enrolled!
              </h2>
              <p className="text-slate-400 mb-6">
                You now have access to all 12 lessons. Start with Lesson 1 below.
              </p>
              <Link
                href="/course/automate-finances"
                className="inline-block px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors"
              >
                Start Lesson 1
              </Link>
            </>
          ) : (
            <>
              <h2
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Start Your Financial Journey
              </h2>
              <p className="text-slate-400 mb-6">
                All 12 lessons are completely free. No credit card required.
              </p>
              <p className="text-4xl font-bold text-emerald-400 mb-6">Free</p>
              <button
                onClick={handleEnroll}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors w-full max-w-xs"
              >
                Start Learning Now
              </button>
              <p className="text-xs text-slate-500 mt-4">Instant access · No spam</p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
