"use client";

import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  Lightbulb,
  Timer,
} from "lucide-react";
import type { Exercise, Session, Week } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { CodeBlock } from "./code-block";
import type { WeekAccent } from "./week-styles";

const CHECKBOX_CLS: Record<WeekAccent, string> = {
  gold:
    "size-5 cursor-pointer rounded-md border-stone-600 bg-stone-900 data-[state=checked]:border-amber-400 data-[state=checked]:bg-amber-400 data-[state=checked]:text-stone-950",
  champagne:
    "size-5 cursor-pointer rounded-md border-stone-600 bg-stone-900 data-[state=checked]:border-amber-200 data-[state=checked]:bg-amber-200 data-[state=checked]:text-stone-950",
  bronze:
    "size-5 cursor-pointer rounded-md border-stone-600 bg-stone-900 data-[state=checked]:border-orange-400 data-[state=checked]:bg-orange-400 data-[state=checked]:text-stone-950",
};

const DIFFICULTY_CLS: Record<Exercise["difficulty"], string> = {
  "Warm-up": "border-amber-200/30 bg-amber-200/10 text-amber-100",
  Easy: "border-amber-300/30 bg-amber-300/10 text-amber-200",
  Medium: "border-orange-400/30 bg-orange-400/10 text-orange-300",
};

function AgendaRow({
  session,
  accent,
  index,
}: {
  session: Session;
  accent: WeekAccent;
  index: number;
}) {
  const topic = session.topics[index];
  const { isDone, toggle } = useProgress();
  const done = isDone(topic.id);

  return (
    <li
      className={cn(
        "group flex gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-stone-900/60",
        done && "opacity-60"
      )}
    >
      <Checkbox
        id={topic.id}
        checked={done}
        onCheckedChange={() => toggle(topic.id)}
        aria-label={`Mark topic complete: ${topic.title}`}
        className={CHECKBOX_CLS[accent]}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <label
            htmlFor={topic.id}
            className={cn(
              "cursor-pointer text-sm font-medium",
              done ? "text-stone-500 line-through" : "text-stone-200"
            )}
          >
            {topic.title}
          </label>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-stone-800/80 px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums text-stone-400">
            <Timer className="size-2.5" aria-hidden="true" />
            {topic.minutes}m
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-stone-400">{topic.detail}</p>
      </div>
    </li>
  );
}

function ExerciseCard({
  exercise,
  accent,
  number,
}: {
  exercise: Exercise;
  accent: WeekAccent;
  number: number;
}) {
  const { isDone, toggle } = useProgress();
  const done = isDone(exercise.id);
  const [hintOpen, setHintOpen] = useState(false);

  return (
    <article
      className={cn(
        "rounded-xl border border-stone-800 bg-stone-950/60 p-4 transition-colors",
        done && "border-stone-800/60"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Ex {number}
            </span>
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-[10.5px] font-semibold",
                DIFFICULTY_CLS[exercise.difficulty]
              )}
            >
              {exercise.difficulty}
            </span>
          </div>
          <h5
            className={cn(
              "mt-1.5 text-sm font-semibold",
              done ? "text-stone-500" : "text-stone-100"
            )}
          >
            {exercise.title}
          </h5>
        </div>
        <label
          htmlFor={exercise.id}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-800 bg-stone-900/70 py-1 pl-3 pr-2.5 text-[11px] font-semibold text-stone-300 transition-colors hover:border-stone-600"
        >
          <Checkbox
            id={exercise.id}
            checked={done}
            onCheckedChange={() => toggle(exercise.id)}
            className={CHECKBOX_CLS[accent]}
          />
          {done ? "Solved" : "I solved it"}
        </label>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-stone-400">{exercise.prompt}</p>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <Collapsible open={hintOpen} onOpenChange={setHintOpen}>
          <CollapsibleTrigger className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-[12px] font-semibold text-amber-300 transition-colors hover:bg-amber-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
            <Lightbulb className="size-3.5" aria-hidden="true" />
            {hintOpen ? "Hide hint" : "Hint"}
          </CollapsibleTrigger>
          <CollapsibleContent className="overflow-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0">
            <p className="mt-3 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3.5 py-2.5 text-[13px] leading-relaxed text-amber-200/90">
              {exercise.hint}
            </p>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible>
          <CollapsibleTrigger className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-[12px] font-semibold text-stone-300 transition-colors hover:border-stone-500 hover:text-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500">
            <Check className="size-3.5" aria-hidden="true" />
            Peek solution
            <ChevronDown className="size-3 transition-transform data-[state=open]:rotate-180" aria-hidden="true" />
          </CollapsibleTrigger>
          <CollapsibleContent className="overflow-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0">
            <div className="mt-3">
              <CodeBlock code={exercise.solution} label={`${exercise.title.toLowerCase().replace(/\s+/g, "-")}.js`} />
              {exercise.solutionNote && (
                <p className="mt-2.5 flex gap-2 rounded-lg border border-stone-800 bg-stone-900/50 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-stone-400">
                  <span className="font-semibold text-stone-300">Takeaway:</span>
                  {exercise.solutionNote}
                </p>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </article>
  );
}

export function SessionCard({ session, accent }: { session: Session; accent: WeekAccent }) {
  const { countDone } = useProgress();
  const topicIds = session.topics.map((t) => t.id);
  const exerciseIds = session.exercises.map((e) => e.id);
  const sessionDone = countDone([...topicIds, ...exerciseIds]);
  const sessionTotal = topicIds.length + exerciseIds.length;
  const totalMinutes = session.topics.reduce((n, t) => n + t.minutes, 0);

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/40">
      {/* header (always visible) */}
      <div className="flex items-start gap-4 border-b border-stone-800 p-5 sm:p-6">
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-xl border font-mono text-sm font-bold",
            sessionDone === sessionTotal
              ? "border-amber-300/40 bg-amber-300/15 text-amber-200"
              : "border-stone-700 bg-stone-900 text-stone-300"
          )}
        >
          {sessionDone === sessionTotal ? <Check className="size-5" aria-hidden="true" /> : session.code}
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="text-base font-semibold text-stone-100 sm:text-lg">{session.title}</h4>
          <p className="mt-0.5 text-[13px] text-stone-500">{session.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-800/80 px-2.5 py-1 text-[11px] font-medium text-stone-400">
              <Timer className="size-3" aria-hidden="true" />
              {totalMinutes >= 115 ? "~2 hours" : `${totalMinutes} min`}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-800/80 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-stone-400">
              <ClipboardList className="size-3" aria-hidden="true" />
              {sessionDone}/{sessionTotal} done
            </span>
            <div className="hidden h-2 w-24 overflow-hidden rounded-full border border-stone-700/60 bg-stone-800/60 sm:block">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-500"
                style={{ width: `${(sessionDone / sessionTotal) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* body */}
      <div className="space-y-6 p-5 sm:p-6">
        {/* agenda */}
        <section aria-label={`${session.title} agenda`}>
          <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
            <BookOpen className="size-3.5" aria-hidden="true" />
            Agenda
          </h6>
          <ul className="mt-3 space-y-0.5">
            {session.topics.map((_, i) => (
              <AgendaRow key={session.topics[i].id} session={session} accent={accent} index={i} />
            ))}
          </ul>
        </section>

        {/* exercises */}
        <section aria-label={`${session.title} exercises`}>
          <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
            <ClipboardList className="size-3.5" aria-hidden="true" />
            Practice exercises
          </h6>
          <div className="mt-3 space-y-3">
            {session.exercises.map((e, i) => (
              <ExerciseCard key={e.id} exercise={e} accent={accent} number={i + 1} />
            ))}
          </div>
        </section>

        {/* docs */}
        <section aria-label="Session reading">
          <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
            <BookOpen className="size-3.5" aria-hidden="true" />
            Read along
          </h6>
          <div className="mt-3 flex flex-wrap gap-2">
            {session.docs.map((d) => (
              <a
                key={d.url}
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-900/60 px-3 py-1.5 text-[12.5px] font-medium text-stone-300 transition-colors hover:border-stone-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
              >
                {d.label}
                <ExternalLink className="size-3 text-stone-500" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
