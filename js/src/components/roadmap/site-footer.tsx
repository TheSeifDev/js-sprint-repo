"use client";

import { ArrowUpRight, FileText, GraduationCap, Heart } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { GhostKanji, Sakura } from "./phantoms";

export function SiteFooter() {
  const { overall } = useProgress();

  return (
    <footer className="relative overflow-hidden border-t border-ink-line/80 bg-ink/60">
      <GhostKanji char="感謝" className="-left-8 bottom-0 text-[8rem]" />
      <Sakura className="right-[8%] top-10 rotate-[18deg]" crimson />
      <Sakura className="right-[16%] bottom-12 -rotate-12 hidden sm:block" />

      <div className="relative mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <img
            src="/logo.png"
            alt="Phantoms logo"
            width={110}
            height={102}
            className="h-auto w-[110px] drop-shadow-[0_0_20px_rgba(230,57,70,0.4)]"
          />

          <p className="mt-6 font-mincho text-sm font-medium tracking-[0.4em] text-crimson" dir="ltr">
            あ り が と う
          </p>
          <p dir="rtl" className="mt-2 font-arabic text-2xl font-bold text-snow">
            شكرًا لكم
          </p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-snow-mute">
            Thank You
          </p>

          <span aria-hidden="true" className="mt-5 block h-0.5 w-[70px] bg-crimson" />

          <p className="mt-5 max-w-xl text-[13px] leading-[1.9] text-snow-dim">
            Phantoms JavaScript Sprint — from your first
            <span className="font-mono text-snow"> console.log </span>
            to a live weather app, in 21 daily missions. Built on{" "}
            <a
              href="https://roadmap.sh/javascript"
              target="_blank"
              rel="noreferrer"
              className="text-snow-dim underline decoration-crimson/40 underline-offset-4 transition-colors hover:text-crimson-bright"
            >
              roadmap.sh
            </a>
            ,{" "}
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
              target="_blank"
              rel="noreferrer"
              className="text-snow-dim underline decoration-crimson/40 underline-offset-4 transition-colors hover:text-crimson-bright"
            >
              MDN
            </a>{" "}
            and{" "}
            <a
              href="https://www.w3schools.com/js/"
              target="_blank"
              rel="noreferrer"
              className="text-snow-dim underline decoration-crimson/40 underline-offset-4 transition-colors hover:text-crimson-bright"
            >
              W3Schools
            </a>
            .
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-line bg-ink-soft/60 px-3 py-1.5 font-mono text-[11px] tabular-nums text-snow-dim">
              <GraduationCap className="size-3.5 text-crimson" aria-hidden="true" />
              {overall.done}/{overall.total} checkpoints · {overall.percent}%
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-snow-mute">
              <Heart className="size-3.5 text-crimson/70" aria-hidden="true" />
              Made for students, kept simple on purpose.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <a
                href="https://github.com/TheSeifDev/js"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-snow-dim underline decoration-crimson/40 underline-offset-4 transition-colors hover:text-crimson-bright"
              >
                github.com/TheSeifDev
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-snow-mute">
            <FileText className="size-3.5 text-crimson/80" aria-hidden="true" />
            Printable booklets:
            <a
              href="/downloads/JavaScript-Sprint-Plan.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-snow-dim underline decoration-crimson/40 underline-offset-4 transition-colors hover:text-crimson-bright"
            >
              Vol I — The Plan
            </a>
            <span className="text-snow-mute/50">·</span>
            <a
              href="/downloads/JavaScript-Sprint-Quizzes.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-snow-dim underline decoration-crimson/40 underline-offset-4 transition-colors hover:text-crimson-bright"
            >
              Vol II — The Quizzes
            </a>
          </div>

          <a
            href="#top"
            className="mt-7 inline-flex items-center gap-1 font-semibold text-snow-dim transition-colors hover:text-crimson-bright"
          >
            Back to the top
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
