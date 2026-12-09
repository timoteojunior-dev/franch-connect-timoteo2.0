import { useEffect, useState, useCallback, useRef } from "react";
import type { LevelId } from "@/content/curriculum";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { gradeCard, type SrsCard } from "./srs";
import { progressStorageKey } from "./progress-storage";

// Progress lives in localStorage; when signed in it is synced to the cloud.
export type Progress = {
  level: LevelId | null;
  xp: number;
  completedLessons: string[];
  savedWords: string[];
  srs: Record<string, SrsCard>;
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
  level: null,
  xp: 0,
  completedLessons: [],
  savedWords: [],
  srs: {},
  mission: {},
  missionDate: today(),
  streak: 0,
  lastStudy: "",
  answered: 0,
  correct: 0,
};

function normalize(raw: Partial<Progress>): Progress {
  const p = { ...empty, ...raw } as Progress;
  if (p.missionDate !== today()) {
    p.mission = {};
    p.missionDate = today();
  }
  return p;
}
function read(userId: string | null): Progress {
  try {
    const saved = localStorage.getItem(progressStorageKey(userId));
    if (saved) return normalize(JSON.parse(saved));
    if (userId) {
      const legacy = localStorage.getItem(KEY);
      if (legacy) {
        localStorage.setItem(progressStorageKey(userId), legacy);
        localStorage.removeItem(KEY);
        return normalize(JSON.parse(legacy));
      }
    }
    return normalize({});
  } catch {
    return { ...empty };
  }
}
function mergeSrs(a: Progress["srs"], b: Progress["srs"]): Progress["srs"] {
  const out: Progress["srs"] = { ...a };
  for (const k of Object.keys(b)) {
    const y = b[k];
    if (!y) continue;
    const x = a[k];
    out[k] = !x || y.reps > x.reps || (y.reps === x.reps && y.due > x.due) ? y : x;
  }
  return out;
}

function merge(a: Progress, b: Progress): Progress {
  const uniq = (x: string[], y: string[]) => Array.from(new Set([...x, ...y]));
  return {
    level: b.level ?? a.level,
    xp: Math.max(a.xp, b.xp),
    completedLessons: uniq(a.completedLessons, b.completedLessons),
    savedWords: uniq(a.savedWords, b.savedWords),
    srs: mergeSrs(a.srs, b.srs),
    mission: { ...a.mission, ...b.mission },
    missionDate: today(),
    streak: Math.max(a.streak, b.streak),
    lastStudy: a.lastStudy > b.lastStudy ? a.lastStudy : b.lastStudy,
    answered: Math.max(a.answered, b.answered),
    correct: Math.max(a.correct, b.correct),
  };
}

async function pushCloud(userId: string, p: Progress) {
  await supabase.from("user_progress").upsert({
    user_id: userId,
    data: p as unknown as NonNullable<Json>,
    updated_at: new Date().toISOString(),
  });
}

export function useProgress() {
  const [p, setP] = useState<Progress>(empty);
  const [ready, setReady] = useState(false);
  const [synced, setSynced] = useState(false);
  const userRef = useRef<string | null>(null);
  const syncVersion = useRef(0);

  useEffect(() => {
    setP(read(null));
    setReady(true);
    const sync = async (uid: string | null) => {
      userRef.current = uid;
      const version = ++syncVersion.current;
      setP(read(uid));
      setSynced(false);
      if (!uid) return;
      const { data, error } = await supabase
        .from("user_progress")
        .select("data")
        .eq("user_id", uid)
        .maybeSingle();
      if (version !== syncVersion.current) return;
      if (error) return;
      const merged = merge(read(uid), normalize((data?.data as Partial<Progress>) ?? {}));
      localStorage.setItem(progressStorageKey(uid), JSON.stringify(merged));
      setP(merged);
      setSynced(true);
      await pushCloud(uid, merged);
    };
    supabase.auth.getSession().then(({ data }) => sync(data.session?.user.id ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((e, s) => {
      if (e === "SIGNED_IN" || e === "SIGNED_OUT") sync(s?.user.id ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    const userId = userRef.current;
    const next = fn(read(userId));
    localStorage.setItem(progressStorageKey(userId), JSON.stringify(next));
    setP(next);
    if (userId) void pushCloud(userId, next);
  }, []);

  const touch = (x: Progress): Progress => {
    const t = today();
    if (x.lastStudy === t) return x;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    return { ...x, lastStudy: t, streak: x.lastStudy === y ? x.streak + 1 : 1 };
  };

  return {
    p,
    ready,
    synced,
    setLevel: (level: LevelId) => update((x) => ({ ...x, level })),
    addXp: (n: number) => update((x) => touch({ ...x, xp: x.xp + n })),
    recordAnswer: (ok: boolean) =>
      update((x) => ({ ...x, answered: x.answered + 1, correct: x.correct + (ok ? 1 : 0) })),
    completeLesson: (slug: string) =>
      update((x) =>
        x.completedLessons.includes(slug)
          ? x
          : touch({ ...x, completedLessons: [...x.completedLessons, slug], xp: x.xp + 30 }),
      ),
    toggleWord: (w: string) =>
      update((x) => ({
        ...x,
        savedWords: x.savedWords.includes(w)
          ? x.savedWords.filter((v) => v !== w)
          : [...x.savedWords, w],
      })),
    reviewWord: (w: string, ok: boolean) =>
      update((x) =>
        touch({
          ...x,
          srs: { ...x.srs, [w]: gradeCard(x.srs[w], ok) },
          answered: x.answered + 1,
          correct: x.correct + (ok ? 1 : 0),
          xp: x.xp + (ok ? 5 : 0),
        }),
      ),
    toggleMission: (k: string) =>
      update((x) =>
        touch({
          ...x,
          mission: { ...x.mission, [k]: !x.mission[k] },
          xp: x.xp + (x.mission[k] ? -10 : 10),
        }),
      ),
    reset: () => update(() => ({ ...empty })),
  };
}

export function clearLocalProgress(userId: string | null = null) {
  localStorage.removeItem(KEY);
  localStorage.removeItem(progressStorageKey(null));
  if (userId) localStorage.removeItem(progressStorageKey(userId));
}
