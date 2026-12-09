import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, PageHead } from "@/components/Shell";
import { LEVEL_TEST, type LevelId } from "@/content/curriculum";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/teste-de-nivel")({
  head: () => ({
    meta: [
      { title: "Teste de nível de francês — Français+ Moçambique" },
      {
        name: "description",
        content:
          "Descobre o teu nível de francês (A1 a B2) em poucos minutos e recebe um percurso recomendado.",
      },
      { property: "og:title", content: "Quel est ton niveau de français ?" },
      {
        property: "og:description",
        content: "Teste diagnóstico gratuito de gramática, vocabulário e leitura.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LevelTest,
});

const ORDER: LevelId[] = ["A1", "A2", "B1", "B2"];

function LevelTest() {
  const { setLevel } = useProgress();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = answers.length === LEVEL_TEST.length;

  const answer = (k: number) => {
    const next = [...answers, k === LEVEL_TEST[i]!.answer];
    setAnswers(next);
    if (i + 1 < LEVEL_TEST.length) setI(i + 1);
    else setLevel(estimate(next));
  };

  if (done) {
    const lvl = estimate(answers);
    const bySkill: Record<string, [number, number]> = {};
    LEVEL_TEST.forEach((q, k) => {
      const s = (bySkill[q.skill] ??= [0, 0]);
      s[1]++;
      if (answers[k]) s[0]++;
    });
    const skills = Object.entries(bySkill).map(([s, [c, t]]) => ({
      s,
      pct: Math.round((c / t) * 100),
    }));
    const strong = skills.filter((x) => x.pct >= 60).map((x) => x.s);
    const weak = skills.filter((x) => x.pct < 60).map((x) => x.s);
    return (
      <Shell>
        <PageHead eyebrow="Resultado" title={`Niveau estimé : ${lvl}`}>
          Este resultado é uma estimativa para orientar o teu estudo — não é uma certificação
          oficial.
        </PageHead>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="surface p-6">
            <div className="text-sm text-ink/60">Competências</div>
            <div className="mt-4 space-y-3">
              {skills.map((x) => (
                <div key={x.s}>
                  <div className="flex justify-between text-sm">
                    <span>{x.s}</span>
                    <span className="text-ink/60">{x.pct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-line">
                    <div className="h-full rounded-full bg-moss" style={{ width: `${x.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="surface p-6">
            <p>
              <span className="font-medium">Pontos fortes:</span>{" "}
              {strong.join(", ") || "ainda em construção"}.
            </p>
            <p className="mt-2">
              <span className="font-medium">A reforçar:</span>{" "}
              {weak.join(", ") || "nada de urgente — continua assim"}.
            </p>
            <p className="mt-4 text-sm text-ink/60">
              Nota: a compreensão oral será avaliada numa próxima versão do teste.
            </p>
            <Link to="/aprender" className="btn-primary mt-6">
              Começar percurso {lvl}
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  const q = LEVEL_TEST[i]!;
  return (
    <Shell>
      <PageHead eyebrow="Teste de nível" title="Quel est ton niveau de français ?">
        {LEVEL_TEST.length} perguntas. Se não souberes, escolhe a que te parecer melhor.
      </PageHead>
      <div className="surface mx-auto max-w-2xl p-6">
        <div className="flex items-center justify-between text-xs text-ink/60">
          <span>
            {q.skill} · Pergunta {i + 1}/{LEVEL_TEST.length}
          </span>
          <div className="h-1.5 w-40 rounded-full bg-line">
            <div
              className="h-full rounded-full bg-moss transition-all"
              style={{ width: `${(i / LEVEL_TEST.length) * 100}%` }}
            />
          </div>
        </div>
        <p className="mt-5 font-display text-xl">{q.prompt}</p>
        <div className="mt-5 space-y-2">
          {q.options.map((o, k) => (
            <button
              key={k}
              onClick={() => answer(k)}
              className={cn(
                "w-full rounded-lg px-4 py-3 text-left text-sm ring-1 ring-line transition-colors hover:bg-secondary",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function estimate(ans: boolean[]): LevelId {
  let result: LevelId = "A1";
  for (const lvl of ORDER) {
    const idx = LEVEL_TEST.map((q, k) => (q.level === lvl ? k : -1)).filter((k) => k >= 0);
    const ok = idx.filter((k) => ans[k]).length;
    if (ok / idx.length >= 0.6) result = lvl;
    else break;
  }
  return result;
}
