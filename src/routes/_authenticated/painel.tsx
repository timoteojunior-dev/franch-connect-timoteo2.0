import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/Shell";
import { A1_LESSONS, LEVELS } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";
import { StudentProfile } from "@/components/StudentProfile";

export const Route = createFileRoute("/_authenticated/painel")({
  head: () => ({
    meta: [
      { title: "O meu painel — Français+ Moçambique" },
      { name: "description", content: "O teu progresso, missão do dia, XP e recomendações." },
      { property: "og:title", content: "O meu painel — Français+" },
      { property: "og:description", content: "Acompanha o teu progresso em francês." },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const MISSION = [
  { k: "vocab", t: "Aprender 10 palavras", to: "/vocabulario" },
  { k: "gram", t: "Estudar uma regra gramatical", to: "/gramatica" },
  { k: "read", t: "Fazer uma leitura", to: "/praticar" },
  { k: "ex", t: "Resolver exercícios", to: "/aprender" },
] as const;

function Dashboard() {
  const { p, ready, synced, toggleMission } = useProgress();
  const doneA1 = A1_LESSONS.filter((l) => p.completedLessons.includes(l.slug)).length;
  const pctA1 = Math.round((doneA1 / A1_LESSONS.length) * 100);
  const nextLesson = A1_LESSONS.find((l) => !p.completedLessons.includes(l.slug));
  const missionDone = MISSION.filter((m) => p.mission[m.k]).length;
  const acc = p.answered ? Math.round((p.correct / p.answered) * 100) : null;

  if (!ready) return <Shell><div className="h-96 animate-pulse rounded-2xl bg-line/40" /></Shell>;

  return (
    <Shell>
      <section className="py-6">
        <div className="mb-8">
          <div className="eyebrow">A tua mesa de estudo</div>
          <h1 className="mt-2 font-display text-3xl font-semibold">Bonjour ! 👋</h1>
          <p className="mt-2 text-sm text-ink/60">{synced ? "✓ O teu progresso está guardado online." : <>O teu progresso fica só neste dispositivo. <Link to="/auth" className="text-moss underline">Entra ou cria conta</Link> para o guardar online.</>}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr] lg:gap-5">
          <aside className="surface border-t-4 border-t-primary p-6">
            <div className="text-sm text-ink/60">Nível actual</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold">{p.level ?? "—"}</span>
              <span className="text-sm font-medium text-moss">{p.level ? LEVELS.find((l) => l.id === p.level)?.name : <Link to="/teste-de-nivel" className="underline">Fazer teste</Link>}</span>
            </div>
            <div className="mt-6 space-y-2.5">
              {LEVELS.map((l, i) => (
                <div key={l.id} className="flex items-center gap-3">
                  <span className={`w-6 text-xs font-semibold ${i === 0 ? "text-moss" : "text-ink/35"}`}>{l.id}</span>
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-line"><div className="h-full bg-moss transition-all" style={{ width: i === 0 ? `${pctA1}%` : 0 }} /></div>
                  <span className="w-8 text-right text-[10px] text-ink/40">{i === 0 ? `${pctA1}%` : "—"}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-line pt-6">
              <Stat v={p.xp} l="XP total" /><Stat v={p.streak} l="dias seguidos" /><Stat v={p.savedWords.length} l="palavras" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Stat v={p.answered} l="exercícios" /><Stat v={acc === null ? "—" : `${acc}%`} l="taxa de acerto" />
            </div>
          </aside>
          <div className="surface border-t-4 border-t-sun p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm text-ink/60">Mission du jour · {missionDone}/{MISSION.length}</div>
                <div className="mt-1 max-w-[30ch] font-display text-lg font-semibold">Hoje vais aprender a apresentar-te em francês.</div>
              </div>
              <span className="rounded-full bg-moss/10 px-3 py-1 text-xs font-medium text-moss">+10 XP cada</span>
            </div>
            <div className="mt-6 space-y-2">
              {MISSION.map((m) => {
                const ok = !!p.mission[m.k];
                return (
                  <div key={m.k} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ring-1 ${ok ? "bg-moss/5 ring-moss/10" : "ring-line"}`}>
                    <button onClick={() => toggleMission(m.k)} aria-pressed={ok} aria-label={`Marcar ${m.t}`}
                      className={`grid size-5 shrink-0 place-items-center rounded-full text-xs transition-all ${ok ? "bg-moss text-primary-foreground" : "ring-1 ring-ink/15"}`}>{ok ? "✓" : ""}</button>
                    <Link to={m.to} className={`flex-1 text-sm ${ok ? "text-ink/50 line-through" : ""}`}>{m.t}</Link>
                  </div>
                );
              })}
            </div>
            {missionDone === MISSION.length && <p className="mt-4 font-display text-lg text-moss">🎉 Mission terminée !</p>}
            <div className="mt-6 border-t border-line pt-5">
              <div className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-ink/45">Recomendado para ti</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {nextLesson && (
                  <Link to="/aula/$slug" params={{ slug: nextLesson.slug }} className="rounded-lg bg-line/30 p-3.5 ring-1 ring-line hover:bg-line/50">
                    <div className="text-sm font-medium">{nextLesson.title}</div><div className="mt-0.5 text-xs text-ink/50">Próxima aula · A1</div>
                  </Link>
                )}
                <Link to="/praticar" className="rounded-lg bg-line/30 p-3.5 ring-1 ring-line hover:bg-line/50">
                  <div className="text-sm font-medium">La journée de Célia</div><div className="mt-0.5 text-xs text-ink/50">Leitura · A1 · 3 min</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5"><StudentProfile /></div>
      </section>
    </Shell>
  );
}

function Stat({ v, l }: { v: number | string; l: string }) {
  return <div><div className="text-lg font-semibold">{v}</div><div className="mt-0.5 text-[11px] text-ink/50">{l}</div></div>;
}
