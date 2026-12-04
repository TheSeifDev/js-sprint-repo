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
    text: "text-crimson",
    chip: "bg-crimson/10 border border-crimson/25 text-crimson-bright",
    border: "border-crimson/30",
    bar: "bg-crimson",
  },
  champagne: {
    text: "text-crimson-bright",
    chip: "bg-crimson-bright/10 border border-crimson-bright/25 text-crimson-bright",
    border: "border-crimson-bright/25",
    bar: "bg-crimson-bright",
  },
  bronze: {
    text: "text-crimson-dark",
    chip: "bg-crimson-dark/15 border border-crimson-dark/35 text-[#d97076]",
    border: "border-crimson-dark/40",
    bar: "bg-crimson-dark",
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
    <article className={cn("overflow-hidden rounded-2xl border bg-ink-soft/40", quizDone ? "border-crimson/40" : "border-ink-line")}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className={cn("grid size-10 place-items-center rounded-lg border", quizDone ? "border-crimson/40 bg-crimson/15 text-crimson-bright" : st.border)}>
            <Brain className={cn("size-5", quizDone ? "text-crimson-bright" : st.text)} aria-hidden="true" />
          </span>
          <div>
            <h4 className="text-base font-semibold text-snow">{quiz.title}</h4>
            <p className="mt-0.5 text-[12.5px] text-snow-mute">{quiz.description}</p>
          </div>
        </div>
        {quizDone && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/40 bg-crimson/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-crimson-bright">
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
                isCorrect && "border-crimson/30 bg-crimson/5",
                isWrong && "border-crimson-dark/40 bg-crimson-dark/5",
                !submitted && "border-ink-line bg-ink/50"
              )}
            >
              <legend className="flex items-center gap-2 px-1 text-sm font-medium text-snow-dim">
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
                        "flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson",
                        !submitted && "border-ink-line bg-ink-mid/60 text-snow-dim hover:border-ink-line hover:text-snow",
                        !submitted && selected && "border-crimson/60 bg-crimson/10 text-snow",
                        submitted && isAnswer && "border-crimson/50 bg-crimson/10 text-snow",
                        submitted && !isAnswer && selected && "border-crimson-dark/50 bg-crimson-dark/10 text-snow-mute",
                        submitted && !isAnswer && !selected && "border-ink-line/60 opacity-50"
                      )}
                    >
                      <span className="font-mono text-[11px] text-snow-mute">
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      <span className="flex-1">{opt}</span>
                      {submitted && isAnswer && <Check className="size-4 shrink-0 text-crimson" aria-hidden="true" />}
                      {submitted && !isAnswer && selected && <X className="size-4 shrink-0 text-crimson-dark" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-3 flex gap-2 border-t border-ink-line pt-3 text-[12.5px] leading-relaxed text-snow-mute">
                  <span className={cn("font-semibold", isCorrect ? "text-crimson-bright" : "text-[#d97076]")}>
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
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-ink-line bg-ink/60 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-crimson/50 bg-crimson/5 font-mono text-sm font-bold tabular-nums text-snow">
                {score}
              </div>
              <div>
                <p className="text-sm font-semibold text-snow">
                  {score === quiz.questions.length
                    ? "Flawless — week mastered."
                    : score >= 4
                      ? "Passed — review the misses."
                      : "Re-read before continuing."}
                </p>
                <p className="text-[12px] text-snow-mute">
                  {score} out of {quiz.questions.length} correct
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={retry}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink-line bg-ink-mid px-4 text-[13px] font-semibold text-snow-dim transition-colors hover:border-snow-mute hover:text-snow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Try again
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-2 w-28 overflow-hidden rounded-full border border-ink-line/60 bg-ink-mid/60">
                <div className={cn("h-full rounded-full transition-all duration-300", st.bar)} style={{ width: `${(answeredCount / quiz.questions.length) * 100}%` }} />
              </div>
              <span className="font-mono text-xs tabular-nums text-snow-mute">
                {answeredCount}/{quiz.questions.length} answered
              </span>
            </div>
            <button
              type="button"
              onClick={submit}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-lg px-5 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                answeredCount === quiz.questions.length
                  ? "bg-crimson text-snow hover:bg-crimson-dark focus-visible:outline-crimson"
                  : "cursor-not-allowed border border-ink-line bg-ink-mid text-snow-mute"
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
