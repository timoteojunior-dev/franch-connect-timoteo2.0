import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, PageHead } from "@/components/Shell";
import { A1_LESSONS, GRAMMAR_TOPICS, VOCAB } from "@/content/curriculum";

export const Route = createFileRoute("/_authenticated/pesquisa")({
  head: () => ({
    meta: [
      { title: "Pesquisar — Aulas, gramática e vocabulário · Français+" },
      {
        name: "description",
        content: "Encontra rapidamente aulas, temas de gramática e palavras em francês.",
      },
      { property: "og:title", content: "Pesquisar no Français+" },
      { property: "og:description", content: "Aulas, gramática e vocabulário num só lugar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Search,
});

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function Search() {
  const [q, setQ] = useState("");
  const t = norm(q.trim());
  const lessons = t ? A1_LESSONS.filter((l) => norm(l.title + l.objective).includes(t)) : [];
  const grammar = t ? GRAMMAR_TOPICS.filter((g) => norm(g.title).includes(t)) : [];
  const words = t ? VOCAB.filter((v) => norm(v.fr + v.pt + v.cat).includes(t)) : [];
  const none = t && !lessons.length && !grammar.length && !words.length;
  return (
    <Shell>
      <PageHead eyebrow="Pesquisar" title="O que queres aprender?" />
      <input
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Ex.: négation, família, avoir…"
        className="w-full rounded-xl bg-card px-4 py-3 ring-1 ring-line focus:outline-none focus:ring-moss"
        aria-label="Pesquisar"
      />
      {none && <p className="mt-6 text-ink/60">Nada encontrado para « {q} ».</p>}
      <div className="mt-6 space-y-6">
        {lessons.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-semibold">Aulas</h2>
            {lessons.map((l) => (
              <Link
                key={l.slug}
                to="/aula/$slug"
                params={{ slug: l.slug }}
                className="surface mt-2 block p-4 hover:bg-card"
              >
                <div className="font-medium">{l.title}</div>
                <div className="text-sm text-ink/55">{l.objective}</div>
              </Link>
            ))}
          </section>
        )}
        {grammar.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-semibold">Gramática</h2>
            {grammar.map((g) => (
              <Link key={g.title} to="/gramatica" className="surface mt-2 block p-4 hover:bg-card">
                {g.level} · {g.title}
              </Link>
            ))}
          </section>
        )}
        {words.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-semibold">Vocabulário</h2>
            {words.map((w) => (
              <div key={w.fr} className="surface mt-2 p-4">
                <span className="font-medium">{w.fr}</span> — {w.pt}
                <div className="text-sm italic text-ink/55">{w.example}</div>
              </div>
            ))}
          </section>
        )}
      </div>
    </Shell>
  );
}
