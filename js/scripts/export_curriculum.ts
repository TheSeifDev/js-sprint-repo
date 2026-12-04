// Dump the day-based curriculum to JSON for the PDF builder.
import { WEEKS, RESOURCES, RULES, PLAN_CHECKPOINTS } from "../src/lib/curriculum";

const data = {
  weeks: WEEKS.map((w) => ({
    id: w.id,
    number: w.number,
    theme: w.theme,
    title: w.title,
    subtitle: w.subtitle,
    outcome: w.outcome,
    days: w.days.map((d) => ({
      id: d.id,
      code: d.code,
      day: d.day,
      title: d.title,
      subtitle: d.subtitle,
      minutes: d.minutes,
      kind: d.kind,
      tasks: d.tasks.map((t) => t.text),
      topics: d.topics.map((t) => ({ title: t.title, minutes: t.minutes, detail: t.detail })),
      exercises: d.exercises.map((e) => ({
        title: e.title,
        difficulty: e.difficulty,
        prompt: e.prompt,
        hint: e.hint,
        solution: e.solution,
        solutionNote: e.solutionNote ?? null,
      })),
      docs: d.docs,
    })),
    project: w.project,
    quiz: w.quiz,
  })),
  resources: RESOURCES,
  rules: RULES,
};

await Bun.write("/tmp/cur/curriculum.json", JSON.stringify(data));
console.log("weeks:", data.weeks.length, "· days:", data.weeks.reduce((n, w) => n + w.days.length, 0), "· plan checkpoints:", PLAN_CHECKPOINTS);
