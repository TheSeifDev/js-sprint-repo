"use client";

import { Check, Flag, Hammer, Lightbulb, Rocket, Sparkles } from "lucide-react";
import type { Project } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import type { WeekAccent } from "./week-styles";

const CHECKBOX_CLS: Record<WeekAccent, string> = {
  gold:
    "size-5 cursor-pointer rounded-md border-stone-600 bg-stone-900 data-[state=checked]:border-amber-400 data-[state=checked]:bg-amber-400 data-[state=checked]:text-stone-950",
  champagne:
    "size-5 cursor-pointer rounded-md border-stone-600 bg-stone-900 data-[state=checked]:border-amber-200 data-[state=checked]:bg-amber-200 data-[state=checked]:text-stone-950",
  bronze:
    "size-5 cursor-pointer rounded-md border-stone-600 bg-stone-900 data-[state=checked]:border-orange-400 data-[state=checked]:bg-orange-400 data-[state=checked]:text-stone-950",
};

export function ProjectCard({
  project,
  accent,
  final = false,
}: {
  project: Project;
  accent: WeekAccent;
  final?: boolean;
}) {
  const { isDone, toggle } = useProgress();
  const shipped = isDone(project.id);

  return (
    <article
      className={cn(
        "overflow-hidden rounded-2xl border bg-stone-900/40",
        final ? "border-orange-300/30" : "border-stone-800",
        shipped && "border-amber-300/40"
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-start justify-between gap-4 border-b border-stone-800 p-5 sm:p-6",
          final ? "bg-orange-300/5" : "bg-stone-900/60"
        )}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider",
                final
                  ? "border-orange-300/30 bg-orange-300/10 text-orange-200"
                  : "border-stone-700 bg-stone-900 text-stone-300"
              )}
            >
              {final ? <Rocket className="size-3" aria-hidden="true" /> : <Hammer className="size-3" aria-hidden="true" />}
              {final ? "Final project" : "Weekly project"}
            </span>
            {shipped && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                <Check className="size-3" aria-hidden="true" />
                Shipped
              </span>
            )}
          </div>
          <h4 className="mt-2.5 text-lg font-semibold text-stone-100">{project.title}</h4>
          <p className="mt-0.5 text-[13px] text-stone-500">{project.tagline}</p>
        </div>

        <label
          htmlFor={project.id}
          className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-stone-700 bg-stone-900 px-4 py-2.5 text-[12.5px] font-semibold text-stone-200 transition-colors hover:border-stone-500"
        >
          <Checkbox
            id={project.id}
            checked={shipped}
            onCheckedChange={() => toggle(project.id)}
            aria-label={`Mark ${project.title} as shipped`}
            className={CHECKBOX_CLS[accent]}
          />
          {shipped ? "Project shipped" : "Mark as shipped"}
        </label>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        <p className="text-[13.5px] leading-relaxed text-stone-400">{project.description}</p>

        {/* milestones (final project only) */}
        {project.milestones && (
          <section aria-label="Build milestones">
            <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
              <Flag className="size-3.5 text-orange-300" aria-hidden="true" />
              Build milestones
            </h6>
            <ol className="mt-3 space-y-2">
              {project.milestones.map((m, i) => {
                const mid = `${project.id}-m${i + 1}`;
                const mdone = isDone(mid);
                return (
                  <li
                    key={mid}
                    className={cn(
                      "flex gap-3 rounded-xl border border-stone-800/80 bg-stone-950/50 p-3.5",
                      mdone && "opacity-70"
                    )}
                  >
                    <Checkbox
                      id={mid}
                      checked={mdone}
                      onCheckedChange={() => toggle(mid)}
                      aria-label={`Milestone complete: ${m.title}`}
                      className={CHECKBOX_CLS[accent]}
                    />
                    <div className="min-w-0">
                      <label htmlFor={mid} className={cn("cursor-pointer text-sm font-medium", mdone ? "text-stone-500 line-through" : "text-stone-200")}>
                        <span className="mr-2 font-mono text-[11px] font-bold text-orange-300">M{i + 1}</span>
                        {m.title}
                      </label>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-stone-400">{m.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        <div className="grid gap-4 lg:grid-cols-2">
          {/* requirements */}
          <section aria-label="Project requirements">
            <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Requirements
            </h6>
            <ul className="mt-3 space-y-2">
              {project.requirements.map((r, i) => (
                <li key={i} className="flex gap-2.5 rounded-lg border border-stone-800/80 bg-stone-950/50 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-stone-300">
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-stone-700 font-mono text-[9px] font-bold text-stone-400">
                    {i + 1}
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* hints + stretch */}
          <div className="space-y-4">
            <section aria-label="Hints if you get stuck">
              <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
                <Lightbulb className="size-3.5 text-amber-400" aria-hidden="true" />
                Stuck? read this
              </h6>
              <ul className="mt-3 space-y-2">
                {project.hints.map((h, i) => (
                  <li key={i} className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-amber-200/90">
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Stretch goals">
              <h6 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500">
                <Rocket className="size-3.5" aria-hidden="true" />
                Stretch goals
              </h6>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stretch.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-stone-800 bg-stone-900/60 px-3 py-1.5 text-[12px] font-medium text-stone-400"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
