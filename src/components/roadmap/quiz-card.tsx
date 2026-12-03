"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Brain, Check, RotateCcw, X } from "lucide-react";
import type { Quiz } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import type { WeekAccent } from "./week-styles";

const ACCENT: Record<WeekAccent, { text: string; chip: string; border: string; bar: string }> = {
  gold: {
    text: "text-amber-300",
    chip: "bg-amber-300/10 border border-amber-300/25 text-amber-200",
    border: "border-amber-300/30",
    bar: "bg-amber-400",
  },
  champagne: {
    text: "text-amber-100",
    chip: "bg-amber-100/10 border border-amber-100/25 text-amber-100/90",
    border: "border-amber-100/25",
    bar: "bg-amber-200",
  },
  bronze: {
    text: "text-orange-300",
    chip: "bg-orange-300/10 border border-orange-300/25 text-orange-200",
    border: "border-orange-300/30",
    bar: "bg-orange-400",
  },
};

export function QuizCard({ quiz, accent }: { quiz: Quiz; accent: WeekAccent }) {
  const { isDone, setDone } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () => quiz.questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0),
    [answers, quiz.questions]
  );
  const quizDone = isDone(quiz.id);

  const select = (qi: number, oi: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
  };

  const submit = () => {
    if (answeredCount < quiz.questions.length) {
      toast.warning("Answer every question first", {
        description: `${quiz.questions.length - answeredCount} question(s) still unanswered.`,
      });
      return;
    }
    setSubmitted(true);
    setDone(quiz.id, true);
    const s = quiz.questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    if (s === quiz.questions.length) {
      toast.success("Perfect score — you own this week.", { description: `${s}/${quiz.questions.length}, flawless.` });
    } else if (s >= 4) {
      toast.success("Checkpoint passed", { description: `${s}/${quiz.questions.length} — solid. Review the misses before next week.` });
    } else {
      toast.info("Under 4/6 — worth a re-read", { description: `You scored ${s}/${quiz.questions.length}. Revisit the weak topics, then retry.` });
    }
  };

  const retry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const st = ACCENT[accent];

  return (
    <article className={cn("overflow-hidden rounded-2xl border bg-stone-900/40", quizDone ? "border-amber-300/40" : "border-stone-800")}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className={cn("grid size-10 place-items-center rounded-xl border", quizDone ? "border-amber-300/40 bg-amber-300/15 text-amber-200" : st.border)}>
            <Brain className={cn("size-5", quizDone ? "text-amber-200" : st.text)} aria-hidden="true" />
          </span>
          <div>
            <h4 className="text-base font-semibold text-stone-100">{quiz.title}</h4>
            <p className="mt-0.5 text-[12.5px] text-stone-500">{quiz.description}</p>
          </div>
        </div>
        {quizDone && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
            <Check className="size-3" aria-hidden="true" />
            {submitted ? "Attempted" : "Completed"}
          </span>
        )}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {quiz.questions.map((q, qi) => {
          const chosen = answers[qi];
          const isCorrect = submitted && chosen === q.answer;
          const isWrong = submitted && chosen !== undefined && chosen !== q.answer;

          return (
            <fieldset
              key={qi}
              className={cn(
                "rounded-xl border p-4 transition-colors",
                isCorrect && "border-amber-300/30 bg-amber-300/5",
                isWrong && "border-red-400/30 bg-red-400/5",
                !submitted && "border-stone-800 bg-stone-950/50"
              )}
            >
              <legend className="flex items-center gap-2 px-1 text-sm font-medium text-stone-200">
                <span className={cn("font-mono text-[11px] font-bold", st.text)}>Q{qi + 1}</span>
                {q.question}
              </legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const selected = chosen === oi;
                  const isAnswer = q.answer === oi;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={submitted}
                      onClick={() => select(qi, oi)}
                      aria-pressed={selected}
                      className={cn(
                        "flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500",
                        !submitted && "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-600 hover:text-stone-100",
                        !submitted && selected && "border-amber-400/60 bg-amber-400/10 text-amber-100",
                        submitted && isAnswer && "border-amber-300/50 bg-amber-300/10 text-amber-100",
                        submitted && !isAnswer && selected && "border-red-400/50 bg-red-400/10 text-red-300",
                        submitted && !isAnswer && !selected && "border-stone-800/60 opacity-50"
                      )}
                    >
                      <span className="font-mono text-[11px] text-stone-500">
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      <span className="flex-1">{opt}</span>
                      {submitted && isAnswer && <Check className="size-4 shrink-0 text-amber-300" aria-hidden="true" />}
                      {submitted && !isAnswer && selected && <X className="size-4 shrink-0 text-red-400" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-3 flex gap-2 border-t border-stone-800 pt-3 text-[12.5px] leading-relaxed text-stone-400">
                  <span className={cn("font-semibold", isCorrect ? "text-amber-200" : "text-red-300")}>
                    {isCorrect ? "Correct." : "Why:"}
                  </span>
                  {q.explanation}
                </p>
              )}
            </fieldset>
          );
        })}

        {/* footer */}
        {submitted ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-800 bg-stone-950/60 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-amber-300/50 bg-amber-300/5 font-mono text-sm font-bold tabular-nums text-amber-100">
                {score}
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-100">
                  {score === quiz.questions.length
                    ? "Flawless — week mastered."
                    : score >= 4
                      ? "Passed — review the misses."
                      : "Re-read before continuing."}
                </p>
                <p className="text-[12px] text-stone-500">
                  {score} out of {quiz.questions.length} correct
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={retry}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-stone-700 bg-stone-900 px-4 text-[13px] font-semibold text-stone-200 transition-colors hover:border-stone-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Try again
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-2 w-28 overflow-hidden rounded-full border border-stone-700/60 bg-stone-800/60">
                <div className={cn("h-full rounded-full transition-all duration-300", st.bar)} style={{ width: `${(answeredCount / quiz.questions.length) * 100}%` }} />
              </div>
              <span className="font-mono text-xs tabular-nums text-stone-500">
                {answeredCount}/{quiz.questions.length} answered
              </span>
            </div>
            <button
              type="button"
              onClick={submit}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-lg px-5 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                answeredCount === quiz.questions.length
                  ? "bg-amber-400 text-stone-950 hover:bg-amber-300 focus-visible:outline-amber-400"
                  : "cursor-not-allowed border border-stone-800 bg-stone-900 text-stone-500"
              )}
            >
              Submit answers
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
