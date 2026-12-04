import type { Week } from "@/lib/curriculum";

export type WeekAccent = Week["accent"];

// ------------------------------------------------------------------
// Phantoms identity — the red family is the ONLY accent allowed.
// Week 1 — crimson #e63946 · Week 2 — bright #ff4757 · Week 3 — deep #b8242c
// (Accent keys keep their legacy names so the curriculum data is untouched.)
// ------------------------------------------------------------------
export const WEEK_STYLES: Record<
  WeekAccent,
  {
    text: string;
    border: string;
    softBg: string;
    chip: string;
    bar: string;
    ring: string;
    glow: string;
    gradientText: string;
    bigNumber: string;
  }
> = {
  gold: {
    text: "text-crimson",
    border: "border-crimson/30",
    softBg: "bg-crimson/10",
    chip: "bg-crimson/10 text-crimson-bright border border-crimson/25",
    bar: "bg-crimson",
    ring: "ring-crimson/30",
    glow: "bg-crimson/15",
    gradientText: "from-snow via-crimson-bright to-crimson",
    bigNumber: "text-crimson/25",
  },
  champagne: {
    text: "text-crimson-bright",
    border: "border-crimson-bright/25",
    softBg: "bg-crimson-bright/10",
    chip: "bg-crimson-bright/10 text-crimson-bright border border-crimson-bright/25",
    bar: "bg-crimson-bright",
    ring: "ring-crimson-bright/25",
    glow: "bg-crimson-bright/10",
    gradientText: "from-snow via-crimson to-crimson-dark",
    bigNumber: "text-crimson-bright/25",
  },
  bronze: {
    text: "text-crimson-dark",
    border: "border-crimson-dark/40",
    softBg: "bg-crimson-dark/10",
    chip: "bg-crimson-dark/15 text-[#d97076] border border-crimson-dark/35",
    bar: "bg-crimson-dark",
    ring: "ring-crimson-dark/30",
    glow: "bg-crimson-dark/20",
    gradientText: "from-snow via-[#d97076] to-crimson-dark",
    bigNumber: "text-crimson-dark/30",
  },
};

// Shared "completed / passed" treatment — crimson, never green.
export const CRIMSON_DONE = {
  border: "border-crimson/40",
  softBg: "bg-crimson/10",
  text: "text-crimson-bright",
  icon: "text-crimson",
  bar: "bg-crimson",
  chip: "border-crimson/40 bg-crimson/10 text-crimson-bright",
};

// ------------------------------------------------------------------
// Japanese / Arabic chrome for each week (Phantoms bilingual pattern)
// ------------------------------------------------------------------
export const WEEK_JP: Record<
  number,
  { kanji: string; numeral: string; arabic: string }
> = {
  1: { kanji: "基", numeral: "一", arabic: "تعلّم اللغة" },
  2: { kanji: "画", numeral: "二", arabic: "أحيِ صفحاتك" },
  3: { kanji: "流", numeral: "三", arabic: "البيانات الحقيقية" },
};
