import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHead } from "@/components/Shell";
import { A1_LESSONS, LEVELS } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/_authenticated/aprender")({
  head: () => ({
    meta: [
      { title: "Percurso A1 → C2 — Français+ Moçambique" },
      {
        name: "description",
        content: "Percurso de francês por níveis CEFR, com módulos, aulas e exercícios.",
      },
      { property: "og:title", content: "O teu percurso de francês, do A1 ao C2" },
      { property: "og:description", content: "Módulos e aulas organizados por nível." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Learn,
});

function Learn() {
  const { p } = useProgress();
  const done = A1_LESSONS.filter((l) => p.completedLessons.includes(l.slug)).length;
  return (
    <Shell>
      <PageHead eyebrow="Le parcours" title="Do A1 ao C2, passo a passo.">
        {p.level ? (
          <>
            O teu nível estimado é <b>{p.level}</b>.
          </>
        ) : (
          <>
            Ainda não fizeste o{" "}
            <Link to="/teste-de-nivel" className="text-moss underline">
              teste de nível
            </Link>
            .
          </>
        )}
      </PageHead>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {LEVELS.map((l) => (
          <div
            key={l.id}
            className={`min-w-[150px] rounded-full px-4 py-2.5 text-center ring-1 ${l.available ? "bg-moss text-primary-foreground ring-moss" : "bg-card ring-line"}`}
          >
            <p className="font-display text-sm font-bold">{l.id}</p>
            <p className="text-[11px] opacity-80">
              {l.name}
              {!l.available && " · em breve"}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold">A1 — Débutant</h2>
            <p className="mt-1 text-sm text-ink/60">{LEVELS[0]?.description}</p>
          </div>
          <span className="text-sm text-ink/60">
            {done}/{A1_LESSONS.length} aulas
          </span>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-line">
          <div
            className="h-full rounded-full bg-moss transition-all"
            style={{ width: `${(done / A1_LESSONS.length) * 100}%` }}
          />
        </div>
        {[1, 2].map((m) => (
          <div key={m} className="mt-8 border-l-2 border-line pl-5">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-ink/45">
              Módulo {m}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {A1_LESSONS.filter((l) => l.module === m).map((l) => {
                const ok = p.completedLessons.includes(l.slug);
                return (
                  <Link
                    key={l.slug}
                    to="/aula/$slug"
                    params={{ slug: l.slug }}
                    className="surface card-hover flex items-center gap-4 border-l-4 border-l-primary p-5"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full text-xs ${ok ? "bg-moss text-primary-foreground" : "ring-1 ring-line"}`}
                    >
                      {ok ? "✓" : ""}
                    </span>
                    <div>
                      <div className="font-medium">{l.title}</div>
                      <div className="text-sm text-ink/55">{l.objective}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </Shell>
  );
}
