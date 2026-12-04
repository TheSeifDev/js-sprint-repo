import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Phantoms decorative kit — ghost kanji, hanko seal, sakura, waves.
   Every piece is aria-hidden and pointer-events-none by design.
   ------------------------------------------------------------------ */

/** Huge translucent kanji sitting behind a section (opacity ~4%). */
export function GhostKanji({
  char,
  className,
}: {
  char: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute select-none whitespace-nowrap font-mincho font-extrabold leading-[0.85] text-snow opacity-[0.04]",
        className
      )}
    >
      {char}
    </span>
  );
}

/** Red hanko seal — rotated crimson stamp with an inner white frame. */
export function Hanko({
  text = "幻影",
  className,
  size = 78,
}: {
  text?: string;
  className?: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute grid place-items-center rounded-lg bg-crimson-dark font-mincho font-bold text-snow shadow-[0_0_0_2px_rgba(230,57,70,0.3)]",
        className
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.28,
        letterSpacing: "0.1em",
        transform: "rotate(-3deg)",
        boxShadow: "0 0 0 2px rgba(230, 57, 70, 0.3), inset 0 0 0 2px rgba(245, 243, 239, 0.15)",
      }}
    >
      <span
        style={{
          position: "absolute",
          inset: 4,
          border: "1.5px solid rgba(245, 243, 239, 0.4)",
          borderRadius: 4,
        }}
      />
      {text}
    </span>
  );
}

/** A single sakura blossom, drifted somewhere in the empty space. */
export function Sakura({
  className,
  crimson = false,
}: {
  className?: string;
  crimson?: boolean;
}) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={cn(
        "pointer-events-none absolute size-3.5 fill-snow opacity-[0.22]",
        crimson && "fill-crimson opacity-[0.35]",
        className
      )}
    >
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="20"
          cy="8.5"
          rx="4.6"
          ry="7"
          transform={`rotate(${deg} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="2.4" fill="#e63946" opacity="0.55" />
    </svg>
  );
}

/** Crimson wave strokes — bottom edge of cover-style sections. */
export function Waves({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 794 200"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full", className)}
    >
      <path
        d="M0,100 C100,60 200,140 300,100 C400,60 500,140 600,100 C700,60 794,140 794,100 L794,200 L0,200 Z"
        fill="none"
        stroke="#e63946"
        strokeWidth="1"
      />
      <path
        d="M0,120 C100,80 200,160 300,120 C400,80 500,160 600,120 C700,80 794,160 794,120 L794,200 L0,200 Z"
        fill="none"
        stroke="#e63946"
        strokeWidth="0.8"
        opacity="0.6"
      />
    </svg>
  );
}

/** Short crimson divider used under cover titles. */
export function RedDivider({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block h-0.5 w-[70px] bg-crimson", className)}
    />
  );
}
