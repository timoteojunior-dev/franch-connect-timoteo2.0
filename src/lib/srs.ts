// Spaced repetition (simplified SM-2) for saved vocabulary.
// A card tracks when a word should next be reviewed so the student sees each
// word right before they are likely to forget it.
export type SrsCard = { due: string; interval: number; ease: number; reps: number; lapses: number };

export const newCard = (): SrsCard => ({ due: "", interval: 0, ease: 2.5, reps: 0, lapses: 0 });

export const todayISO = () => new Date().toISOString().slice(0, 10);

const addDays = (iso: string, n: number) =>
  new Date(Date.parse(iso + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);

// correct: the word moves to the next interval (1d, 3d, then interval × ease).
// wrong: the word comes back tomorrow and the ease drops, so future intervals
// grow more slowly — mistakes cost time, not punishment.
export function gradeCard(card: SrsCard | undefined, correct: boolean): SrsCard {
  const c = card ?? newCard();
  if (!correct) {
    return {
      ...c,
      reps: 0,
      interval: 0,
      ease: Math.max(1.3, c.ease - 0.2),
      lapses: c.lapses + 1,
      due: todayISO(),
    };
  }
  const reps = c.reps + 1;
  const interval =
    reps === 1 ? 1 : reps === 2 ? 3 : Math.min(180, Math.round((c.interval || 3) * c.ease));
  return {
    ...c,
    reps,
    interval,
    ease: Math.min(2.8, c.ease + 0.05),
    due: addDays(todayISO(), interval),
  };
}

export function isDue(card: SrsCard | undefined, today = todayISO()): boolean {
  return !!card && card.due !== "" && card.due <= today;
}

// Saved words count as due when they have never been reviewed or their due
// date has arrived. Used by the review page, dashboard and vocabulary page.
export function dueSaved(
  saved: string[],
  srs: Record<string, SrsCard>,
  today = todayISO(),
): string[] {
  return saved.filter((fr) => !srs[fr] || isDue(srs[fr], today));
}
