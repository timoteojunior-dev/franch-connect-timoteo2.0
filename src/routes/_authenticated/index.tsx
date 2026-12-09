import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import { A1_LESSONS, VOCAB, LEVELS, LEVEL_TEST, READINGS } from "@/content/curriculum";
import {
  ArrowUpRight,
  BookOpen,
  Headphones,
  MessagesSquare,
  GraduationCap,
  PencilLine,
  LibraryBig,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-students.jpg";

export const Route = createFileRoute("/_authenticated/")({
  head: () => ({
    meta: [
      { title: "Français+ Moçambique — Aprende francês do A1 ao C2" },
      {
        name: "description",
        content:
          "Plataforma de francês para estudantes moçambicanos: teste de nível, aulas, gramática, vocabulário, leitura e preparação de exames.",
      },
      { property: "og:title", content: "Français+ Moçambique — O teu francês começa aqui" },
      {
        property: "og:description",
        content: "Aprende, pratica e prepara-te para os teus desafios académicos e profissionais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const shortcuts = [
  {
    to: "/aprender",
    icon: BookOpen,
    t: "Aprender francês",
    d: "Aulas guiadas por nível",
    tone: "moss",
  },
  {
    to: "/praticar",
    icon: PencilLine,
    t: "Resolver exercícios",
    d: "Gramática e vocabulário",
    tone: "terra",
  },
  {
    to: "/exames",
    icon: GraduationCap,
    t: "Preparar exame",
    d: "DELF, DALF e nacionais",
    tone: "moss",
  },
  {
    to: "/praticar",
    icon: Headphones,
    t: "Praticar listening",
    d: "Áudios por nível CEFR",
    tone: "terra",
  },
  {
    to: "/praticar",
    icon: MessagesSquare,
    t: "Praticar conversação",
    d: "Situações do dia-a-dia",
    tone: "moss",
  },
  {
    to: "/gramatica",
    icon: BookOpen,
    t: "Estudar gramática",
    d: "Explicações em português",
    tone: "terra",
  },
  {
    to: "/vocabulario",
    icon: LibraryBig,
    t: "Aprender vocabulário",
    d: "Palavras com contexto",
    tone: "moss",
  },
  {
    to: "/exames",
    icon: GraduationCap,
    t: "Procurar exames",
    d: "Documentos e recursos",
    tone: "terra",
  },
] as const;

const counters = [
  { end: LEVELS.length, label: "Níveis CEFR", suffix: "" },
  {
    end:
      A1_LESSONS.reduce((n, l) => n + l.exercises.length, 0) +
      LEVEL_TEST.length +
      READINGS.reduce((n, r) => n + r.questions.length, 0),
    label: "Perguntas disponíveis",
    suffix: "",
  },
  { end: VOCAB.length, label: "Palavras disponíveis", suffix: "" },
  { end: A1_LESSONS.length, label: "Aulas A1", suffix: "" },
];

function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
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
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return (
    <div ref={ref} className="font-display text-3xl font-bold sm:text-4xl">
      {val}
      {suffix}
    </div>
  );
}

const coming = [
  {
    to: "/ia",
    icon: "🤖",
    t: "Professeur IA",
    d: "Tutor inteligente que responde às tuas dúvidas",
    phase: "Fase 3",
  },
  {
    to: "/cultura",
    icon: "🌍",
    t: "Culture française",
    d: "Gastronomia, cinema, música e curiosidades",
    phase: "Fase 2",
  },
  {
    to: "/comunidade",
    icon: "👥",
    t: "Communauté",
    d: "Fórum, ranking e desafios entre estudantes",
    phase: "Fase 4",
  },
  {
    to: "/blog",
    icon: "📰",
    t: "Blog",
    d: "Dicas, artigos e novidades em francês",
    phase: "Fase 4",
  },
  {
    to: "/certificados",
    icon: "🏅",
    t: "Certificados",
    d: "Certificados internos de conclusão de nível",
    phase: "Fase 4",
  },
  {
    to: "/premium",
    icon: "⭐",
    t: "Área Premium",
    d: "Conteúdos exclusivos e funcionalidades avançadas",
    phase: "Fase 4",
  },
] as const;

function Home() {
  return (
    <Shell>
      <header className="hero-photo relative -mx-5 isolate overflow-hidden px-6 py-12 sm:-mx-8 sm:px-10 lg:-mx-12 lg:px-12 lg:py-16">
        <img
          src={hero}
          alt="Estudantes moçambicanos a estudar francês juntos"
          width={1200}
          height={960}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 max-w-xl animate-slide-up">
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            <Sparkles className="size-4" /> Moçambique · O mundo francófono
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Français+ Moçambique
          </h1>
          <p className="mt-4 text-xl font-medium">O teu francês começa aqui.</p>
          <p className="mt-4 max-w-[42ch] leading-relaxed opacity-90">
            Aprende, pratica e prepara-te para os teus desafios académicos e profissionais.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/aprender">
                Continuar a aprender <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/teste-de-nivel">Fazer teste de nível</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Shortcuts */}
      <section className="py-16 lg:py-20">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          O que queres fazer hoje?
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map((s, i) => (
            <Link
              key={s.t}
              to={s.to}
              className={`surface group p-5 animate-slide-up stagger-${i + 1} ${s.tone === "moss" ? "card-glow-moss border-t-4 border-t-primary" : "card-glow-terra border-t-4 border-t-terracotta"}`}
            >
              <div
                className={`grid size-10 place-items-center rounded-xl text-lg ${s.tone === "moss" ? "bg-moss/10" : "bg-terracotta/10"}`}
              >
                <s.icon className="size-5" />
              </div>
              <div className="mt-4 font-semibold">{s.t}</div>
              <div className="mt-1 text-sm text-ink/50">{s.d}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Counters */}
      <section className="border-y border-line py-8 sm:py-12">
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
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Descobre por onde começar.
          </h2>
          <p className="mt-4 text-ink/60 leading-relaxed">
            O ano escolar não define o teu nível. Em 5 minutos, o teste avalia gramática,
            vocabulário e leitura e recomenda o teu percurso.
          </p>
          <Link to="/teste-de-nivel" className="btn-primary mt-6">
            Fazer teste de nível
          </Link>
        </div>
        <div className="surface p-6">
          <div className="space-y-3">
            {[
              "A1 — Débutant",
              "A2 — Élémentaire",
              "B1 — Intermédiaire",
              "B2 — Intermédiaire avancé",
              "C1 — Avancé",
              "C2 — Maîtrise",
            ].map((l, i) => (
              <div key={l} className="flex items-center gap-3">
                <span className={`w-6 text-xs font-bold ${i === 0 ? "text-moss" : "text-ink/35"}`}>
                  {l.slice(0, 2)}
                </span>
                <div className="h-1.5 flex-1 rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-moss transition-all"
                    style={{ width: i === 0 ? "100%" : "0%" }}
                  />
                </div>
                <span className="w-40 text-right text-xs text-ink/45">
                  {l.slice(5)}
                  {i > 0 && " · em breve"}
                </span>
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
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            O que vem a seguir
          </h2>
          <p className="mt-3 text-ink/50">
            Estamos a construir um ecossistema completo de aprendizagem.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coming.map((c) => (
            <Link key={c.t} to={c.to} className="surface card-hover p-6">
              <div className="text-2xl">{c.icon}</div>
              <div className="mt-3 font-semibold">{c.t}</div>
              <div className="mt-1 text-sm text-ink/50">{c.d}</div>
              <span className="mt-3 inline-block rounded-full bg-terracotta/10 px-3 py-1 text-xs font-semibold text-terracotta">
                Em breve · {c.phase}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}
