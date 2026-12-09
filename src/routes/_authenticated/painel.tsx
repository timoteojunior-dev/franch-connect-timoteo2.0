import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/Shell";
import { A1_LESSONS, LEVELS } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";
import { dueSaved } from "@/lib/srs";
import { useRoles } from "@/lib/roles";
import { StudentProfile } from "@/components/StudentProfile";
import { Flame, Star, BookOpen, Target, Zap, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  { k: "vocab", t: "Aprender 10 palavras", to: "/vocabulario", icon: BookOpen },
  { k: "srs", t: "Rever palavras guardadas", to: "/revisao", icon: Repeat },
  { k: "gram", t: "Estudar uma regra gramatical", to: "/gramatica", icon: Star },
  { k: "read", t: "Fazer uma leitura", to: "/praticar", icon: Target },
  { k: "ex", t: "Resolver exercícios", to: "/aprender", icon: Zap },
] as const;

function ProgressRing({
  pct,
  size = 80,
  stroke = 6,
}: {
  pct: number;
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--border)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={stroke}
        strokeDasharray={c}
        strokeDashoffset={c - (c * Math.min(pct, 100)) / 100}
        strokeLinecap="round"
        className="transition-all duration-700"
      />
    </svg>
  );
}

function Dashboard() {
  const { p, ready, synced, toggleMission } = useProgress();
  const doneA1 = A1_LESSONS.filter((l) => p.completedLessons.includes(l.slug)).length;
  const pctA1 = Math.round((doneA1 / A1_LESSONS.length) * 100);
  const nextLesson = A1_LESSONS.find((l) => !p.completedLessons.includes(l.slug));
  const missionDone = MISSION.filter((m) => p.mission[m.k]).length;
  const acc = p.answered ? Math.round((p.correct / p.answered) * 100) : null;
  const dueWords = ready ? dueSaved(p.savedWords, p.srs).length : 0;
  const { teacherStatus, isAdmin } = useRoles();

  if (!ready)
    return (
      <Shell>
        <div className="h-96 animate-pulse rounded-2xl bg-line/40" />
      </Shell>
    );

  return (
    <Shell>
      <section className="py-8 animate-slide-up">
        <div className="mb-10">
          <div className="eyebrow">A tua mesa de estudo</div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">Bonjour ! 👋</h1>
          <p className="mt-2 text-sm text-ink/50">
            {synced ? (
              "✓ O teu progresso está guardado online."
            ) : (
              <>
                O teu progresso fica só neste dispositivo.{" "}
                <Link to="/auth" className="text-moss underline">
                  Entra ou cria conta
                </Link>{" "}
                para o guardar online.
              </>
            )}
          </p>
        </div>

        {teacherStatus && teacherStatus !== "approved" && (
          <div
            className={`mb-6 rounded-lg border p-4 text-sm ${teacherStatus === "pending" ? "border-sun/40 bg-sun/10" : "border-destructive/30 bg-destructive/10"}`}
          >
            {teacherStatus === "pending"
              ? "A tua candidatura de professor está em análise. Serás activado como professor depois da aprovação de um administrador."
              : "A tua candidatura de professor não foi aprovada. Continuas com acesso de estudante."}
          </div>
        )}
        {teacherStatus === "approved" && (
          <div className="mb-6 rounded-lg border border-leaf/30 bg-leaf/10 p-4 text-sm">
            ✓ Conta de professor aprovada. O painel do professor é a próxima etapa em construção.
          </div>
        )}
        {isAdmin && (
          <Link
            to="/admin/professores"
            className="mb-6 block rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm font-semibold text-primary hover:bg-primary/10"
          >
            Administração → candidaturas de professores
          </Link>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 mb-6">
          <StatCard icon={<Zap className="size-5 text-sun" />} value={p.xp} label="XP total" />
          <StatCard
            icon={<Flame className="size-5 text-terracotta" />}
            value={p.streak}
            label="Dias seguidos"
          />
          <StatCard
            icon={<BookOpen className="size-5 text-moss" />}
            value={p.savedWords.length}
            label="Palavras"
          />
          <StatCard
            icon={<Target className="size-5 text-violet" />}
            value={p.answered}
            label="Exercícios"
          />
          <StatCard
            icon={<Star className="size-5 text-leaf" />}
            value={acc === null ? "—" : `${acc}%`}
            label="Taxa de acerto"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr]">
          {/* Level card */}
          <div className="surface p-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <ProgressRing pct={pctA1} />
                <div className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold">
                  {p.level ?? "?"}
                </div>
              </div>
              <div>
                <div className="text-sm text-ink/50">Nível actual</div>
                <div className="font-display text-2xl font-bold">
                  {p.level ? (
                    LEVELS.find((l) => l.id === p.level)?.name
                  ) : (
                    <Link to="/teste-de-nivel" className="text-moss underline text-base">
                      Fazer teste
                    </Link>
                  )}
                </div>
                <div className="text-xs text-ink/40 mt-1">A1 · {pctA1}% completo</div>
              </div>
            </div>
            <div className="mt-6 space-y-2">
              {LEVELS.map((l, i) => (
                <div key={l.id} className="flex items-center gap-3">
                  <span
                    className={`w-6 text-xs font-bold ${i === 0 ? "text-moss" : "text-ink/30"}`}
                  >
                    {l.id}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full bg-moss rounded-full transition-all duration-500"
                      style={{ width: i === 0 ? `${pctA1}%` : "0%" }}
                    />
                  </div>
                  <span className="w-8 text-right text-[10px] text-ink/35">
                    {i === 0 ? `${pctA1}%` : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mission card */}
          <div className="surface border-t-4 border-t-sun p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm text-ink/50">
                  Mission du jour · {missionDone}/{MISSION.length}
                </div>
                <div className="mt-1 max-w-[30ch] font-display text-lg font-bold">
                  Hoje vais aprender a apresentar-te em francês.
                </div>
              </div>
              <span className="rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold text-moss">
                +10 XP cada
              </span>
            </div>
            <div className="mt-6 space-y-2">
              {MISSION.map((m) => {
                const ok = !!p.mission[m.k];
                const Icon = m.icon;
                return (
                  <div
                    key={m.k}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${ok ? "bg-moss/5 ring-1 ring-moss/15" : "ring-1 ring-line hover:bg-secondary/50"}`}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleMission(m.k)}
                      aria-pressed={ok}
                      aria-label={`Marcar ${m.t}`}
                      className={`grid size-6 shrink-0 place-items-center rounded-full p-0 text-xs transition-all ${ok ? "bg-moss text-primary-foreground animate-check-pop" : "ring-1 ring-ink/15 hover:ring-moss/40"}`}
                    >
                      {ok ? "✓" : ""}
                    </Button>
                    <Icon className="size-4 text-ink/35" />
                    <Link
                      to={m.to}
                      className={`flex-1 text-sm font-medium ${ok ? "text-ink/40 line-through" : ""}`}
                    >
                      {m.t}
                    </Link>
                  </div>
                );
              })}
            </div>
            {missionDone === MISSION.length && (
              <p className="mt-5 font-display text-lg font-bold text-moss">🎉 Mission terminée !</p>
            )}

            <div className="mt-6 border-t border-line pt-5">
              <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/35">
                Recomendado para ti
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {nextLesson && (
                  <Link
                    to="/aula/$slug"
                    params={{ slug: nextLesson.slug }}
                    className="rounded-md border border-line p-4 transition-colors hover:bg-secondary"
                  >
                    <div className="text-sm font-semibold">{nextLesson.title}</div>
                    <div className="mt-0.5 text-xs text-ink/45">Próxima aula · A1</div>
                  </Link>
                )}
                <Link
                  to="/praticar"
                  className="rounded-md border border-line p-4 transition-colors hover:bg-secondary"
                >
                  <div className="text-sm font-semibold">La journée de Célia</div>
                  <div className="mt-0.5 text-xs text-ink/45">Leitura · A1 · 3 min</div>
                </Link>
                {dueWords > 0 && (
                  <Link
                    to="/revisao"
                    className="rounded-md border border-line p-4 transition-colors hover:bg-secondary"
                  >
                    <div className="text-sm font-semibold">Révision · {dueWords} palavras</div>
                    <div className="mt-0.5 text-xs text-ink/45">Revisão espaçada · hoje</div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <StudentProfile />
        </div>
      </section>
    </Shell>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number | string;
  label: string;
}) {
  return (
    <div className="glass min-w-0 p-4 flex flex-wrap items-center gap-3 card-hover">
      <div className="grid size-10 place-items-center rounded-xl bg-secondary/60">{icon}</div>
      <div>
        <div className="font-display text-lg font-bold">{value}</div>
        <div className="text-[11px] text-ink/45">{label}</div>
      </div>
    </div>
  );
}
