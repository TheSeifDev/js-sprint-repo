"use client";

import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  Hammer,
  Lightbulb,
  ListChecks,
  Timer,
  Zap,
} from "lucide-react";
import type { Day, DayKind, DayTask, Exercise, Topic } from "@/lib/curriculum";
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
    "size-5 cursor-pointer rounded-md border-ink-line bg-ink-soft data-[state=checked]:border-crimson data-[state=checked]:bg-crimson data-[state=checked]:text-snow",
  champagne:
    "size-5 cursor-pointer rounded-md border-ink-line bg-ink-soft data-[state=checked]:border-crimson-bright data-[state=checked]:bg-crimson-bright data-[state=checked]:text-snow",
  bronze:
    "size-5 cursor-pointer rounded-md border-ink-line bg-ink-soft data-[state=checked]:border-crimson-dark data-[state=checked]:bg-crimson-dark data-[state=checked]:text-snow",
};

const DIFFICULTY_CLS: Record<Exercise["difficulty"], string> = {
  "Warm-up": "border-crimson/25 bg-crimson/10 text-crimson-bright/90",
  Easy: "border-crimson/30 bg-crimson/15 text-crimson-bright",
  Medium: "border-crimson-dark/40 bg-crimson-dark/15 text-[#e07b80]",
};

const KIND_META: Record<DayKind, { label: string; icon: typeof Zap; cls: string }> = {
  study: {
    label: "Study day",
    icon: BookOpen,
    cls: "border-ink-line bg-ink-mid/70 text-snow-mute",
  },
  build: {
    label: "Build day",
    icon: Hammer,
    cls: "border-crimson/30 bg-crimson/10 text-crimson-bright",
  },
  ship: {
    label: "Ship day",
    icon: Zap,
    cls: "border-crimson/40 bg-crimson/15 text-crimson-bright",
  },
};

const fmtMinutes = (m: number) =>
  m >= 90 ? `~${(m / 60).toFixed(m % 60 === 0 ? 0 : 1)}h` : `${m} min`;

function TopicRow({
  topic,
  accent,
}: {
  topic: Topic;
  accent: WeekAccent;
}) {
  const { isDone, toggle } = useProgress();
  const done = isDone(topic.id);

  return (
    <li
      className={cn(
        "group flex gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-ink-soft/60",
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
              done ? "text-snow-mute line-through" : "text-snow-dim"
            )}
          >
            {topic.title}
          </label>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink-mid/80 px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums text-snow-mute">
            <Timer className="size-2.5" aria-hidden="true" />
            {topic.minutes}m
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-snow-mute">{topic.detail}</p>
      </div>
    </li>
  );
}

function TaskRow({
  task,
  accent,
}: {
  task: DayTask;
  accent: WeekAccent;
}) {
  const { isDone, toggle } = useProgress();
  const done = isDone(task.id);

  return (
    <li
      className={cn(
        "flex items-start gap-3 rounded-xl border border-ink-line/80 bg-ink-soft/40 px-3 py-2.5 transition-colors hover:border-ink-line hover:bg-ink-soft/70",
        done && "opacity-60"
      )}
    >
      <Checkbox
        id={task.id}
        checked={done}
        onCheckedChange={() => toggle(task.id)}
        aria-label={`Mark task complete: ${task.text}`}
        className={cn(CHECKBOX_CLS[accent], "mt-0.5")}
      />
      <label
        htmlFor={task.id}
        className={cn(
          "min-w-0 flex-1 cursor-pointer text-[13.5px] leading-relaxed",
          done ? "text-snow-mute line-through" : "text-snow-dim"
        )}
      >
        <span className="block">{task.text}</span>
        <span
          dir="rtl"
          lang="ar"
          className="mt-1.5 block font-arabic text-[12.5px] leading-[1.9] text-snow-mute"
        >
          {task.ar}
        </span>
      </label>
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
        "rounded-xl border border-ink-line bg-ink/60 p-4 transition-colors",
        done && "border-ink-line/60"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-snow-mute">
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
              done ? "text-snow-mute" : "text-snow"
            )}
          >
            {exercise.title}
          </h5>
        </div>
        <label
          htmlFor={exercise.id}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-snow-mute/40 bg-ink-mid/70 py-1 pl-3 pr-2.5 text-[11px] font-semibold text-snow-dim transition-colors hover:border-crimson/60 hover:text-snow"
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

      <p className="mt-3 text-[13px] leading-relaxed text-snow-mute">{exercise.prompt}</p>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <Collapsible open={hintOpen} onOpenChange={setHintOpen}>
          <CollapsibleTrigger className="inline-flex items-center gap-1.5 rounded-lg border border-crimson/25 bg-crimson/10 px-3 py-1.5 text-[12px] font-semibold text-crimson-bright transition-colors hover:bg-crimson/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson">
            <Lightbulb className="size-3.5" aria-hidden="true" />
            {hintOpen ? "Hide hint" : "Hint"}
          </CollapsibleTrigger>
          <CollapsibleContent className="overflow-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0">
            <p className="mt-3 rounded-lg border border-crimson/20 bg-crimson/5 px-3.5 py-2.5 text-[13px] leading-relaxed text-snow-dim/90">
              {exercise.hint}
            </p>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible>
          <CollapsibleTrigger className="inline-flex items-center gap-1.5 rounded-lg border border-ink-line bg-ink-mid px-3 py-1.5 text-[12px] font-semibold text-snow-dim transition-colors hover:border-snow-mute hover:text-snow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson">
            <Check className="size-3.5" aria-hidden="true" />
            Peek solution
            <ChevronDown className="size-3 transition-transform data-[state=open]:rotate-180" aria-hidden="true" />
          </CollapsibleTrigger>
          <CollapsibleContent className="overflow-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0">
            <div className="mt-3">
              <CodeBlock code={exercise.solution} label={`${exercise.title.toLowerCase().replace(/\s+/g, "-")}.js`} />
              {exercise.solutionNote && (
                <p className="mt-2.5 flex gap-2 rounded-lg border border-ink-line bg-ink-soft/50 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-snow-mute">
                  <span className="font-semibold text-snow-dim">Takeaway:</span>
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

export function DayCard({ day, accent }: { day: Day; accent: WeekAccent }) {
  const { countDone } = useProgress();
  const topicIds = day.topics.map((t) => t.id);
  const taskIds = day.tasks.map((t) => t.id);
  const exerciseIds = day.exercises.map((e) => e.id);
  const allIds = [...topicIds, ...taskIds, ...exerciseIds];
  const dayDone = countDone(allIds);
  const dayTotal = allIds.length;
  const complete = dayTotal > 0 && dayDone === dayTotal;
  const kind = KIND_META[day.kind];

  return (
    <article
      id={day.id}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/40"
    >
      {/* header (always visible) */}
      <div className="flex items-start gap-4 border-b border-ink-line p-5 sm:p-6">
        {/* day code — a small hanko stamp: W1D1 */}
        <span
          className={cn(
            "grid size-11 shrink-0 -rotate-3 place-items-center rounded-lg border font-mono text-[12px] font-black tracking-tight transition-colors",
            complete
              ? "border-crimson bg-crimson text-snow shadow-[inset_0_0_0_2px_rgba(245,243,239,0.15)]"
              : day.kind === "ship"
                ? "border-crimson/50 bg-crimson/10 text-crimson-bright"
                : "border-crimson/40 bg-crimson/5 text-crimson"
          )}
        >
          {complete ? <Check className="size-5" aria-hidden="true" /> : day.code}
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="text-base font-semibold text-snow sm:text-lg">{day.title}</h4>
          <p className="mt-0.5 text-[13px] text-snow-mute">{day.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                kind.cls
              )}
            >
              <kind.icon className="size-3" aria-hidden="true" />
              {kind.label}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-mid/80 px-2.5 py-1 text-[11px] font-medium text-snow-mute">
              <Timer className="size-3" aria-hidden="true" />
              {fmtMinutes(day.minutes)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-mid/80 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-snow-mute">
              <ClipboardList className="size-3" aria-hidden="true" />
              {dayDone}/{dayTotal} done
            </span>
            <div className="hidden h-2 w-24 overflow-hidden rounded-full border border-ink-line/60 bg-ink-mid/60 sm:block">
              <div
                className="h-full rounded-full bg-crimson transition-all duration-500"
                style={{ width: `${dayTotal ? (dayDone / dayTotal) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* body */}
      <div className="space-y-6 p-5 sm:p-6">
        {/* topics */}
        {day.topics.length > 0 && (
          <section aria-label={`${day.title} topics`}>
            <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute">
              <BookOpen className="size-3.5 text-crimson" aria-hidden="true" />
              Today&apos;s topics
              <span dir="rtl" className="font-arabic text-[11px] tracking-normal text-snow-mute/70">· مواضيع اليوم</span>
            </h6>
            <ul className="mt-3 space-y-0.5">
              {day.topics.map((t) => (
                <TopicRow key={t.id} topic={t} accent={accent} />
              ))}
            </ul>
          </section>
        )}

        {/* daily tasks */}
        {day.tasks.length > 0 && (
          <section aria-label={`${day.title} tasks`}>
            <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute">
              <ListChecks className="size-3.5 text-crimson" aria-hidden="true" />
              Daily tasks
              <span dir="rtl" className="font-arabic text-[11px] tracking-normal text-snow-mute/70">· مهام اليوم</span>
            </h6>
            <ul className="mt-3 space-y-1.5">
              {day.tasks.map((t) => (
                <TaskRow key={t.id} task={t} accent={accent} />
              ))}
            </ul>
          </section>
        )}

        {/* exercises */}
        {day.exercises.length > 0 && (
          <section aria-label={`${day.title} exercises`}>
            <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute">
              <ClipboardList className="size-3.5 text-crimson" aria-hidden="true" />
              Practice exercises
            </h6>
            <div className="mt-3 space-y-3">
              {day.exercises.map((e, i) => (
                <ExerciseCard key={e.id} exercise={e} accent={accent} number={i + 1} />
              ))}
            </div>
          </section>
        )}

        {/* docs */}
        {day.docs.length > 0 && (
          <section aria-label="Day reading">
            <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute">
              <BookOpen className="size-3.5 text-crimson" aria-hidden="true" />
              Read along
            </h6>
            <div className="mt-3 flex flex-wrap gap-2">
              {day.docs.map((d) => (
                <a
                  key={d.url}
                  href={d.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ink-line bg-ink-mid/60 px-3 py-1.5 text-[12.5px] font-medium text-snow-dim transition-colors hover:border-crimson/50 hover:text-snow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                >
                  {d.label}
                  <ExternalLink className="size-3 text-snow-mute" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
