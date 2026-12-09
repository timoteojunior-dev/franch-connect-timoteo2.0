import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell, PageHead } from "@/components/Shell";
import { VOCAB } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";
import { dueSaved } from "@/lib/srs";
import { Button } from "@/components/ui/button";
import { Bookmark, Volume2, Check, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/vocabulario")({
  head: () => ({
    meta: [
      { title: "Vocabulaire — Vocabulário francês A1 · Français+" },
      {
        name: "description",
        content:
          "Vocabulário francês por temas com tradução, pronúncia e exemplos do contexto moçambicano.",
      },
      { property: "og:title", content: "Vocabulaire — palavras francesas com contexto" },
      { property: "og:description", content: "Família, escola, universidade, cidade e mais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Vocab,
});

function Vocab() {
  const cats = useMemo(() => ["Todas", ...new Set(VOCAB.map((v) => v.cat))], []);
  const [cat, setCat] = useState("Todas");
  const [q, setQ] = useState("");
  const { p, ready, toggleWord } = useProgress();
  const dueCount = ready ? dueSaved(p.savedWords, p.srs).length : 0;
  const list = VOCAB.filter(
    (v) =>
      (cat === "Todas" || v.cat === cat) && (v.fr + v.pt).toLowerCase().includes(q.toLowerCase()),
  );

  const speak = (t: string) => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "fr-FR";
    speechSynthesis.speak(u);
  };

  return (
    <Shell>
      <PageHead eyebrow="Vocabulaire" title="Palavras que vais mesmo usar.">
        Guarda palavras no teu caderno ({p.savedWords.length} guardadas).
      </PageHead>
      {p.savedWords.length > 0 && (
        <Link
          to="/revisao"
          className="surface card-hover mt-5 flex items-center justify-between gap-4 border-t-2 border-t-terracotta p-5"
        >
          <div className="flex items-center gap-3">
            <Layers className="size-5 shrink-0 text-terracotta" />
            <div>
              <div className="text-sm font-semibold">
                {dueCount > 0
                  ? `Tens ${dueCount} ${dueCount === 1 ? "palavra" : "palavras"} para rever hoje`
                  : "Caderno em dia — sem revisões pendentes"}
              </div>
              <div className="text-xs text-ink/50">
                Revisão espaçada: revê na altura certa para memorizar a longo prazo.
              </div>
            </div>
          </div>
          <span className="btn-primary shrink-0 py-2 text-sm">
            {dueCount > 0 ? "Rever agora" : "Ver revisão"}
          </span>
        </Link>
      )}
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Pesquisar em francês ou português…"
        aria-label="Pesquisar vocabulário"
        className="mt-5 w-full rounded-full bg-card px-5 py-3 text-sm ring-1 ring-line outline-none focus:ring-moss sm:max-w-md"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {cats.map((c) => (
          <Button
            variant="ghost"
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm ring-1 ring-line",
              cat === c
                ? "bg-moss text-primary-foreground ring-moss"
                : "bg-card hover:bg-secondary",
            )}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => {
          const saved = p.savedWords.includes(v.fr);
          return (
            <div
              key={v.fr}
              className="surface card-hover vocabulary-card group border-t-2 border-t-primary p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-lg font-semibold">{v.fr}</div>
                  <div className="text-sm text-ink/60">{v.pt}</div>
                </div>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-ink/60">
                  A1 · {v.cat}
                </span>
              </div>
              <p className="mt-3 text-sm italic text-ink/70">« {v.example} »</p>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Ouvir ${v.fr}`}
                  title={`Ouvir ${v.fr}`}
                  onClick={() => speak(v.fr)}
                  className="rounded-full px-3 py-1 text-xs text-moss ring-1 ring-moss/20 hover:bg-moss/10"
                >
                  <Volume2 />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={saved ? `Retirar ${v.fr} do caderno` : `Guardar ${v.fr}`}
                  title={saved ? "Retirar do caderno" : "Guardar no caderno"}
                  onClick={() => toggleWord(v.fr)}
                  aria-pressed={saved}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs ring-1",
                    saved
                      ? "bg-terracotta/10 text-terracotta ring-terracotta/30"
                      : "ring-line hover:bg-secondary",
                  )}
                >
                  {saved ? <Check /> : <Bookmark />}
                </Button>
              </div>
            </div>
          );
        })}
        {!list.length && <p className="text-ink/60">Nenhuma palavra encontrada.</p>}
      </div>
    </Shell>
  );
}
