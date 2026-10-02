import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, PageHead, Soon } from "@/components/Shell";
import { Quiz } from "@/components/Quiz";
import { Listening } from "@/components/Listening";
import { READINGS } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/_authenticated/praticar")({
  head: () => ({
    meta: [
      { title: "Praticar francês — Leitura e exercícios · Français+" },
      { name: "description", content: "Pratica compreensão escrita e exercícios de francês com textos do contexto moçambicano." },
      { property: "og:title", content: "Pratica o teu francês" },
      { property: "og:description", content: "Compréhension écrite, exercícios e mais." },
    ],
  }),
  component: Practice,
});

function Practice() {
  const r = READINGS[0]!;
  const [open, setOpen] = useState(false);
  const { recordAnswer, addXp } = useProgress();
  return (
    <Shell>
      <PageHead eyebrow="Praticar" title="Lê, ouve, escreve, fala." />
      <section className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <article className="surface p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-ink/60">📖 Compréhension écrite · {r.level} · {r.minutes} min</div>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold">{r.title}</h2>
          {r.text.map((t) => <p key={t} className="mt-3 leading-relaxed">{t}</p>)}
          {!open && <button className="btn-primary mt-6" onClick={() => setOpen(true)}>Responder às perguntas</button>}
        </article>
        <div>{open && <Quiz items={r.questions} onAnswer={recordAnswer} onDone={() => addXp(20)} />}
          {!open && <div className="surface p-6 text-sm text-ink/60">Lê o texto com calma. Depois responde a {r.questions.length} perguntas.</div>}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="mb-3 font-display text-2xl font-semibold">🎧 Compréhension orale</h2>
        <Listening onAnswer={recordAnswer} onDone={() => addXp(20)} />
      </section>
      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <Link to="/aprender" className="surface p-5 hover:bg-card"><div className="font-medium">✎ Exercícios de gramática</div><div className="text-sm text-ink/55">Dentro de cada aula do percurso</div></Link>
        <Soon title="🗣️ Parlons français !" phase="Fase 3" />
        <Soon title="✍️ Atelier d'écriture" phase="Fase 3" />
      </section>
    </Shell>
  );
}
