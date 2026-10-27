import { describe, expect, it } from "vitest";
import { dueSaved, gradeCard, isDue, todayISO } from "./srs";

const days = (iso: string, n: number) =>
  new Date(Date.parse(iso + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);

describe("gradeCard (revisão espaçada)", () => {
  it("primeiro acerto agenda a próxima revisão para amanhã", () => {
    const t = todayISO();
    const c = gradeCard(undefined, true);
    expect(c.interval).toBe(1);
    expect(c.due).toBe(days(t, 1));
  });

  it("erro reinicia o intervalo e devolve a palavra para amanhã", () => {
    const t = todayISO();
    const learned = gradeCard(undefined, true);
    const again = gradeCard(learned, true); // 2º acerto → intervalo 3
    const failed = gradeCard(again, false);
    expect(failed.reps).toBe(0);
    expect(failed.interval).toBe(0);
    expect(failed.lapses).toBe(1);
    expect(failed.due).toBe(days(t, 1));
    expect(failed.ease).toBeLessThan(again.ease);
  });

  it("acertos sucessivos alongam o intervalo: 1, 3, depois × ease", () => {
    const a = gradeCard(undefined, true);
    const b = gradeCard(a, true);
    expect(b.interval).toBe(3);
    const c = gradeCard(b, true);
    expect(c.interval).toBeGreaterThanOrEqual(7);
    expect(c.due).toBe(days(todayISO(), c.interval));
  });

  it("o ease nunca sai dos limites 1.3–2.8", () => {
    let c = undefined as ReturnType<typeof gradeCard> | undefined;
    for (let i = 0; i < 40; i++) c = gradeCard(c, true);
    expect(c!.ease).toBeLessThanOrEqual(2.8);
    let f = gradeCard(undefined, true);
    for (let i = 0; i < 40; i++) f = gradeCard(f, false);
    expect(f.ease).toBeGreaterThanOrEqual(1.3);
  });

  it("isDue só marca palavras cuja data chegou", () => {
    const t = todayISO();
    expect(isDue(undefined, t)).toBe(false);
    expect(isDue({ due: "", interval: 0, ease: 2.5, reps: 0, lapses: 0 }, t)).toBe(false);
    expect(isDue({ due: t, interval: 1, ease: 2.5, reps: 1, lapses: 0 }, t)).toBe(true);
    expect(isDue({ due: days(t, 2), interval: 1, ease: 2.5, reps: 1, lapses: 0 }, t)).toBe(false);
  });

  it("dueSaved inclui palavras do caderno nunca revistas", () => {
    const t = todayISO();
    const srs = { "la mère": { due: days(t, 5), interval: 4, ease: 2.5, reps: 2, lapses: 0 } };
    expect(dueSaved(["la mère", "le frère", "l'école"], srs, t)).toEqual(["le frère", "l'école"]);
  });
});
