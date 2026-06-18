import Link from "next/link";

export interface Lesson {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  locked: boolean;
}

interface CourseCardProps {
  lesson: Lesson;
}

function CardContent({ lesson }: { lesson: Lesson }) {
  return (
    <>
      {/* Lesson number / status icon */}
      <div
        className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
          lesson.locked
            ? "bg-slate-700 text-slate-500"
            : "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white group-hover:from-emerald-400 group-hover:to-emerald-600"
        }`}
      >
        {lesson.locked ? (
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        ) : (
          <span>{String(lesson.number).padStart(2, "0")}</span>
        )}
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3
            className={`font-semibold leading-snug transition-colors duration-200 ${
              lesson.locked
                ? "text-slate-500"
                : "text-white group-hover:text-emerald-400"
            }`}
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            {lesson.title}
          </h3>

          {/* Duration badge */}
          <span
            className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
              lesson.locked
                ? "bg-slate-700/50 text-slate-500"
                : "bg-emerald-600/10 text-emerald-400 border border-emerald-600/20"
            }`}
          >
            <svg
              className="w-3 h-3"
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
            {lesson.duration}
          </span>
        </div>

        <p
          className={`text-sm leading-relaxed line-clamp-2 ${
            lesson.locked ? "text-slate-600" : "text-slate-400"
          }`}
        >
          {lesson.description}
        </p>

        {/* Unlocked CTA hint */}
        {!lesson.locked && (
          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
            <span>Start lesson</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
    </>
  );
}

export default function CourseCard({ lesson }: CourseCardProps) {
  const baseClass =
    "group flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300";

  if (lesson.locked) {
    return (
      <div
        className={`${baseClass} bg-[#1E293B]/50 border-slate-700/50 opacity-60 cursor-not-allowed`}
        aria-disabled
      >
        <CardContent lesson={lesson} />
      </div>
    );
  }

  return (
    <Link
      href={`/course/${lesson.id}`}
      className={`${baseClass} bg-[#1E293B] border-emerald-600/15 hover:border-emerald-600/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-600/5`}
    >
      <CardContent lesson={lesson} />
    </Link>
  );
}
