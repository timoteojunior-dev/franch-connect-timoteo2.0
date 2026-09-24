import { useEffect, useState, useCallback } from "react";
import type { LevelId } from "@/content/curriculum";

// Local progress store (device only). Designed to be swapped for a
// server-backed store once accounts are enabled.
export type Progress = {
  level: LevelId | null;
  xp: number;
  completedLessons: string[];
  savedWords: string[];
  mission: Record<string, boolean>;
  missionDate: string;
  streak: number;
  lastStudy: string;
  answered: number;
  correct: number;
};

const KEY = "fplus-progress-v1";
const today = () => new Date().toISOString().slice(0, 10);
const empty: Progress = {
  level: null, xp: 0, completedLessons: [], savedWords: [], mission: {},
  missionDate: today(), streak: 0, lastStudy: "", answered: 0, correct: 0,
};

function read(): Progress {
  try {
    const p = { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") } as Progress;
    if (p.missionDate !== today()) { p.mission = {}; p.missionDate = today(); }
    return p;
  } catch { return empty; }
}

export function useProgress() {
  const [p, setP] = useState<Progress>(empty);
  const [ready, setReady] = useState(false);
  useEffect(() => { setP(read()); setReady(true); }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setP(() => {
      const next = fn(read());
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const touch = (x: Progress): Progress => {
    const t = today();
    if (x.lastStudy === t) return x;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    return { ...x, lastStudy: t, streak: x.lastStudy === y ? x.streak + 1 : 1 };
  };

  return {
    p, ready,
    setLevel: (level: LevelId) => update((x) => ({ ...x, level })),
    addXp: (n: number) => update((x) => touch({ ...x, xp: x.xp + n })),
    recordAnswer: (ok: boolean) => update((x) => ({ ...x, answered: x.answered + 1, correct: x.correct + (ok ? 1 : 0) })),
    completeLesson: (slug: string) => update((x) => x.completedLessons.includes(slug) ? x : touch({ ...x, completedLessons: [...x.completedLessons, slug], xp: x.xp + 30 })),
    toggleWord: (w: string) => update((x) => ({ ...x, savedWords: x.savedWords.includes(w) ? x.savedWords.filter((v) => v !== w) : [...x.savedWords, w] })),
    toggleMission: (k: string) => update((x) => touch({ ...x, mission: { ...x.mission, [k]: !x.mission[k] }, xp: x.xp + (x.mission[k] ? -10 : 10) })),
    reset: () => update(() => ({ ...empty })),
  };
}
