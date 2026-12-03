"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { WEEKS, QUIZ_IDS, weekPlanIds } from "@/lib/curriculum";
import { ProgressProvider, useProgress } from "@/lib/progress";
import { Navbar, type SprintView } from "@/components/roadmap/navbar";
import { Hero } from "@/components/roadmap/hero";
import { HowItWorks } from "@/components/roadmap/how-it-works";
import { WeekSection } from "@/components/roadmap/week-section";
import { QuizzesView } from "@/components/roadmap/quizzes-view";
import { ResourcesSection } from "@/components/roadmap/resources-section";
import { SiteFooter } from "@/components/roadmap/site-footer";

// #quizzes and #quiz-wN open the quizzes page; every other hash is a plan anchor.
const isQuizHash = (hash: string) => hash === "#quizzes" || /^#quiz-w\d+$/.test(hash);

function SprintStatusBanner() {
  const { planOverall, hydrated, done } = useProgress();
  if (!hydrated || planOverall.percent === 0) return null;

  const nextWeek = WEEKS.find((w) => weekPlanIds(w).some((id) => !done[id]));
  const quizzesLeft = QUIZ_IDS.filter((id) => !done[id]).length;

  return (
    <div className="border-b border-stone-800/70 bg-stone-900/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3 lg:px-8">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold tabular-nums text-amber-300">
          <Zap className="size-3.5" aria-hidden="true" />
          {planOverall.done}/{planOverall.total} plan checkpoints
        </span>
        {nextWeek ? (
          <span className="text-[12.5px] text-stone-400">
            Up next:{" "}
            <a
              href={`#${nextWeek.id}`}
              className="inline-flex items-center gap-1 font-semibold text-stone-200 underline decoration-stone-700 underline-offset-4 hover:text-amber-200 hover:decoration-amber-400"
            >
              Week {nextWeek.number} — {nextWeek.title}
              <ArrowRight className="size-3" aria-hidden="true" />
            </a>
          </span>
        ) : quizzesLeft > 0 ? (
          <span className="text-[12.5px] text-stone-400">
            Plan complete —{" "}
            <a
              href="#quizzes"
              className="inline-flex items-center gap-1 font-semibold text-amber-200 underline decoration-amber-300/50 underline-offset-4 hover:text-amber-100 hover:decoration-amber-300"
            >
              {quizzesLeft} quiz{quizzesLeft === 1 ? "" : "zes"} still waiting on the Quizzes page
              <ArrowRight className="size-3" aria-hidden="true" />
            </a>
          </span>
        ) : (
          <span className="text-[12.5px] font-medium text-amber-200">
            Sprint complete — see you on roadmap.sh/react.
          </span>
        )}
      </div>
    </div>
  );
}

function SprintApp() {
  const [view, setView] = useState<SprintView>("plan");
  const viewRef = useRef<SprintView>("plan");

  // Hash drives the page: #quizzes / #quiz-wN → quizzes page, anything else → plan page.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      const target: SprintView = isQuizHash(hash) ? "quizzes" : "plan";
      const changed = viewRef.current !== target;
      viewRef.current = target;
      setView(target);
      if (changed) {
        // wait for the new view to render, then scroll to the requested anchor
        window.setTimeout(() => {
          const anchorId = window.location.hash.slice(1);
          const el = anchorId ? document.getElementById(anchorId) : null;
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        }, 90);
      }
    };
    const t = window.setTimeout(applyHash, 0);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  return (
    <div
      id="top"
      className="flex min-h-screen scroll-smooth flex-col bg-stone-950 text-stone-100 antialiased"
    >
      <Navbar view={view} />
      <main className="flex-1">
        {view === "plan" ? (
          <>
            <Hero />
            <SprintStatusBanner />
            <HowItWorks />
            {WEEKS.map((w) => (
              <WeekSection key={w.id} week={w} />
            ))}
            <ResourcesSection />
          </>
        ) : (
          <QuizzesView />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

export default function Page() {
  return (
    <ProgressProvider>
      <SprintApp />
    </ProgressProvider>
  );
}
