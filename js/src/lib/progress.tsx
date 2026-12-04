"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { WEEKS, TOTAL_CHECKPOINTS, weekTrackableIds, weekPlanIds, QUIZ_IDS } from "@/lib/curriculum";
import { toast } from "sonner";

const STORAGE_KEY = "js-sprint-progress-v1";

type ProgressMap = Record<string, boolean>;

interface ProgressContextValue {
  done: ProgressMap;
  hydrated: boolean;
  isDone: (id: string) => boolean;
  toggle: (id: string) => void;
  setDone: (id: string, value: boolean) => void;
  resetAll: () => void;
  countDone: (ids: string[]) => number;
  overall: { done: number; total: number; percent: number };
  planOverall: { done: number; total: number; percent: number };
  quizStats: { done: number; total: number; percent: number };
  weekStats: (weekId: string) => { done: number; total: number; percent: number };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [done, setMap] = useState<ProgressMap>({});
  const [hydrated, setHydrated] = useState(false);
  const celebrated = useRef<Set<string>>(new Set());

  // load once on the client (deferred one tick → no cascading render in effect)
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") setMap(parsed as ProgressMap);
        }
      } catch {
        /* corrupted storage → start fresh */
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // persist
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      /* storage unavailable (private mode) → progress lives in memory only */
    }
  }, [done, hydrated]);

  const isDone = useCallback((id: string) => !!done[id], [done]);

  const countDone = useCallback(
    (ids: string[]) => ids.reduce((n, id) => n + (done[id] ? 1 : 0), 0),
    [done]
  );

  const allIds = useMemo(() => WEEKS.flatMap(weekTrackableIds), []);
  const planIds = useMemo(() => WEEKS.flatMap(weekPlanIds), []);

  const overall = useMemo(() => {
    const d = allIds.reduce((n, id) => n + (done[id] ? 1 : 0), 0);
    return { done: d, total: TOTAL_CHECKPOINTS, percent: Math.round((d / TOTAL_CHECKPOINTS) * 100) };
  }, [done, allIds]);

  // plan view (topics, exercises, projects, milestones — no quizzes)
  const planOverall = useMemo(() => {
    const d = planIds.reduce((n, id) => n + (done[id] ? 1 : 0), 0);
    return { done: d, total: planIds.length, percent: Math.round((d / planIds.length) * 100) };
  }, [done, planIds]);

  // quizzes view (the 3 weekly quizzes, tracked on their own page)
  const quizStats = useMemo(() => {
    const d = QUIZ_IDS.reduce((n, id) => n + (done[id] ? 1 : 0), 0);
    return { done: d, total: QUIZ_IDS.length, percent: Math.round((d / QUIZ_IDS.length) * 100) };
  }, [done]);

  const weekStats = useCallback(
    (weekId: string) => {
      const week = WEEKS.find((w) => w.id === weekId);
      if (!week) return { done: 0, total: 0, percent: 0 };
      const ids = weekPlanIds(week); // quiz progress is tracked on the quizzes page
      const d = ids.reduce((n, id) => n + (done[id] ? 1 : 0), 0);
      return { done: d, total: ids.length, percent: Math.round((d / ids.length) * 100) };
    },
    [done]
  );

  // celebrates a week/sprint exactly once per visit
  const celebrate = useCallback((next: ProgressMap) => {
    WEEKS.forEach((w) => {
      const ids = weekTrackableIds(w);
      const complete = ids.every((id) => next[id]);
      if (complete && !celebrated.current.has(w.id)) {
        celebrated.current.add(w.id);
        toast.success(`Week ${w.number} complete — ${w.project.title} shipped. On fire.`, {
          description: "Next up: the Week " + w.number + " quiz, waiting on the Quizzes page.",
        });
      }
    });
    const sprintComplete = WEEKS.every((w) => weekTrackableIds(w).every((id) => next[id]));
    if (sprintComplete && !celebrated.current.has("sprint")) {
      celebrated.current.add("sprint");
      toast.success("Sprint complete — you are React-ready.", {
        description: "All 21 daily missions, 3 projects and 3 quizzes done. Time for roadmap.sh/react.",
      });
    }
  }, []);

  const setDone = useCallback(
    (id: string, value: boolean) => {
      setMap((prev) => {
        const next = { ...prev, [id]: value };
        celebrate(next);
        return next;
      });
    },
    [celebrate]
  );

  const toggle = useCallback(
    (id: string) => {
      setMap((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        celebrate(next);
        return next;
      });
    },
    [celebrate]
  );

  const resetAll = useCallback(() => {
    celebrated.current.clear();
    setMap({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    toast.info("Progress reset — clean slate.", {
      description: "Every checkbox is back to zero. Fresh sprint, fresh luck.",
    });
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({ done, hydrated, isDone, toggle, setDone, resetAll, countDone, overall, planOverall, quizStats, weekStats }),
    [done, hydrated, isDone, toggle, setDone, resetAll, countDone, overall, planOverall, quizStats, weekStats]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside <ProgressProvider>");
  return ctx;
}
