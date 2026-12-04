"use client";

import { useCallback, useMemo, useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";

// --- tiny JS tokenizer (display-only, safe: React text nodes) ---
const TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:[^`\\]|\\.)*`|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][A-Za-z0-9_$]*)/g;

const KEYWORDS = new Set([
  "const", "let", "var", "function", "return", "if", "else", "for", "while", "do",
  "switch", "case", "default", "break", "continue", "new", "class", "extends",
  "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof",
  "of", "in", "this", "import", "from", "export",
]);

const LITERALS = new Set(["true", "false", "null", "undefined", "NaN"]);

interface Token {
  text: string;
  cls: string;
}

function tokenize(code: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push({ text: code.slice(last, idx), cls: "text-snow-mute" });
    if (m[1]) {
      out.push({ text: m[1], cls: "italic text-snow-mute" }); // comment
    } else if (m[2]) {
      out.push({ text: m[2], cls: "text-snow-dim" }); // string / template — snow
    } else if (m[3]) {
      out.push({ text: m[3], cls: "text-crimson-bright" }); // number — bright red
    } else if (m[4]) {
      const word = m[4];
      const after = code.slice(idx + word.length);
      const isCall = /^\s*\(/.test(after);
      if (KEYWORDS.has(word)) out.push({ text: word, cls: "text-crimson font-medium" });
      else if (LITERALS.has(word)) out.push({ text: word, cls: "text-crimson-bright" });
      else if (isCall) out.push({ text: word, cls: "text-snow" });
      else out.push({ text: word, cls: "text-snow-dim/90" });
    }
    last = idx + m[0].length;
  }
  if (last < code.length) out.push({ text: code.slice(last), cls: "text-snow-mute" });
  return out;
}

export function CodeBlock({
  code,
  label,
  className,
}: {
  code: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => tokenize(code), [code]);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — ignore silently */
    }
  }, [code]);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-ink-line bg-ink shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-ink-line/80 bg-ink-soft/50 px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-snow-mute">
          <FileCode2 className="size-3.5 text-snow-mute/60" aria-hidden="true" />
          {label ?? "solution.js"}
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1.5 rounded-md border border-ink-line bg-ink-mid px-2 py-1 text-[11px] font-medium text-snow-dim transition-colors hover:border-crimson/40 hover:text-snow focus-visible:outline focus-visible:outline-crimson"
        >
          {copied ? <Check className="size-3 text-crimson" aria-hidden="true" /> : <Copy className="size-3" aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono">
          {tokens.map((t, i) => (
            <span key={i} className={t.cls}>
              {t.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
