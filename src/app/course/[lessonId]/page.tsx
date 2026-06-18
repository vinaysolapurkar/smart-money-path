'use client';

import { useState } from 'react';
import { course } from '@/data/courses';
import Link from 'next/link';
import { use } from 'react';

export default function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = use(params);
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showExercises, setShowExercises] = useState(false);

  const lesson = course.lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Lesson Not Found</h1>
          <Link href="/course" className="text-emerald-400 hover:text-emerald-300">
            Back to Course
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput('');
    setChatMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          context: `The student is on Lesson ${lesson.number}: "${lesson.title}". Help them understand and apply personal finance concepts from this lesson.`,
          history: chatMessages.slice(-6),
        }),
      });
      const data = await res.json();
      setChatMessages((prev) => [...prev, { role: 'assistant', content: data.response }]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', content: "I'm having trouble connecting. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0F172A]">
      {/* Progress Bar */}
      <div className="bg-[#1E293B] border-b border-emerald-600/10 sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/course" className="text-slate-400 hover:text-emerald-400 text-sm flex items-center gap-1 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Course
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Lesson {lesson.number} of {course.lessons.length}</span>
            <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${(lesson.number / course.lessons.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Lesson Header */}
        <div className="mb-10">
          <span className="text-emerald-400 font-semibold text-sm">LESSON {lesson.number}</span>
          <h1
            className="text-4xl font-bold text-white mt-2 mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            {lesson.title}
          </h1>
          <p className="text-xl text-slate-400">{lesson.description}</p>
          <div className="flex items-center gap-4 mt-4 text-sm text-slate-500">
            <span>Duration: {lesson.duration}</span>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="bg-[#1E293B] rounded-2xl border border-emerald-600/10 p-8 md:p-12 mb-8">
          <div
            className="article-body prose prose-lg max-w-none prose-headings:font-serif prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />
        </div>

        {/* Key Takeaways */}
        <div className="bg-emerald-600/10 border border-emerald-600/20 rounded-2xl p-8 mb-8">
          <h3
            className="text-xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Key Takeaways
          </h3>
          <ul className="space-y-3">
            {lesson.keyTakeaways.map((takeaway, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-slate-300">{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exercises */}
        <div className="bg-[#1E293B] rounded-2xl border border-emerald-600/10 p-8 mb-8">
          <button
            onClick={() => setShowExercises(!showExercises)}
            className="w-full flex items-center justify-between"
          >
            <h3
              className="text-xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Action Items
            </h3>
            <svg
              className={`w-6 h-6 text-slate-400 transition-transform ${showExercises ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showExercises && (
            <div className="mt-6 space-y-4">
              {lesson.exercises.map((exercise, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-[#0F172A] rounded-xl border border-emerald-600/10">
                  <div className="w-8 h-8 bg-emerald-600/20 text-emerald-400 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-slate-300">{exercise}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Money Coach Chat */}
        <div className="bg-[#1E293B] rounded-2xl border border-emerald-600/10 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-[#0F172A] to-[#052e16] p-6 border-b border-emerald-600/15">
            <h3
              className="text-xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Ask Your AI Money Coach
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Questions about this lesson? Get personalized guidance.
            </p>
          </div>
          <div className="p-6">
            {chatMessages.length > 0 && (
              <div className="max-h-80 overflow-y-auto mb-4 space-y-4">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-emerald-600 text-white rounded-br-sm'
                          : 'bg-[#0F172A] text-slate-300 border border-emerald-600/10 rounded-bl-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-[#0F172A] p-4 rounded-2xl rounded-bl-sm border border-emerald-600/10">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about this lesson..."
                className="flex-1 px-4 py-3 bg-[#0F172A] border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 text-white font-semibold rounded-xl transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          {prevLesson ? (
            <Link
              href={`/course/${prevLesson.id}`}
              className="flex items-center gap-2 px-6 py-3 bg-[#1E293B] rounded-xl border border-emerald-600/10 hover:border-emerald-600/30 transition-all text-slate-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="text-left">
                <p className="text-xs text-slate-500">Previous</p>
                <p className="font-semibold text-sm line-clamp-1">{prevLesson.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextLesson ? (
            <Link
              href={`/course/${nextLesson.id}`}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all text-white ml-auto"
            >
              <div className="text-right">
                <p className="text-xs text-emerald-200">Next</p>
                <p className="font-semibold text-sm line-clamp-1">{nextLesson.title}</p>
              </div>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <Link
              href="/course"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-colors ml-auto"
            >
              Complete Course
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
