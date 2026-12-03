"use client";

import { ArrowUpRight, FileText, GraduationCap, Heart } from "lucide-react";
import { useProgress } from "@/lib/progress";

export function SiteFooter() {
  const { overall } = useProgress();

  return (
    <footer className="border-t border-stone-800/80 bg-stone-950/60">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-yellow-200 to-amber-400 font-mono text-[13px] font-bold text-stone-950">
                JS
              </span>
              <span className="font-semibold tracking-tight text-stone-100">3-Week JavaScript Sprint</span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-stone-500">
              Crafted as a gift for students of the web — from your first
              <span className="font-mono text-stone-400"> console.log </span>
              to a live weather app. Built on{" "}
              <a
                href="https://roadmap.sh/javascript"
                target="_blank"
                rel="noreferrer"
                className="text-stone-300 underline decoration-stone-700 underline-offset-4 hover:text-amber-300"
              >
                roadmap.sh
              </a>
              ,{" "}
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
                target="_blank"
                rel="noreferrer"
                className="text-stone-300 underline decoration-stone-700 underline-offset-4 hover:text-amber-300"
              >
                MDN
              </a>{" "}
              and{" "}
              <a
                href="https://www.w3schools.com/js/"
                target="_blank"
                rel="noreferrer"
                className="text-stone-300 underline decoration-stone-700 underline-offset-4 hover:text-amber-300"
              >
                W3Schools
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col gap-3 text-[12.5px] text-stone-500 md:items-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-800 bg-stone-900/60 px-3 py-1.5 font-mono text-[11px] tabular-nums text-stone-400">
              <GraduationCap className="size-3.5 text-amber-300" aria-hidden="true" />
              {overall.done}/{overall.total} checkpoints · {overall.percent}%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="size-3.5 text-amber-300/70" aria-hidden="true" />
              Made for students, kept simple on purpose.
            </span>
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <FileText className="size-3.5 text-amber-300/80" aria-hidden="true" />
              Printable booklets:
              <a
                href="/downloads/JavaScript-Sprint-Plan.pdf"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-stone-300 underline decoration-stone-700 underline-offset-4 transition-colors hover:text-amber-300"
              >
                Vol I — The Plan
              </a>
              <span className="text-stone-700">·</span>
              <a
                href="/downloads/JavaScript-Sprint-Quizzes.pdf"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-stone-300 underline decoration-stone-700 underline-offset-4 transition-colors hover:text-amber-300"
              >
                Vol II — The Quizzes
              </a>
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-medium text-stone-400 transition-colors hover:text-amber-300"
            >
              Back to the top
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
