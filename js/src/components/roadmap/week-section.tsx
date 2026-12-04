"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain, CalendarDays, Check, Flag, Layers, Timer } from "lucide-react";
import type { Week } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { WEEK_STYLES, WEEK_JP } from "./week-styles";
import { DayCard } from "./day-card";
import { ProjectCard } from "./project-card";
import { GhostKanji, Sakura } from "./phantoms";

export function WeekSection({ week }: { week: Week }) {
  const st = WEEK_STYLES[week.accent];
  const jp = WEEK_JP[week.number];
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
            "relative overflow-hidden rounded-2xl border bg-ink-soft/40 p-6 sm:p-8",
            complete ? "border-crimson/40" : "border-ink-line"
          )}
        >
          <GhostKanji char={jp.kanji} className="-right-4 -top-6 text-[9rem] opacity-[0.05]" />
          <Sakura className="right-10 bottom-6 -rotate-12 hidden sm:block" />
          <div aria-hidden="true" className={cn("absolute -left-16 -top-16 size-48 rounded-full blur-3xl", st.glow)} />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest", st.chip)}>
                  <span className="font-mincho text-[12px] font-bold" aria-hidden="true">{jp.numeral}</span>
                  Week {week.number}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-snow-mute">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  Days {(week.number - 1) * 7 + 1}–{week.number * 7}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-snow-mute">
                  <Timer className="size-3.5" aria-hidden="true" />
                  7 daily missions
                </span>
              </div>

              <h2
                id={`${week.id}-title`}
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                <span dir="rtl" className="block font-arabic text-2xl font-bold text-snow-dim sm:text-3xl">
                  {jp.arabic}
                </span>
                <span className={cn("mt-1 block bg-gradient-to-r bg-clip-text text-transparent", st.gradientText)}>
                  {week.title}
                </span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-snow-mute sm:text-[15px]">{week.subtitle}</p>
              <p className="mt-3 flex gap-2 rounded-xl border-l-2 border-crimson bg-ink/50 px-4 py-3 text-[13px] leading-relaxed text-snow-dim">
                <Flag className={cn("mt-0.5 size-4 shrink-0", st.text)} aria-hidden="true" />
                <span>
                  <span className="font-semibold text-snow">Outcome:</span> {week.outcome}
                </span>
              </p>
            </div>

            {/* week progress */}
            <div className="shrink-0 lg:w-64">
              <div className="rounded-xl border border-ink-line bg-ink/60 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-snow-mute">
                    Week progress
                  </span>
                  <span className={cn("font-mono text-sm font-bold tabular-nums", complete ? "text-crimson-bright" : st.text)}>
                    {stats.percent}%
                  </span>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-ink-mid">
                  <div
                    className={cn("h-full rounded-full transition-all duration-500", complete ? "bg-crimson" : st.bar)}
                    style={{ width: `${stats.percent}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[11px] tabular-nums text-snow-mute">
                  {stats.done} / {stats.total} checkpoints
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* daily plan */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute"
        >
          <Layers className={cn("size-3.5", st.text)} aria-hidden="true" />
          Daily plan — {week.days[0].code} → {week.days[week.days.length - 1].code}
          <span dir="rtl" className="font-arabic text-[11px] tracking-normal text-snow-mute/70">· الخطة اليومية</span>
        </motion.h3>
        <div className="mt-4 grid gap-5">
          {week.days.map((d) => (
            <DayCard key={d.id} day={d} accent={week.accent} />
          ))}
        </div>

        {/* project */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute"
        >
          <Flag className={cn("size-3.5", st.text)} aria-hidden="true" />
          This week&apos;s deliverable
          <span dir="rtl" className="font-arabic text-[11px] tracking-normal text-snow-mute/70">· مشروع الأسبوع</span>
        </motion.h3>
        <div className="mt-4">
          <ProjectCard project={week.project} accent={week.accent} final={week.number === 3} />
        </div>

        {/* quiz — now on its own page */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-snow-mute"
        >
          <Brain className={cn("size-3.5", st.text)} aria-hidden="true" />
          Before moving on
          <span dir="rtl" className="font-arabic text-[11px] tracking-normal text-snow-mute/70">· قبل الانتقال</span>
        </motion.h3>
        <motion.a
          href="#quizzes"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="group mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-line bg-ink-soft/40 p-5 transition-colors hover:border-crimson/40 hover:bg-ink-soft/70"
          aria-label={`Take the Week ${week.number} quiz on the Quizzes page`}
        >
          <span className="flex items-center gap-4">
            <span
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-lg border transition-colors",
                quizDone
                  ? "border-crimson/40 bg-crimson/15 text-crimson-bright"
                  : cn(st.border, "bg-ink/40 group-hover:border-crimson/40")
              )}
            >
              {quizDone ? (
                <Check className="size-5 text-crimson-bright" aria-hidden="true" />
              ) : (
                <Brain className={cn("size-5", st.text)} aria-hidden="true" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-snow">
                {week.quiz.title}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-snow-mute">
                {week.quiz.questions.length} questions · instant grading — now on its own page
              </span>
            </span>
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold",
              quizDone
                ? "border-crimson/40 bg-crimson/10 text-crimson-bright"
                : "border-ink-line bg-ink-mid text-snow-dim transition-colors group-hover:border-crimson/50 group-hover:text-crimson-bright"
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
