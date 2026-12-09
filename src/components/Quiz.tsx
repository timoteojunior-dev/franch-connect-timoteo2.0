import { useState } from "react";
import type { Exercise } from "@/content/curriculum";
import { cn } from "@/lib/utils";

export function Quiz({
  items,
  onAnswer,
  onDone,
}: {
  items: Exercise[];
  onAnswer?: (ok: boolean) => void;
  onDone?: (score: number) => void;
}) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = items[i]!;

  if (done) {
    return (
      <div className="surface p-6 text-center">
        <p className="font-display text-2xl font-semibold">
          {score === items.length ? "Parfait !" : "Bien joué !"}
        </p>
        <p className="mt-2 text-muted-foreground">
          {score} de {items.length} respostas certas
        </p>
      </div>
    );
  }

  const choose = (k: number) => {
    if (pick !== null) return;
    setPick(k);
    const ok = k === q.answer;
    if (ok) setScore((s) => s + 1);
    onAnswer?.(ok);
  };
  const next = () => {
    if (i + 1 >= items.length) {
      setDone(true);
      onDone?.(score);
      return;
    }
    setI(i + 1);
    setPick(null);
  };

  return (
    <div className="surface p-6">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Exercício {i + 1}/{items.length}
        </span>
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-moss transition-all"
            style={{ width: `${((i + (pick !== null ? 1 : 0)) / items.length) * 100}%` }}
          />
        </div>
      </div>
      <p className="mt-4 font-medium">{q.prompt}</p>
      <div className="mt-4 space-y-2" role="radiogroup">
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
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className={cn("text-sm", pick === q.answer ? "text-moss" : "text-destructive")}>
            {pick === q.answer ? "✓ Correcto." : "✗ Não exactamente."} {q.explain}
          </p>
          <button className="btn-primary" onClick={next}>
            {i + 1 >= items.length ? "Ver resultado" : "Continuar"}
          </button>
        </div>
      )}
    </div>
  );
}
