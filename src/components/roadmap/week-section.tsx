"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain, CalendarDays, Check, Flag, Layers, Timer } from "lucide-react";
import type { Week } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { WEEK_STYLES } from "./week-styles";
import { SessionCard } from "./session-card";
import { ProjectCard } from "./project-card";

export function WeekSection({ week }: { week: Week }) {
  const st = WEEK_STYLES[week.accent];
  const { weekStats, isDone } = useProgress();
  const stats = weekStats(week.id);
  const complete = stats.percent === 100;
  const quizDone = isDone(week.quiz.id);

  return (
    <section id={week.id} aria-labelledby={`${week.id}-title`} className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        {/* week header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className={cn(
            "relative overflow-hidden rounded-2xl border bg-stone-900/40 p-6 sm:p-8",
            complete ? "border-amber-300/40" : "border-stone-800"
          )}
        >
          <div aria-hidden="true" className={cn("absolute -left-16 -top-16 size-48 rounded-full blur-3xl", st.glow)} />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={cn("rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest", st.chip)}>
                  Week {week.number}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  Days {(week.number - 1) * 7 + 1}–{week.number * 7}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500">
                  <Timer className="size-3.5" aria-hidden="true" />
                  2 sessions × 2h
                </span>
              </div>

              <h2
                id={`${week.id}-title`}
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                <span className={cn("bg-gradient-to-r bg-clip-text text-transparent", st.gradientText)}>
                  {week.title}
                </span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-[15px]">{week.subtitle}</p>
              <p className="mt-3 flex gap-2 rounded-xl border border-stone-800 bg-stone-950/50 px-4 py-3 text-[13px] leading-relaxed text-stone-300">
                <Flag className={cn("mt-0.5 size-4 shrink-0", st.text)} aria-hidden="true" />
                <span>
                  <span className="font-semibold text-stone-100">Outcome:</span> {week.outcome}
                </span>
              </p>
            </div>

            {/* week progress */}
            <div className="shrink-0 lg:w-64">
              <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                    Week progress
                  </span>
                  <span className={cn("font-mono text-sm font-bold tabular-nums", complete ? "text-amber-200" : st.text)}>
                    {stats.percent}%
                  </span>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-stone-800">
                  <div
                    className={cn("h-full rounded-full transition-all duration-500", complete ? "bg-amber-400" : st.bar)}
                    style={{ width: `${stats.percent}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[11px] tabular-nums text-stone-500">
                  {stats.done} / {stats.total} checkpoints
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* sessions */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500"
        >
          <Layers className={cn("size-3.5", st.text)} aria-hidden="true" />
          Sessions this week
        </motion.h3>
        <div className="mt-4 grid gap-5">
          {week.sessions.map((s) => (
            <SessionCard key={s.id} session={s} accent={week.accent} />
          ))}
        </div>

        {/* project */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500"
        >
          <Flag className={cn("size-3.5", st.text)} aria-hidden="true" />
          This week&apos;s deliverable
        </motion.h3>
        <div className="mt-4">
          <ProjectCard project={week.project} accent={week.accent} final={week.number === 3} />
        </div>

        {/* quiz — now on its own page */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500"
        >
          <Brain className={cn("size-3.5", st.text)} aria-hidden="true" />
          Before moving on
        </motion.h3>
        <motion.a
          href="#quizzes"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="group mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-800 bg-stone-900/40 p-5 transition-colors hover:border-amber-300/40 hover:bg-stone-900/70"
          aria-label={`Take the Week ${week.number} quiz on the Quizzes page`}
        >
          <span className="flex items-center gap-4">
            <span
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-xl border transition-colors",
                quizDone
                  ? "border-amber-300/40 bg-amber-300/15 text-amber-200"
                  : cn(st.border, "bg-stone-950/40 group-hover:border-amber-300/40")
              )}
            >
              {quizDone ? (
                <Check className="size-5 text-amber-200" aria-hidden="true" />
              ) : (
                <Brain className={cn("size-5", st.text)} aria-hidden="true" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-stone-100">
                {week.quiz.title}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-stone-500">
                {week.quiz.questions.length} questions · instant grading — now on its own page
              </span>
            </span>
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold",
              quizDone
                ? "border-amber-300/40 bg-amber-300/10 text-amber-200"
                : "border-stone-700 bg-stone-900 text-stone-300 transition-colors group-hover:border-amber-300/50 group-hover:text-amber-200"
            )}
          >
            {quizDone ? "Completed" : "Take the quiz"}
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
