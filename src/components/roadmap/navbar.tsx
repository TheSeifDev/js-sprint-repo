"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Zap } from "lucide-react";
import { WEEKS } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

export type SprintView = "plan" | "quizzes";

const PLAN_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  ...WEEKS.map((w) => ({ href: `#${w.id}`, label: `Week ${w.number}` })),
  { href: "#resources", label: "Resources" },
];

const QUIZ_LINKS = WEEKS.map((w) => ({
  href: `#quiz-w${w.number}`,
  label: `Quiz ${w.number}`,
}));

export function Navbar({ view }: { view: SprintView }) {
  const { planOverall, quizStats, hydrated, resetAll } = useProgress();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = view === "plan" ? PLAN_LINKS : QUIZ_LINKS;
  const stat = view === "plan" ? planOverall : quizStats;
  const statLabel =
    view === "plan" ? "plan checkpoints done" : "quizzes completed";

  return (
    <nav
      aria-label="Sprint navigation"
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? "border-stone-800 bg-stone-950/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-yellow-200 to-amber-400 font-mono text-[13px] font-bold text-stone-950 shadow-[0_0_14px_rgba(251,191,36,0.35)]">
            JS
          </span>
          <span className="hidden font-semibold tracking-tight text-stone-100 sm:block">
            3-Week Sprint
          </span>
        </a>

        {/* Plan | Quizzes tabs */}
        <div
          className="flex items-center rounded-xl border border-stone-800 bg-stone-900/70 p-1"
          role="tablist"
          aria-label="Pages"
        >
          <a
            href="#top"
            role="tab"
            aria-selected={view === "plan"}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400",
              view === "plan"
                ? "bg-amber-400/15 text-amber-200 shadow-[inset_0_0_0_1px_rgba(252,211,77,0.25)]"
                : "text-stone-400 hover:text-stone-100"
            )}
          >
            Plan
          </a>
          <a
            href="#quizzes"
            role="tab"
            aria-selected={view === "quizzes"}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400",
              view === "quizzes"
                ? "bg-amber-400/15 text-amber-200 shadow-[inset_0_0_0_1px_rgba(252,211,77,0.25)]"
                : "text-stone-400 hover:text-stone-100"
            )}
          >
            Quizzes
          </a>
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-stone-400 transition-colors hover:text-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5" aria-live="polite">
            <div
              className="hidden h-2 w-28 overflow-hidden rounded-full border border-amber-200/20 bg-stone-700/70 sm:block"
              title={`${stat.done} / ${stat.total} ${view === "plan" ? "plan checkpoints" : "quizzes"}`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 transition-all duration-500"
                style={{ width: `${hydrated ? stat.percent : 0}%` }}
              />
            </div>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                stat.percent === 100
                  ? "border-amber-300/40 bg-amber-300/10 text-amber-200"
                  : "border-stone-700 bg-stone-900/60 text-stone-300"
              }`}
              title={`${stat.done} / ${stat.total} ${statLabel}`}
            >
              <Zap className="mr-1 inline size-3 align-[-1px] text-amber-300" aria-hidden="true" />
              {hydrated ? `${stat.done}/${stat.total}` : view === "plan" ? "0/59" : "0/3"}
            </span>
          </div>

          <AlertDialog>
            <AlertDialogTrigger
              aria-label="Reset all progress"
              className="grid size-9 place-items-center rounded-lg border border-stone-800 bg-stone-900/60 text-stone-400 transition-colors hover:border-amber-300/50 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </AlertDialogTrigger>
            <AlertDialogContent className="border-stone-800 bg-stone-900 text-stone-100">
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all progress?</AlertDialogTitle>
                <AlertDialogDescription className="text-stone-400">
                  Every topic, exercise, milestone and quiz result goes back to
                  zero — on the plan and the quizzes pages. This cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-stone-700 bg-transparent text-stone-200 hover:bg-stone-800 hover:text-white">
                  Keep my progress
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={resetAll}
                  className="bg-red-500/90 text-white hover:bg-red-500"
                >
                  Reset everything
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </nav>
  );
}
