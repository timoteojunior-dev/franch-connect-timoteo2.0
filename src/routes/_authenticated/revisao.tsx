import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Shell, PageHead } from "@/components/Shell";
import { VOCAB } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";
import { dueSaved, isDue } from "@/lib/srs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layers, RotateCcw, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/revisao")({
  head: () => ({
    meta: [
      { title: "Révision — Revisão espaçada de vocabulário · Français+" },
      {
        name: "description",
        content:
          "Revê as palavras guardadas exactamente na altura em que estás prestes a esquecê-las.",
      },
      { property: "og:title", content: "Révision — revisão espaçada de vocabulário" },
      {
        property: "og:description",
        content: "O sistema escolhe as palavras que precisas de rever hoje.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Review,
});

type Word = (typeof VOCAB)[number];
type QA = {
  fr: string;
  pt: string;
  example: string;
  dir: "fr-pt" | "pt-fr";
  options: string[];
  answer: number;
};

const shuffle = <T,>(a: T[]): T[] => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = x[i]!;
    x[i] = x[j]!;
    x[j] = t;
  }
  return x;
};

function makeQA(v: Word, pool: Word[], dir: "fr-pt" | "pt-fr"): QA {
  const field = dir === "fr-pt" ? "pt" : "fr";
  const seen = new Set([v[field]]);
  const distractors: string[] = [];
  for (const o of shuffle(pool.filter((w) => w.fr !== v.fr))) {
    if (distractors.length >= 3) break;
    if (!seen.has(o[field])) {
      seen.add(o[field]);
      distractors.push(o[field]);
    }
  }
  const options = shuffle([v[field], ...distractors]);
  return {
    fr: v.fr,
    pt: v.pt,
    example: v.example,
    dir,
    options,
    answer: options.indexOf(v[field]),
  };
}

const MAX_SESSION = 12;

function Review() {
  const { p, ready, reviewWord, toggleMission } = useProgress();
  const [mode, setMode] = useState<"intro" | "play" | "done">("intro");
  const [queue, setQueue] = useState<QA[]>([]);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const [openBook, setOpenBook] = useState(true);

  const due = useMemo(
    () => (ready ? dueSaved(p.savedWords, p.srs) : []),
    [ready, p.savedWords, p.srs],
  );
  const nextDue = useMemo(() => {
    const future = p.savedWords
      .map((fr) => p.srs[fr]?.due)
      .filter((d): d is string => !!d && d > new Date().toISOString().slice(0, 10))
      .sort();
    return future[0] ?? null;
  }, [p.savedWords, p.srs]);

  const begin = (all: boolean) => {
    const savedSet = new Set(p.savedWords);
    let words = all
      ? [...VOCAB]
      : VOCAB.filter((v) => savedSet.has(v.fr) && (!p.srs[v.fr] || isDue(p.srs[v.fr])));
    if (all) {
      const first = words.filter((v) => !p.srs[v.fr] || isDue(p.srs[v.fr]));
      const rest = words.filter((v) => p.srs[v.fr] && !isDue(p.srs[v.fr]));
      words = [...first, ...rest];
    }
    const qas = words
      .slice(0, MAX_SESSION)
      .map((v, idx) => makeQA(v, VOCAB, idx % 2 === 0 ? "fr-pt" : "pt-fr"));
    setQueue(qas);
    setI(0);
    setPick(null);
    setFirstTry({});
    setOpenBook(!all);
    setMode("play");
  };

  const q = queue[i];
  const choose = (k: number) => {
    if (pick !== null || !q) return;
    setPick(k);
    const ok = k === q.answer;
    reviewWord(q.fr, ok);
    setFirstTry((f) => (q.fr in f ? f : { ...f, [q.fr]: ok }));
    if (!ok) {
      const w = VOCAB.find((v) => v.fr === q.fr)!;
      // A word answered wrong comes back at the end of the session, in the
      // other direction, until it is answered correctly.
      setQueue((qq) => [...qq, makeQA(w, VOCAB, q.dir === "fr-pt" ? "pt-fr" : "fr-pt")]);
    }
  };

  const finish = () => {
    setMode("done");
    if (!p.mission["srs"]) toggleMission("srs");
    const total = Object.keys(firstTry).length;
    const first = Object.values(firstTry).filter(Boolean).length;
    toast.success(`Révision terminée ! ${first} de ${total} palavras de primeira. +XP`);
  };

  const next = () => {
    if (i + 1 >= queue.length) {
      finish();
      return;
    }
    setI(i + 1);
    setPick(null);
  };

  const speak = (t: string) => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "fr-FR";
    speechSynthesis.speak(u);
  };

  if (mode === "intro") {
    return (
      <Shell>
        <PageHead eyebrow="Révision" title="Reve na altura certa.">
          A revisão espaçada mostra cada palavra guardada justo antes de a esqueceres — é assim que
          o vocabulário fica na memória a longo prazo. Cada acerto afasta a próxima revisão; cada
          erro traz a palavra de volta amanhã.
        </PageHead>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="surface border-t-2 border-t-terracotta p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-terracotta">
              <Layers className="size-4" /> O meu caderno
            </div>
            {p.savedWords.length === 0 ? (
              <>
                <p className="mt-3 text-sm text-ink/60">
                  Ainda não guardaste palavras. Vai ao vocabulário, guarda as que queres aprender e
                  elas aparecem aqui.
                </p>
                <Link to="/vocabulario" className="btn-primary mt-5 inline-flex items-center gap-2">
                  Guardar palavras <ArrowRight className="size-4" />
                </Link>
              </>
            ) : (
              <>
                <p className="mt-3 font-display text-3xl font-bold">
                  {due.length}
                  <span className="text-base font-medium text-ink/50">
                    {" "}
                    de {p.savedWords.length} para rever hoje
                  </span>
                </p>
                <p className="mt-2 text-sm text-ink/55">
                  {due.length > 0
                    ? nextDue
                      ? `Depois disso, a próxima revisão é a ${nextDue}.`
                      : "Boa! O caderno está em dia por hoje."
                    : "Tudo revisto por hoje — as palavras voltam nos dias agendados."}
                </p>
                <Button
                  disabled={due.length === 0}
                  onClick={() => begin(false)}
                  className="btn-primary mt-5"
                >
                  Rever as minhas palavras
                  {due.length > 0 ? ` (${Math.min(due.length, MAX_SESSION)})` : ""}
                </Button>
              </>
            )}
          </div>
          <div className="surface border-t-2 border-t-moss p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-moss">
              <RotateCcw className="size-4" /> Prática livre
            </div>
            <p className="mt-3 text-sm text-ink/60">
              Uma ronda com {Math.min(VOCAB.length, MAX_SESSION)} palavras de todo o vocabulário A1,
              com ou sem caderno.
            </p>
            <button
              onClick={() => begin(true)}
              className="btn-ghost mt-5 ring-1 ring-moss/30 text-moss"
            >
              Praticar todas as palavras A1
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  if (mode === "done" || !q) {
    const total = Object.keys(firstTry).length;
    const first = Object.values(firstTry).filter(Boolean).length;
    return (
      <Shell>
        <div className="surface mx-auto max-w-xl p-8 text-center animate-scale-in">
          <p className="font-display text-2xl font-semibold">
            {first === total ? "Parfait !" : "Bien joué !"}
          </p>
          <p className="mt-2 text-sm text-ink/60">
            {first} de {total} palavras de primeira tentativa. As outras voltam amanhã — é assim que
            a memória fica forte.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/painel" className="btn-primary">
              Ver o meu painel
            </Link>
            <button onClick={() => setMode("intro")} className="btn-ghost ring-1 ring-line">
              Rever mais
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  const prompt = q.dir === "fr-pt" ? q.fr : q.pt;
  const correctText = q.dir === "fr-pt" ? q.pt : q.fr;

  return (
    <Shell>
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between text-xs text-ink/50">
          <span>
            {openBook ? "Caderno · " : "Prática livre · "}
            {i + 1}/{queue.length}
          </span>
          <div className="h-1.5 w-40 overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-moss transition-all"
              style={{ width: `${((i + (pick !== null ? 1 : 0)) / queue.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="surface mt-4 p-6 sm:p-8">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-ink/35">
              {q.dir === "fr-pt" ? "O que significa?" : "Como se diz em francês?"}
            </div>
            <p className="mt-4 font-display text-3xl font-bold tracking-tight">{prompt}</p>
            {q.dir === "fr-pt" && (
              <button
                onClick={() => speak(q.fr)}
                aria-label={`Ouvir ${q.fr}`}
                className="mx-auto mt-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-moss ring-1 ring-moss/20 hover:bg-moss/10"
              >
                <Volume2 className="size-3.5" /> Ouvir
              </button>
            )}
          </div>
          <div className="mt-6 space-y-2" role="radiogroup" aria-label="Respostas">
            {q.options.map((o, k) => (
              <button
                key={k}
                role="radio"
                aria-checked={pick === k}
                onClick={() => choose(k)}
                className={cn(
                  "w-full rounded-lg px-4 py-3 text-left text-sm ring-1 ring-line transition-colors",
                  pick === null && "hover:bg-secondary",
                  pick !== null && k === q.answer && "bg-moss/10 ring-moss",
                  pick === k && k !== q.answer && "bg-destructive/10 ring-destructive",
                )}
              >
                {o}
              </button>
            ))}
          </div>
          {pick !== null && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p
                className={cn(
                  "max-w-[36ch] text-sm",
                  pick === q.answer ? "text-moss" : "text-destructive",
                )}
              >
                {pick === q.answer ? (
                  "✓ Correcto."
                ) : (
                  <>
                    <span className="font-semibold">{correctText}</span> — volta ao fim da sessão.
                  </>
                )}
                <span className="text-ink/60"> « {q.example} »</span>
              </p>
              <button className="btn-primary shrink-0" onClick={next}>
                {i + 1 >= queue.length ? "Ver resultado" : "Continuar"}
              </button>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
