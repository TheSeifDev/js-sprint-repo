"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Brain,
  FileText,
  ListChecks,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { QUIZ_IDS, WEEKS } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { WEEK_STYLES } from "./week-styles";
import { QuizCard } from "./quiz-card";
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

export function QuizzesView() {
  const { quizStats, isDone, setDone, hydrated } = useProgress();
  const [resetKey, setResetKey] = useState(0);

  const totalQuestions = WEEKS.reduce((n, w) => n + w.quiz.questions.length, 0);

  const resetQuizProgress = () => {
    QUIZ_IDS.forEach((id) => setDone(id, false));
    setResetKey((k) => k + 1);
    toast.info("Quiz progress reset — three fresh attempts.", {
      description: "Quiz completions are cleared. Your plan progress is untouched.",
    });
  };

  return (
    <div id="quizzes" className="scroll-mt-24">
      {/* ---- quizzes hero ---- */}
      <header className="relative overflow-hidden border-b border-stone-800/70">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-amber-300/10 blur-3xl" />
          <div className="absolute top-24 right-[-8rem] h-64 w-64 rounded-full bg-amber-100/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgb(168 162 158 / 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgb(168 162 158 / 0.25) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1.5 text-xs font-medium text-amber-200"
          >
            <BookOpenCheck className="size-3.5" aria-hidden="true" />
            Volume II — separate from the plan, on purpose
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-4xl font-semibold tracking-tight text-stone-50 sm:text-5xl"
          >
            The quizzes.
            <br />
            <span className="bg-gradient-to-r from-yellow-100 via-amber-200 to-amber-500 bg-clip-text text-transparent">
              Prove each week.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-stone-400 sm:text-lg"
          >
            Three checkpoint quizzes — six questions each, instant grading, and
            an explanation under every answer. Take Week N&apos;s quiz after its
            two sessions; pass with 4 or more, retry whenever you like. Your
            plan progress and quiz progress are tracked separately.
          </motion.p>

          {/* quiz progress + meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-3.5 rounded-xl border border-amber-300/25 bg-amber-300/5 px-4 py-3">
              <ListChecks className="size-4 shrink-0 text-amber-300" aria-hidden="true" />
              <div className="text-sm">
                <span className="font-mono font-semibold tabular-nums text-amber-200">
                  {hydrated ? quizStats.done : 0}/3
                </span>
                <span className="text-stone-400"> quizzes taken</span>
              </div>
              <div className="hidden h-2 w-28 overflow-hidden rounded-full border border-amber-200/20 bg-stone-800/70 sm:block">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 transition-all duration-500"
                  style={{ width: `${hydrated ? quizStats.percent : 0}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-stone-800 bg-stone-900/60 px-4 py-3 text-sm text-stone-300">
              <Brain className="size-4 text-amber-300" aria-hidden="true" />
              {totalQuestions} questions · pass at 4+
            </div>

            <AlertDialog>
              <AlertDialogTrigger
                aria-label="Reset quiz progress"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-stone-700 bg-stone-900/60 px-4 text-[13px] font-semibold text-stone-300 transition-colors hover:border-amber-300/50 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset quizzes
              </AlertDialogTrigger>
              <AlertDialogContent className="border-stone-800 bg-stone-900 text-stone-100">
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset quiz progress?</AlertDialogTitle>
                  <AlertDialogDescription className="text-stone-400">
                    All three quizzes go back to unanswered. Your plan
                    checkpoints stay exactly as they are.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="border-stone-700 bg-transparent text-stone-200 hover:bg-stone-800 hover:text-white">
                    Keep my results
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={resetQuizProgress}
                    className="bg-red-500/90 text-white hover:bg-red-500"
                  >
                    Reset quizzes
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            href="#top"
            className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-stone-400 transition-colors hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to the plan
          </motion.a>
        </div>
      </header>

      {/* ---- quiz sections ---- */}
      <div className="mx-auto max-w-6xl space-y-14 px-5 py-12 lg:px-8">
        {WEEKS.map((w) => {
          const st = WEEK_STYLES[w.accent];
          const qdone = isDone(w.quiz.id);
          return (
            <section key={w.quiz.id} id={`quiz-w${w.number}`} className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-800/70 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest",
                        st.chip
                      )}
                    >
                      Week {w.number}
                    </span>
                    <span className="text-[11px] font-medium text-stone-500">
                      Take after Week {w.number} sessions · {w.quiz.questions.length} questions
                    </span>
                    {qdone && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-amber-200">
                        Completed
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-100">
                    {w.quiz.title}
                  </h2>
                </div>
                <a
                  href={`#${w.id}`}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-stone-400 transition-colors hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  Review the plan — Week {w.number}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-5">
                <QuizCard key={`${w.quiz.id}-${resetKey}`} quiz={w.quiz} accent={w.accent} />
              </div>
            </section>
          );
        })}

        {/* bottom note: printable booklet + back to plan */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-800 bg-stone-900/40 p-6">
          <div className="flex items-center gap-3.5">
            <Sparkles className="size-5 shrink-0 text-amber-300" aria-hidden="true" />
            <p className="max-w-md text-sm leading-relaxed text-stone-300">
              Prefer paper? The printable booklet holds every quiz with the
              full answer key — Volume II of the sprint.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/downloads/JavaScript-Sprint-Quizzes.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 text-[13px] font-semibold text-amber-200 transition-colors hover:bg-amber-300/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <FileText className="size-4" aria-hidden="true" />
              Vol II — The Quizzes (PDF)
            </a>
            <a
              href="#top"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-yellow-300 to-amber-400 px-4 text-[13px] font-semibold text-stone-950 transition hover:from-yellow-200 hover:to-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to the plan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
