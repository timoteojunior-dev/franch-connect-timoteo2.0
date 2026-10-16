import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import hero from "@/assets/hero-students.jpg";

export const Route = createFileRoute("/_authenticated/")({
  head: () => ({
    meta: [
      { title: "Français+ Moçambique — Aprende francês do A1 ao C2" },
      { name: "description", content: "Plataforma de francês para estudantes moçambicanos: teste de nível, aulas, gramática, vocabulário, leitura e preparação de exames." },
      { property: "og:title", content: "Français+ Moçambique — O teu francês começa aqui" },
      { property: "og:description", content: "Aprende, pratica e prepara-te para os teus desafios académicos e profissionais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const shortcuts = [
  { to: "/aprender", icon: "📚", t: "Aprender francês", d: "Aulas guiadas por nível", tone: "moss" },
  { to: "/praticar", icon: "✏️", t: "Resolver exercícios", d: "Gramática e vocabulário", tone: "terra" },
  { to: "/exames", icon: "🎯", t: "Preparar exame", d: "DELF, DALF e nacionais", tone: "moss" },
  { to: "/praticar", icon: "🎧", t: "Praticar listening", d: "Áudios por nível CEFR", tone: "terra" },
  { to: "/praticar", icon: "💬", t: "Praticar conversação", d: "Situações do dia-a-dia", tone: "moss" },
  { to: "/gramatica", icon: "📖", t: "Estudar gramática", d: "Explicações em português", tone: "terra" },
  { to: "/vocabulario", icon: "🔤", t: "Aprender vocabulário", d: "Palavras com contexto", tone: "moss" },
  { to: "/exames", icon: "📋", t: "Procurar exames", d: "Documentos e recursos", tone: "terra" },
] as const;

const counters = [
  { end: 6, label: "Níveis CEFR", suffix: "" },
  { end: 120, label: "Exercícios", suffix: "+" },
  { end: 200, label: "Palavras", suffix: "+" },
  { end: 4, label: "Módulos A1", suffix: "" },
];

function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        let start = 0;
        const step = Math.max(1, Math.floor(end / 30));
        const id = setInterval(() => {
          start = Math.min(start + step, end);
          setVal(start);
          if (start >= end) clearInterval(id);
        }, 32);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return <div ref={ref} className="font-display text-3xl font-bold sm:text-4xl">{val}{suffix}</div>;
}

const coming = [
  { icon: "🤖", t: "Professeur IA", d: "Tutor inteligente que responde às tuas dúvidas", phase: "Fase 3" },
  { icon: "🇫🇷", t: "Culture française", d: "Gastronomia, cinema, música e curiosidades", phase: "Fase 2" },
  { icon: "👥", t: "Communauté", d: "Fórum, ranking e desafios entre estudantes", phase: "Fase 4" },
  { icon: "📰", t: "Blog", d: "Dicas, artigos e novidades em francês", phase: "Fase 4" },
  { icon: "🏅", t: "Certificados", d: "Certificados internos de conclusão de nível", phase: "Fase 4" },
  { icon: "⭐", t: "Área Premium", d: "Conteúdos exclusivos e funcionalidades avançadas", phase: "Fase 4" },
];

function Home() {
  return (
    <Shell>
      {/* Hero */}
      <header className="grid items-center gap-10 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
        <div className="animate-slide-up">
          <span className="eyebrow inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-terracotta animate-pulse-glow" />A1 · A2 · B1 · B2 · C1 · C2
          </span>
          <h1 className="mt-6 max-w-[16ch] font-display text-4xl font-bold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]">
            O teu francês{" "}<span className="text-gradient-mosaic">começa aqui.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-pretty text-ink/60 leading-relaxed text-lg">
            Aprende, pratica e prepara-te para os teus desafios académicos e profissionais — com conteúdo pensado para estudantes moçambicanos.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/aprender" className="btn-primary text-base px-6 py-3">Começar agora</Link>
            <Link to="/teste-de-nivel" className="btn-ghost text-base px-6 py-3">Fazer teste de nível</Link>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-ink/50">
            <span><span className="font-semibold text-ink">6 níveis</span> CEFR</span>
            <span className="h-4 w-px bg-line" />
            <span><span className="font-semibold text-ink">Secundário</span> ao superior</span>
          </div>
        </div>
        <div className="relative animate-scale-in stagger-2">
          <div className="aspect-[5/4] overflow-hidden rounded-2xl border-b-[6px] border-b-terracotta bg-line/40 shadow-[var(--shadow-elevated)]">
            <img src={hero} alt="Estudantes moçambicanos a estudar francês juntos" width={1200} height={960} className="h-full w-full object-cover" />
          </div>
          <div className="glass absolute -bottom-5 left-4 right-12 flex items-center gap-4 p-4 animate-slide-up stagger-4">
            <div className="flex-1">
              <div className="text-xs text-ink/60">Percurso A1 · Débutant</div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-line"><div className="h-full w-[35%] rounded-full bg-moss" /></div>
            </div>
            <span className="text-xs font-semibold text-moss">Módulo 1</span>
          </div>
        </div>
      </header>

      {/* Shortcuts */}
      <section className="py-16 lg:py-20">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">O que queres fazer hoje?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map((s, i) => (
            <Link key={s.t} to={s.to}
              className={`surface group p-5 animate-slide-up stagger-${i + 1} ${s.tone === "moss" ? "card-glow-moss border-t-4 border-t-primary" : "card-glow-terra border-t-4 border-t-terracotta"}`}>
              <div className={`grid size-10 place-items-center rounded-xl text-lg ${s.tone === "moss" ? "bg-moss/10" : "bg-terracotta/10"}`}>
                {s.icon}
              </div>
              <div className="mt-4 font-semibold">{s.t}</div>
              <div className="mt-1 text-sm text-ink/50">{s.d}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Counters */}
      <section className="rounded-2xl bg-primary/[0.04] p-8 sm:p-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {counters.map((c) => (
            <div key={c.label} className="text-center">
              <AnimatedCounter end={c.end} suffix={c.suffix} />
              <div className="mt-1 text-sm text-ink/50">{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="my-16 h-px bg-line lg:my-20" />

      {/* Level test CTA */}
      <section className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
        <div className="animate-slide-up">
          <div className="eyebrow">Quel est ton niveau ?</div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">Descobre por onde começar.</h2>
          <p className="mt-4 text-ink/60 leading-relaxed">O ano escolar não define o teu nível. Em 5 minutos, o teste avalia gramática, vocabulário e leitura e recomenda o teu percurso.</p>
          <Link to="/teste-de-nivel" className="btn-primary mt-6">Fazer teste de nível</Link>
        </div>
        <div className="surface p-6">
          <div className="space-y-3">
            {["A1 — Débutant", "A2 — Élémentaire", "B1 — Intermédiaire", "B2 — Intermédiaire avancé", "C1 — Avancé", "C2 — Maîtrise"].map((l, i) => (
              <div key={l} className="flex items-center gap-3">
                <span className={`w-6 text-xs font-bold ${i === 0 ? "text-moss" : "text-ink/35"}`}>{l.slice(0, 2)}</span>
                <div className="h-1.5 flex-1 rounded-full bg-line"><div className="h-full rounded-full bg-moss transition-all" style={{ width: `${Math.max(0, 100 - i * 20)}%`, opacity: 1 - i * 0.15 }} /></div>
                <span className="w-40 text-right text-xs text-ink/45">{l.slice(5)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="my-16 h-px bg-line lg:my-20" />

      {/* Coming soon */}
      <section>
        <div className="text-center">
          <div className="eyebrow">En construction</div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">O que vem a seguir</h2>
          <p className="mt-3 text-ink/50">Estamos a construir um ecossistema completo de aprendizagem.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coming.map((c) => (
            <div key={c.t} className="surface p-6 opacity-90">
              <div className="text-2xl">{c.icon}</div>
              <div className="mt-3 font-semibold">{c.t}</div>
              <div className="mt-1 text-sm text-ink/50">{c.d}</div>
              <span className="mt-3 inline-block rounded-full bg-terracotta/10 px-3 py-1 text-xs font-semibold text-terracotta">{c.phase}</span>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
