import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Shell } from "@/components/Shell";
import { Quiz } from "@/components/Quiz";
import { A1_LESSONS } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/_authenticated/aula/$slug")({
  loader: ({ params }) => {
    const lesson = A1_LESSONS.find((l) => l.slug === params.slug);
    if (!lesson) throw notFound();
    return { slug: lesson.slug, title: lesson.title, objective: lesson.objective };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — Aula A1 · Français+` },
            { name: "description", content: loaderData.objective },
            { property: "og:title", content: `${loaderData.title} — Aula de francês A1` },
            { property: "og:description", content: loaderData.objective },
            { property: "og:type", content: "website" },
            { name: "twitter:card", content: "summary" },
          ],
        }
      : {
          meta: [
            { title: "Aula indisponível — Français+ Moçambique" },
            { name: "description", content: "Esta aula de francês não está disponível." },
            { property: "og:title", content: "Aula indisponível — Français+" },
            {
              property: "og:description",
              content: "Continua a aprender com as aulas disponíveis.",
            },
            { property: "og:type", content: "website" },
            { name: "twitter:card", content: "summary" },
            { name: "robots", content: "noindex" },
          ],
        },
  notFoundComponent: () => (
    <Shell>
      <p className="py-20 text-center">Aula não encontrada.</p>
    </Shell>
  ),
  errorComponent: () => (
    <Shell>
      <p className="py-20 text-center">Não foi possível carregar a aula.</p>
    </Shell>
  ),
  component: LessonPage,
});

function speak(t: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "fr-FR";
  window.speechSynthesis.speak(u);
}

function LessonPage() {
  const { slug } = Route.useLoaderData();
  const idx = A1_LESSONS.findIndex((l) => l.slug === slug);
  const l = A1_LESSONS[idx];
  const next = A1_LESSONS[idx + 1];
  const { recordAnswer, completeLesson } = useProgress();
  const [finished, setFinished] = useState(false);

  if (!l)
    return (
      <Shell>
        <p>Aula não encontrada.</p>
      </Shell>
    );
  return (
    <Shell>
      <nav className="text-sm text-ink/55" aria-label="Onde estou">
        <Link to="/aprender" className="hover:text-ink">
          Curso A1
        </Link>{" "}
        → Módulo {l.module} → Aula {idx + 1}
      </nav>
      <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{l.title}</h1>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <aside className="surface h-fit p-6">
          <div className="text-sm text-ink/60">Objetivos</div>
          <p className="mt-2 text-sm">No fim desta aula serás capaz de:</p>
          <ul className="mt-3 space-y-2 text-sm">
            {l.goals.map((g) => (
              <li key={g}>• {g}</li>
            ))}
          </ul>
        </aside>
        <div className="space-y-5">
          <section className="surface p-6">
            <h2 className="font-display text-lg font-semibold">Vocabulaire</h2>
            <div className="mt-4 divide-y divide-line">
              {l.vocab.map((v) => (
                <div key={v.fr} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <span className="font-medium">{v.fr}</span>{" "}
                    <span className="text-sm text-ink/55">— {v.pt}</span>
                  </div>
                  <button
                    onClick={() => speak(v.fr)}
                    aria-label={`Ouvir ${v.fr}`}
                    className="rounded-full px-3 py-1 text-xs text-moss ring-1 ring-moss/20 hover:bg-moss/10"
                  >
                    ▶ Ouvir
                  </button>
                </div>
              ))}
            </div>
          </section>
          <section className="surface p-6">
            <h2 className="font-display text-lg font-semibold">Explicação</h2>
            {l.explanation.map((e) => (
              <p key={e} className="mt-3 text-sm leading-relaxed text-ink/80">
                {e}
              </p>
            ))}
            <h3 className="mt-6 text-sm font-medium">Exemplos</h3>
            {l.examples.map((e) => (
              <div key={e.fr} className="mt-3 rounded-lg bg-secondary p-3">
                <p className="font-medium">{e.fr}</p>
                <p className="text-sm text-ink/55">{e.pt}</p>
              </div>
            ))}
          </section>
          <section>
            <h2 className="mb-3 font-display text-lg font-semibold">Exercícios</h2>
            <Quiz
              items={l.exercises}
              onAnswer={recordAnswer}
              onDone={() => {
                completeLesson(l.slug);
                setFinished(true);
                toast.success("Aula concluída! +30 XP");
              }}
            />
          </section>
          {finished && (
            <div className="surface flex items-center justify-between p-6">
              <p className="font-display text-xl">🎉 Aula concluída!</p>
              {next ? (
                <Link to="/aula/$slug" params={{ slug: next.slug }} className="btn-primary">
                  Continuar: {next.title}
                </Link>
              ) : (
                <Link to="/painel" className="btn-primary">
                  Ver o meu painel
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
