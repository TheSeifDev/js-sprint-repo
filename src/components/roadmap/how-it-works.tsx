"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Keyboard,
  Lightbulb,
  Rocket,
  Target,
} from "lucide-react";
import { RULES, WEEKS } from "@/lib/curriculum";
import { WEEK_STYLES } from "./week-styles";

const ICONS: Record<string, typeof Keyboard> = {
  keyboard: Keyboard,
  clock: Clock,
  lightbulb: Lightbulb,
  rocket: Rocket,
  target: Target,
  check: CheckCircle2,
};

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
            The method
          </p>
          <h2
            id="how-it-works-title"
            className="mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl"
          >
            How the sprint works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-400">
            Six rules keep three weeks honest. Follow them and the plan carries
            you; skip them and week three quietly disappears — the fate of 90%
            of abandoned courses.
          </p>
        </motion.div>

        {/* weekly rhythm strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-10 grid gap-4 md:grid-cols-3"
        >
          {WEEKS.map((w, i) => {
            const st = WEEK_STYLES[w.accent];
            return (
              <div
                key={w.id}
                className={`relative overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/40 p-6 ${st.ring}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute -right-6 -top-6 size-24 rounded-full blur-2xl ${st.glow}`}
                />
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${st.chip}`}
                  >
                    Week {w.number}
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    Sessions {i * 2 + 1}–{(i + 1) * 2}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-stone-100">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{w.subtitle}</p>
                <p className="mt-4 flex items-start gap-2 text-[13px] font-medium text-stone-300">
                  <CheckCircle2 className={`mt-0.5 size-4 shrink-0 ${st.text}`} aria-hidden="true" />
                  <span>
                    <span className="text-stone-500">Ship:</span> {w.project.title}
                  </span>
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* rules grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RULES.map((r, i) => {
            const Icon = ICONS[r.icon] ?? CheckCircle2;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: 0.05 * i }}
                className="rounded-2xl border border-stone-800 bg-stone-900/40 p-5 transition-colors hover:border-stone-700"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg border border-stone-700 bg-stone-900">
                    <Icon className="size-4 text-amber-300" aria-hidden="true" />
                  </span>
                  <h4 className="text-sm font-semibold text-stone-100">{r.title}</h4>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-stone-400">{r.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
