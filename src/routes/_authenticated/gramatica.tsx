import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHead } from "@/components/Shell";
import { GRAMMAR_TOPICS, LEVELS } from "@/content/curriculum";

export const Route = createFileRoute("/_authenticated/gramatica")({
  head: () => ({
    meta: [
      { title: "Grammaire — Gramática francesa por nível · Français+" },
      {
        name: "description",
        content: "Gramática francesa do A1 ao C2 com explicações em português.",
      },
      { property: "og:title", content: "Grammaire française, explicada em português" },
      { property: "og:description", content: "Tópicos de gramática organizados por nível CEFR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Grammar,
});

function Grammar() {
  return (
    <Shell>
      <PageHead eyebrow="Grammaire" title="Gramática organizada por nível.">
        Explicações simples, em português para iniciantes, cada vez mais em francês à medida que
        avanças.
      </PageHead>
      <div className="space-y-8">
        {LEVELS.map((lv) => {
          const topics = GRAMMAR_TOPICS.filter((t) => t.level === lv.id);
          if (!topics.length) return null;
          return (
            <section key={lv.id}>
              <h2 className="font-display text-xl font-semibold">
                {lv.id} <span className="text-base font-normal text-ink/55">— {lv.name}</span>
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {topics.map((t) =>
                  t.lesson ? (
                    <Link
                      key={t.title}
                      to="/aula/$slug"
                      params={{ slug: t.lesson }}
                      className="surface card-hover border-t-2 border-t-primary p-4"
                    >
                      <div className="font-medium">{t.title}</div>
                      <div className="mt-1 text-xs text-moss">Aula disponível →</div>
                    </Link>
                  ) : (
                    <div key={t.title} className="surface p-4 opacity-70">
                      <div className="font-medium">{t.title}</div>
                      <div className="mt-1 text-xs text-terracotta">Em preparação</div>
                    </div>
                  ),
                )}
              </div>
            </section>
          );
        })}
      </div>
    </Shell>
  );
}
