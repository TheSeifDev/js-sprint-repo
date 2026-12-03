import type { Week } from "@/lib/curriculum";

export type WeekAccent = Week["accent"];

// Gold family accents for the black & gold design:
// Week 1 — bright gold · Week 2 — champagne (pale gold) · Week 3 — copper/bronze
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
    text: "text-amber-300",
    border: "border-amber-300/30",
    softBg: "bg-amber-300/10",
    chip: "bg-amber-300/10 text-amber-200 border border-amber-300/25",
    bar: "bg-amber-400",
    ring: "ring-amber-300/30",
    glow: "bg-amber-300/15",
    gradientText: "from-yellow-100 via-amber-200 to-amber-400",
    bigNumber: "text-amber-300/25",
  },
  champagne: {
    text: "text-amber-100",
    border: "border-amber-100/25",
    softBg: "bg-amber-100/10",
    chip: "bg-amber-100/10 text-amber-100/90 border border-amber-100/25",
    bar: "bg-amber-200",
    ring: "ring-amber-100/20",
    glow: "bg-amber-100/10",
    gradientText: "from-amber-50 via-amber-100 to-amber-200",
    bigNumber: "text-amber-100/20",
  },
  bronze: {
    text: "text-orange-300",
    border: "border-orange-300/30",
    softBg: "bg-orange-300/10",
    chip: "bg-orange-300/10 text-orange-200 border border-orange-300/25",
    bar: "bg-orange-400",
    ring: "ring-orange-300/30",
    glow: "bg-orange-300/15",
    gradientText: "from-amber-200 via-orange-300 to-orange-400",
    bigNumber: "text-orange-300/25",
  },
};

// Shared "completed / passed" treatment — gold instead of green.
export const GOLD_DONE = {
  border: "border-amber-300/40",
  softBg: "bg-amber-300/10",
  text: "text-amber-200",
  icon: "text-amber-300",
  bar: "bg-amber-400",
  chip: "border-amber-300/40 bg-amber-300/10 text-amber-200",
};
