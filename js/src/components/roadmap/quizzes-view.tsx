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
import { WEEK_STYLES, WEEK_JP } from "./week-styles";
import { QuizCard } from "./quiz-card";
import { GhostKanji, Hanko, Sakura, Waves, RedDivider } from "./phantoms";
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
      {/* ---- quizzes hero — Phantoms volume II cover ---- */}
      <header className="relative overflow-hidden border-b border-ink-line/70">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-crimson/10 blur-3xl" />
          <div className="absolute top-24 right-[-8rem] h-64 w-64 rounded-full bg-crimson-bright/5 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgb(138 138 146 / 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgb(138 138 146 / 0.25) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
            }}
          />
        </div>

        <GhostKanji char="試験" className="-right-6 top-8 hidden text-[8rem] lg:block" />
        <Sakura className="left-[8%] top-32 rotate-[15deg]" crimson />
        <Sakura className="left-[16%] bottom-72 -rotate-12 hidden xl:block" />
        <Hanko text="試験" className="right-6 top-6 hidden md:grid" />
        <Waves />

        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pt-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-4 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-snow-mute"
          >
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
              Vol. 02 — The Quizzes
            </span>
            <span dir="rtl" className="font-arabic text-[11px] tracking-normal">
              فريق Phantoms · Phantom Solutions
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-8 font-mincho text-sm font-medium tracking-[0.45em] text-crimson"
            dir="ltr"
          >
            試験 · الاختبار
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-3 text-4xl font-semibold tracking-tight text-snow sm:text-5xl"
          >
            The quizzes.
            <span dir="rtl" className="mt-1 block font-arabic text-2xl font-bold text-snow-dim/80 sm:text-3xl">
              أثبت إتقانك لكل أسبوع
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 flex justify-start"
          >
            <RedDivider />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-5 max-w-2xl text-base leading-[1.9] text-snow-dim"
          >
            Three checkpoint quizzes — six questions each, instant grading, and
            an explanation under every answer. Take Week N&apos;s quiz after its
            seven daily missions; pass with 4 or more, retry whenever you like. Your
            plan progress and quiz progress are tracked separately.
          </motion.p>

          {/* quiz progress + meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-3.5 rounded-xl border border-crimson/25 bg-crimson/5 px-4 py-3">
              <ListChecks className="size-4 shrink-0 text-crimson" aria-hidden="true" />
              <div className="text-sm">
                <span className="font-mono font-semibold tabular-nums text-crimson-bright">
                  {hydrated ? quizStats.done : 0}/3
                </span>
                <span className="text-snow-mute"> quizzes taken</span>
              </div>
              <div className="hidden h-2 w-28 overflow-hidden rounded-full border border-crimson/20 bg-ink-mid/70 sm:block">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-crimson-dark to-crimson transition-all duration-500"
                  style={{ width: `${hydrated ? quizStats.percent : 0}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-ink-line bg-ink-soft/60 px-4 py-3 text-sm text-snow-dim">
              <Brain className="size-4 text-crimson" aria-hidden="true" />
              {totalQuestions} questions · pass at 4+
            </div>

            <AlertDialog>
              <AlertDialogTrigger
                aria-label="Reset quiz progress"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink-line bg-ink-soft/60 px-4 text-[13px] font-semibold text-snow-dim transition-colors hover:border-crimson/50 hover:text-crimson-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset quizzes
              </AlertDialogTrigger>
              <AlertDialogContent className="border-ink-line bg-ink-soft text-snow">
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset quiz progress?</AlertDialogTitle>
                  <AlertDialogDescription className="text-snow-mute">
                    All three quizzes go back to unanswered. Your plan
                    checkpoints stay exactly as they are.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="border-ink-line bg-transparent text-snow-dim hover:bg-ink-mid hover:text-snow">
                    Keep my results
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={resetQuizProgress}
                    className="bg-crimson text-snow hover:bg-crimson-dark"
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
            transition={{ duration: 0.55, delay: 0.4 }}
            href="#top"
            className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-snow-mute transition-colors hover:text-crimson-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to the plan · <span dir="rtl" className="font-arabic">العودة للخطة</span>
          </motion.a>
        </div>
      </header>

      {/* ---- quiz sections ---- */}
      <div className="mx-auto max-w-6xl space-y-14 px-5 py-12 lg:px-8">
        {WEEKS.map((w) => {
          const st = WEEK_STYLES[w.accent];
          const jp = WEEK_JP[w.number];
          const qdone = isDone(w.quiz.id);
          return (
            <section key={w.quiz.id} id={`quiz-w${w.number}`} className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink-line/70 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest",
                        st.chip
                      )}
                    >
                      <span className="font-mincho text-[12px] font-bold" aria-hidden="true">{jp.numeral}</span>
                      Week {w.number}
                    </span>
                    <span className="text-[11px] font-medium text-snow-mute">
                      Take after Week {w.number}&apos;s 7 days · {w.quiz.questions.length} questions
                    </span>
                    {qdone && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-crimson/40 bg-crimson/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-crimson-bright">
                        Completed
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-snow">
                    {w.quiz.title}
                  </h2>
                </div>
                <a
                  href={`#${w.id}`}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-snow-mute transition-colors hover:text-crimson-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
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
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-line bg-ink-soft/40 p-6">
          <div className="flex items-center gap-3.5">
            <Sparkles className="size-5 shrink-0 text-crimson" aria-hidden="true" />
            <p className="max-w-md text-sm leading-relaxed text-snow-dim">
              Prefer paper? The printable booklet holds every quiz with the
              full answer key — Volume II of the sprint.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/downloads/JavaScript-Sprint-Quizzes.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-crimson/30 bg-crimson/10 px-4 text-[13px] font-semibold text-crimson-bright transition-colors hover:bg-crimson/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <FileText className="size-4" aria-hidden="true" />
              Vol II — The Quizzes (PDF)
            </a>
            <a
              href="#top"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-crimson px-4 text-[13px] font-semibold text-snow transition hover:bg-crimson-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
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
