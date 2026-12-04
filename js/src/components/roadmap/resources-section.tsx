"use client";

import { ExternalLink, Library } from "lucide-react";
import { motion } from "framer-motion";
import { RESOURCES } from "@/lib/curriculum";
import { RedDivider } from "./phantoms";

export function ResourcesSection() {
  return (
    <section id="resources" aria-labelledby="resources-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-crimson">
            The library
          </p>
          <h2
            id="resources-title"
            className="mt-2 text-3xl font-semibold tracking-tight text-snow sm:text-4xl"
          >
            Keep these six tabs open
            <span dir="rtl" className="mt-1 block font-arabic text-xl font-bold text-snow-dim/80 sm:text-2xl">
              المكتبة — ستة مصادر أساسية
            </span>
          </h2>
          <div className="mt-4 flex justify-start">
            <RedDivider />
          </div>
          <p className="mt-4 text-base leading-relaxed text-snow-mute">
            Every day links the exact page you need — these are the six
            sources the whole sprint is curated from, ranked from &ldquo;quick
            check&rdquo; to &ldquo;deep dive&rdquo;.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, i) => (
            <motion.a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: 0.05 * i }}
              className="group flex flex-col rounded-2xl border border-ink-line bg-ink-soft/40 p-5 transition-colors hover:border-crimson/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-9 place-items-center rounded-lg border border-ink-line bg-ink-mid transition-colors group-hover:border-crimson/50">
                  <Library className="size-4 text-snow-mute transition-colors group-hover:text-crimson" aria-hidden="true" />
                </span>
                <ExternalLink
                  className="size-3.5 text-snow-mute/50 transition-colors group-hover:text-snow-dim"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-snow transition-colors group-hover:text-crimson-bright">
                {r.name}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-snow-mute">{r.description}</p>
              <span className="mt-auto pt-4 text-[10.5px] font-bold uppercase tracking-widest text-snow-mute/60">
                {r.tag}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
