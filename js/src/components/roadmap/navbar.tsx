"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Zap } from "lucide-react";
import { PLAN_CHECKPOINTS, WEEKS } from "@/lib/curriculum";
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
          ? "border-ink-line bg-ink/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-5 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <img
            src="/logo.png"
            alt="Phantoms"
            width={32}
            height={30}
            className="drop-shadow-[0_0_10px_rgba(230,57,70,0.4)]"
          />
          <span className="hidden items-baseline gap-1.5 sm:flex">
            <span className="font-semibold tracking-tight text-snow">Phantoms</span>
            <span className="font-mincho text-[10px] font-bold text-crimson" aria-hidden="true">幻影</span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-snow-mute">
              JS Sprint
            </span>
          </span>
        </a>

        {/* Plan | Quizzes tabs */}
        <div
          className="flex items-center rounded-xl border border-ink-line bg-ink-soft/70 p-1"
          role="tablist"
          aria-label="Pages"
        >
          <a
            href="#top"
            role="tab"
            aria-selected={view === "plan"}
            className={cn(
              "rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson sm:px-3.5 sm:text-[13px]",
              view === "plan"
                ? "bg-crimson/15 text-crimson-bright shadow-[inset_0_0_0_1px_rgba(230,57,70,0.25)]"
                : "text-snow-mute hover:text-snow"
            )}
          >
            <span dir="rtl" className="font-arabic">الخطة</span>
            <span className="mx-1 hidden text-snow-mute/50 sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">Plan</span>
          </a>
          <a
            href="#quizzes"
            role="tab"
            aria-selected={view === "quizzes"}
            className={cn(
              "rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson sm:px-3.5 sm:text-[13px]",
              view === "quizzes"
                ? "bg-crimson/15 text-crimson-bright shadow-[inset_0_0_0_1px_rgba(230,57,70,0.25)]"
                : "text-snow-mute hover:text-snow"
            )}
          >
            <span dir="rtl" className="font-arabic">الاختبارات</span>
            <span className="mx-1 hidden text-snow-mute/50 sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">Quizzes</span>
          </a>
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-snow-mute transition-colors hover:text-snow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2.5 sm:flex" aria-live="polite">
            <div
              className="hidden h-2 w-28 overflow-hidden rounded-full border border-crimson/25 bg-ink-mid/70 sm:block"
              title={`${stat.done} / ${stat.total} ${view === "plan" ? "plan checkpoints" : "quizzes"}`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-crimson-dark to-crimson transition-all duration-500"
                style={{ width: `${hydrated ? stat.percent : 0}%` }}
              />
            </div>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                stat.percent === 100
                  ? "border-crimson/40 bg-crimson/10 text-crimson-bright"
                  : "border-ink-line bg-ink-soft/60 text-snow-dim"
              }`}
              title={`${stat.done} / ${stat.total} ${statLabel}`}
            >
              <Zap className="mr-1 inline size-3 align-[-1px] text-crimson" aria-hidden="true" />
              {hydrated ? `${stat.done}/${stat.total}` : view === "plan" ? `0/${PLAN_CHECKPOINTS}` : "0/3"}
            </span>
          </div>

          <AlertDialog>
            <AlertDialogTrigger
              aria-label="Reset all progress"
              className="grid size-9 place-items-center rounded-lg border border-ink-line bg-ink-soft/60 text-snow-mute transition-colors hover:border-crimson/50 hover:text-crimson-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </AlertDialogTrigger>
            <AlertDialogContent className="border-ink-line bg-ink-soft text-snow">
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all progress?</AlertDialogTitle>
                <AlertDialogDescription className="text-snow-mute">
                  Every topic, exercise, milestone and quiz result goes back to
                  zero — on the plan and the quizzes pages. This cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-ink-line bg-transparent text-snow-dim hover:bg-ink-mid hover:text-snow">
                  Keep my progress
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={resetAll}
                  className="bg-crimson text-snow hover:bg-crimson-dark"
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
