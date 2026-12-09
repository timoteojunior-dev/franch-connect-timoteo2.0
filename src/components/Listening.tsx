import { useState } from "react";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    audio: "Bonjour, je m'appelle Paulo. J'habite à Maputo.",
    q: "Onde mora o Paulo?",
    options: ["Beira", "Maputo", "Tete"],
    answer: 1,
  },
  {
    audio: "J'ai dix-huit ans et je suis étudiante.",
    q: "Quantos anos tem?",
    options: ["16", "18", "20"],
    answer: 1,
  },
  {
    audio: "Le cours de français commence à huit heures.",
    q: "A que horas começa a aula?",
    options: ["7h", "8h", "9h"],
    answer: 1,
  },
];

function speak(t: string, rate = 0.9) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "fr-FR";
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

export function Listening({
  onAnswer,
  onDone,
}: {
  onAnswer?: (ok: boolean) => void;
  onDone?: () => void;
}) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const it = ITEMS[i]!;
  if (done)
    return (
      <div className="surface p-6 text-center font-display text-xl">
        Très bien ! Ouvido treinado.
      </div>
    );
  return (
    <div className="surface p-6">
      <div className="text-xs text-muted-foreground">
        Áudio {i + 1}/{ITEMS.length}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-primary" onClick={() => speak(it.audio)}>
          ▶ Ouvir
        </button>
        <button
          className="rounded-full px-4 py-2 text-sm ring-1 ring-line hover:bg-secondary"
          onClick={() => speak(it.audio, 0.6)}
        >
          🐢 Devagar
        </button>
        <button
          className="rounded-full px-4 py-2 text-sm ring-1 ring-line hover:bg-secondary"
          onClick={() => setShow(!show)}
        >
          {show ? "Esconder" : "Ver"} transcrição
        </button>
      </div>
      {show && <p className="mt-3 rounded-lg bg-secondary p-3 text-sm italic">{it.audio}</p>}
      <p className="mt-4 font-medium">{it.q}</p>
      <div className="mt-3 space-y-2">
        {it.options.map((o, k) => (
          <button
            key={o}
            onClick={() => {
              if (pick === null) {
                setPick(k);
                onAnswer?.(k === it.answer);
              }
            }}
            className={cn(
              "w-full rounded-lg px-4 py-3 text-left text-sm ring-1 ring-line",
              pick !== null && k === it.answer && "bg-moss/10 ring-moss",
              pick === k && k !== it.answer && "bg-destructive/10 ring-destructive",
            )}
          >
            {o}
          </button>
        ))}
      </div>
      {pick !== null && (
        <button
          className="btn-primary mt-4"
          onClick={() => {
            if (i + 1 >= ITEMS.length) {
              setDone(true);
              onDone?.();
            } else {
              setI(i + 1);
              setPick(null);
              setShow(false);
            }
          }}
        >
          Continuar
        </button>
      )}
    </div>
  );
}
