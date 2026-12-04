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
import { WEEK_STYLES, WEEK_JP } from "./week-styles";
import { RedDivider } from "./phantoms";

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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-crimson">
            The method
          </p>
          <h2
            id="how-it-works-title"
            className="mt-2 text-3xl font-semibold tracking-tight text-snow sm:text-4xl"
          >
            How the sprint works
            <span dir="rtl" className="mt-1 block font-arabic text-xl font-bold text-snow-dim/80 sm:text-2xl">
              طريقة عمل السبرنت
            </span>
          </h2>
          <div className="mt-4 flex justify-start">
            <RedDivider />
          </div>
          <p className="mt-4 text-base leading-relaxed text-snow-mute">
            Six rules keep three weeks honest. Follow them and the daily plan
            carries you; skip them and week three quietly disappears — the fate of 90%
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
            const jp = WEEK_JP[w.number];
            return (
              <div
                key={w.id}
                className={`relative overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/40 p-6 ${st.ring}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -top-3 select-none font-mincho text-5xl font-bold opacity-[0.08] ${st.text}`}
                >
                  {jp.kanji}
                </span>
                <div
                  aria-hidden="true"
                  className={`absolute -right-6 -top-6 size-24 rounded-full blur-2xl ${st.glow}`}
                />
                <div className="flex items-center justify-between">
                  <span
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${st.chip}`}
                  >
                    <span className="font-mincho text-[12px] font-bold" aria-hidden="true">{jp.numeral}</span>
                    Week {w.number}
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-snow-mute">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    W{i + 1}D1–W{i + 1}D7
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-snow">
                  <span dir="rtl" className="block font-arabic text-[15px] font-bold text-snow-mute">{jp.arabic}</span>
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-snow-mute">{w.subtitle}</p>
                <p className="mt-4 flex items-start gap-2 text-[13px] font-medium text-snow-dim">
                  <CheckCircle2 className={`mt-0.5 size-4 shrink-0 ${st.text}`} aria-hidden="true" />
                  <span>
                    <span className="text-snow-mute">Ship:</span> {w.project.title}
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
                className="rounded-2xl border border-ink-line bg-ink-soft/40 p-5 transition-colors hover:border-crimson/30"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg border border-crimson/30 bg-crimson/5">
                    <Icon className="size-4 text-crimson" aria-hidden="true" />
                  </span>
                  <h4 className="text-sm font-semibold text-snow">{r.title}</h4>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-snow-mute">{r.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
