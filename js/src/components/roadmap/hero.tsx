"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain, CalendarDays, Map, Trophy } from "lucide-react";
import { PLAN_CHECKPOINTS, WEEKS } from "@/lib/curriculum";
import { CodeBlock } from "./code-block";
import { WEEK_STYLES, WEEK_JP } from "./week-styles";
import { GhostKanji, Hanko, Sakura, Waves, RedDivider } from "./phantoms";

const STATS = [
  { icon: CalendarDays, value: "21", label: "daily missions" },
  { icon: Map, value: String(PLAN_CHECKPOINTS), label: "checkpoints" },
  { icon: Trophy, value: "3", label: "projects" },
  { icon: Brain, value: "3", label: "quizzes" },
];

const TAGS = ["Engineering", "Innovation", "Technology"];

const HERO_CODE = `const student = {
  knows: ["HTML", "CSS"],
  goal: "React & modern apps",
  weeks: 3,
  dailyPlan: "W1D1 → W3D7",
};

student.learn("JavaScript");
// → React-ready in 21 daily missions`;

export function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* ambient crimson glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-crimson/10 blur-3xl" />
        <div className="absolute top-24 right-[-10rem] h-72 w-72 rounded-full bg-crimson-bright/5 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(138 138 146 / 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgb(138 138 146 / 0.25) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
          }}
        />
      </div>

      {/* phantom decorations */}
      <GhostKanji char="幻影" className="-right-6 top-10 hidden text-[11rem] lg:block" />
      <Sakura className="left-[6%] top-24 rotate-[15deg]" />
      <Sakura className="right-[10%] top-52 -rotate-12" crimson />
      <Sakura className="left-[14%] bottom-64 rotate-6 hidden xl:block" />
      <Hanko text="幻影" className="right-6 top-6 hidden md:grid" />
      <Waves />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 sm:pt-14 lg:px-8">
        {/* issue line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-4 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-snow-mute"
        >
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
            Vol. 01 — Daily Missions Edition
          </span>
          <span dir="rtl" className="font-arabic text-[11px] tracking-normal">
            فريق Phantoms · Phantom Solutions
          </span>
        </motion.div>

        {/* the cover centerpiece */}
        <div className="mt-12 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            >
            <img
              src="/logo.png"
              alt="Phantoms logo"
              width={170}
              height={158}
              className="h-auto w-[130px] drop-shadow-[0_0_28px_rgba(230,57,70,0.45)] sm:w-[170px]"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-mincho text-sm font-medium tracking-[0.45em] text-crimson"
            dir="ltr"
          >
            幻影 チーム
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 font-arabic text-4xl font-bold leading-[1.15] text-snow sm:text-5xl lg:text-6xl"
            dir="rtl"
          >
            خطة جافاسكربت اليومية
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-3 text-lg font-semibold uppercase tracking-[0.18em] text-crimson sm:text-xl"
          >
            The JavaScript Sprint
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-5 flex justify-center"
          >
            <RedDivider />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-snow-dim"
          >
            A structured sprint for complete JavaScript beginners who already
            know HTML &amp; CSS: 21 daily missions (W1D1 to W3D7) of 45–90
            minutes, weekly quizzes, guided exercises with solutions, and three
            real projects — ending with a live weather app.
          </motion.p>

          {/* tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-6 flex flex-wrap justify-center gap-2.5"
          >
            {TAGS.map((t) => (
              <span
                key={t}
                className="rounded-full border border-crimson/30 bg-crimson/15 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-snow-dim"
              >
                {t}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#w1d1"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-crimson px-5 text-sm font-semibold text-snow shadow-[0_0_24px_rgba(230,57,70,0.3)] transition hover:bg-crimson-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              Start W1D1
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-line bg-ink-soft/60 px-5 text-sm font-medium text-snow-dim transition hover:border-crimson/50 hover:text-snow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              How the sprint works
            </a>
            <a
              href="#quizzes"
              className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-semibold text-crimson transition-colors hover:text-crimson-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              The quizzes
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* stat row — Phantoms ledger */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="mt-14 grid grid-cols-2 gap-4 border-y border-ink-line py-6 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="flex flex-col items-center gap-1">
                <span className="flex items-center gap-2 text-2xl font-black tracking-tight text-crimson sm:text-3xl">
                  <s.icon className="size-4 text-snow-mute" aria-hidden="true" />
                  {s.value}
                </span>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-snow-mute">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* code window + sprint map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="hidden lg:block">
            <div className="rounded-2xl border border-ink-line bg-ink-soft/60 p-2 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="size-2.5 rounded-full bg-ink-mid" />
                <span className="size-2.5 rounded-full bg-ink-mid" />
                <span className="size-2.5 rounded-full bg-crimson/70" />
                <span className="ml-3 text-[11px] font-medium tracking-wide text-snow-mute">
                  your-first-script.js
                </span>
              </div>
              <CodeBlock code={HERO_CODE} label="plan.js" className="border-ink-line/60" />
            </div>
          </div>

          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-snow-mute">
              <span className="h-0.5 w-6 bg-crimson" aria-hidden="true" />
              The sprint map · خريطة السبرنت
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {WEEKS.map((w) => {
                const st = WEEK_STYLES[w.accent];
                const jp = WEEK_JP[w.number];
                return (
                  <a
                    key={w.id}
                    href={`#${w.id}`}
                    className="group relative overflow-hidden rounded-xl border border-ink-line bg-ink-soft/60 px-3.5 py-3.5 transition hover:border-crimson/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  >
                    <span className="pointer-events-none absolute -right-1 -top-2 select-none font-mincho text-3xl font-bold opacity-[0.08]" aria-hidden="true">
                      {jp.kanji}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className={`font-mincho text-sm font-bold ${st.text}`}>{jp.numeral}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-[0.15em] ${st.text}`}>
                        Week {w.number}
                      </span>
                    </span>
                    <span dir="rtl" className="mt-1 block font-arabic text-[13px] font-bold text-snow-dim group-hover:text-snow">
                      {jp.arabic}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] font-medium text-snow-mute group-hover:text-snow-dim">
                      {w.theme}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
