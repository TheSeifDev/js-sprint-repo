"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain, GraduationCap, Map, Timer, Trophy } from "lucide-react";
import { WEEKS } from "@/lib/curriculum";
import { CodeBlock } from "./code-block";
import { WEEK_STYLES } from "./week-styles";

const STATS = [
  { icon: Map, value: "3", label: "weeks" },
  { icon: Timer, value: "6 × 2h", label: "sessions" },
  { icon: Trophy, value: "3", label: "projects" },
  { icon: Brain, value: "3", label: "quizzes" },
];

const HERO_CODE = `const student = {
  knows: ["HTML", "CSS"],
  goal: "React & modern apps",
  weeks: 3,
  sessionsPerWeek: 2,
};

student.learn("JavaScript");
// → React-ready in 6 sessions`;

export function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="absolute top-24 right-[-10rem] h-72 w-72 rounded-full bg-amber-100/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(168 162 158 / 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgb(168 162 158 / 0.25) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-stone-700/80 bg-stone-900/60 px-3.5 py-1.5 text-xs font-medium text-stone-300"
            >
              <GraduationCap className="size-3.5 text-amber-300" aria-hidden="true" />
              For developers who already know HTML &amp; CSS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 text-4xl font-semibold tracking-tight text-stone-50 sm:text-5xl lg:text-6xl"
            >
              Learn JavaScript
              <br />
              <span className="bg-gradient-to-r from-yellow-100 via-amber-200 to-amber-500 bg-clip-text text-transparent">
                in 3 weeks.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-stone-400 sm:text-lg"
            >
              A structured sprint for complete JavaScript beginners who
              already know HTML &amp; CSS: six 2-hour sessions,
              weekly quizzes, guided exercises with solutions, and three real
              projects — ending with a live weather app. Curated from{" "}
              <a
                href="https://roadmap.sh/javascript"
                target="_blank"
                rel="noreferrer"
                className="text-stone-200 underline decoration-stone-600 underline-offset-4 hover:text-amber-300 hover:decoration-amber-400"
              >
                roadmap.sh
              </a>
              ,{" "}
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
                target="_blank"
                rel="noreferrer"
                className="text-stone-200 underline decoration-stone-600 underline-offset-4 hover:text-amber-300 hover:decoration-amber-400"
              >
                MDN
              </a>{" "}
              and{" "}
              <a
                href="https://www.w3schools.com/js/"
                target="_blank"
                rel="noreferrer"
                className="text-stone-200 underline decoration-stone-600 underline-offset-4 hover:text-amber-300 hover:decoration-amber-400"
              >
                W3Schools
              </a>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#w1"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-yellow-300 to-amber-400 px-5 text-sm font-semibold text-stone-950 shadow-[0_0_24px_rgba(251,191,36,0.25)] transition hover:from-yellow-200 hover:to-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                Start Session 1
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-stone-700 bg-stone-900/40 px-5 text-sm font-medium text-stone-200 transition hover:border-amber-300/50 hover:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
              >
                How the sprint works
              </a>
              <a
                href="#quizzes"
                className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-semibold text-amber-300/90 transition-colors hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                The quizzes
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-stone-800 bg-stone-900/40 px-4 py-3.5"
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-2 text-lg font-semibold text-stone-100">
                      <s.icon className="size-4 text-amber-300" aria-hidden="true" />
                      {s.value}
                    </span>
                    <span className="text-xs text-stone-500">{s.label}</span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* code window */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="rounded-2xl border border-stone-800 bg-stone-900/40 p-2 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="size-2.5 rounded-full bg-stone-700" />
                <span className="size-2.5 rounded-full bg-stone-700" />
                <span className="size-2.5 rounded-full bg-stone-700" />
                <span className="ml-3 text-[11px] font-medium tracking-wide text-stone-400">
                  your-first-script.js
                </span>
              </div>
              <CodeBlock code={HERO_CODE} label="plan.js" className="border-stone-800/60" />
            </div>

            {/* journey chips under the code window */}
            <div className="mt-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                The sprint map
              </p>
              <div className="grid grid-cols-3 gap-3">
              {WEEKS.map((w) => {
                const st = WEEK_STYLES[w.accent];
                return (
                  <a
                    key={w.id}
                    href={`#${w.id}`}
                    className="group rounded-xl border border-stone-800 bg-stone-900/40 px-3 py-3 transition hover:border-stone-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
                  >
                    <span className={`text-[10px] font-semibold uppercase tracking-widest ${st.text}`}>
                      Week {w.number}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-stone-300 group-hover:text-stone-100">
                      {w.theme}
                    </span>
                  </a>
                );
              })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
