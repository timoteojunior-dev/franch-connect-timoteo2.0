import { createFileRoute, Link } from "@tanstack/react-router";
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
  { to: "/aprender", icon: "Aa", t: "Aprender francês", d: "Aulas guiadas por nível", tone: "moss" },
  { to: "/praticar", icon: "✎", t: "Resolver exercícios", d: "Gramática e vocabulário", tone: "terra" },
  { to: "/exames", icon: "◎", t: "Preparar exame", d: "DELF, DALF e nacionais", tone: "moss" },
  { to: "/praticar", icon: "♪", t: "Praticar listening", d: "Áudios por nível CEFR", tone: "terra" },
  { to: "/praticar", icon: "◍", t: "Praticar conversação", d: "Situações do dia-a-dia", tone: "moss" },
  { to: "/gramatica", icon: "§", t: "Estudar gramática", d: "Explicações em português", tone: "terra" },
  { to: "/vocabulario", icon: "▤", t: "Aprender vocabulário", d: "Palavras com contexto", tone: "moss" },
  { to: "/exames", icon: "▦", t: "Procurar exames", d: "Documentos e recursos", tone: "terra" },
] as const;

function Home() {
  return (
    <Shell>
      <header className="grid items-center gap-10 pb-14 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-16">
        <div>
          <span className="eyebrow inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-terracotta" />A1 · A2 · B1 · B2 · C1 · C2
          </span>
          <h1 className="mt-5 max-w-[16ch] font-display text-4xl font-bold leading-[1.02] text-balance sm:text-5xl lg:text-[3.4rem]">O teu francês <span className="text-primary">começa aqui.</span></h1>
          <p className="mt-6 max-w-[46ch] text-pretty text-ink/70">Aprende, pratica e prepara-te para os teus desafios académicos e profissionais — com conteúdo pensado para estudantes moçambicanos.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/aprender" className="btn-primary">Começar agora</Link>
            <Link to="/teste-de-nivel" className="btn-ghost">Fazer teste de nível</Link>
          </div>
          <div className="mt-9 flex items-center gap-6 text-sm text-ink/60">
            <span><span className="font-medium text-ink">6 níveis</span> CEFR</span>
            <span className="h-4 w-px bg-line" />
            <span><span className="font-medium text-ink">Secundário</span> ao superior</span>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[5/4] overflow-hidden rounded-lg border-b-8 border-b-terracotta bg-line/40">
            <img src={hero} alt="Estudantes moçambicanos a estudar francês juntos" width={1200} height={960} className="h-full w-full object-cover" />
          </div>
          <div className="surface absolute -bottom-5 left-5 right-14 flex items-center gap-4 p-4">
            <div className="flex-1">
              <div className="text-xs text-ink/60">Percurso A1 · Débutant</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full w-[35%] rounded-full bg-moss" /></div>
            </div>
            <span className="text-xs font-medium text-moss">Módulo 1</span>
          </div>
        </div>
      </header>

      <section className="py-14 lg:py-20">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">O que queres fazer hoje?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map((s) => (
            <Link key={s.t} to={s.to} className={`surface group border-t-4 p-5 transition-all hover:-translate-y-0.5 hover:bg-card ${s.tone === "moss" ? "border-t-primary" : "border-t-terracotta"}`}>
              <div className={`grid size-9 place-items-center rounded-lg ${s.tone === "moss" ? "bg-moss/10 text-moss" : "bg-terracotta/10 text-terracotta"}`}>
                <span className="text-lg leading-none">{s.icon}</span>
              </div>
              <div className="mt-4 font-medium">{s.t}</div>
              <div className="mt-1 text-sm text-ink/55">{s.d}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="h-px bg-line" />

      <section className="grid gap-5 py-14 lg:grid-cols-[1fr_1.5fr] lg:py-20">
        <div>
          <div className="eyebrow">Quel est ton niveau ?</div>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Descobre por onde começar.</h2>
          <p className="mt-4 text-ink/70">O ano escolar não define o teu nível. Em 5 minutos, o teste avalia gramática, vocabulário e leitura e recomenda o teu percurso.</p>
          <Link to="/teste-de-nivel" className="btn-primary mt-6">Fazer teste de nível</Link>
        </div>
        <div className="surface p-6">
          <div className="space-y-3">
            {["A1 — Débutant", "A2 — Élémentaire", "B1 — Intermédiaire", "B2 — Intermédiaire avancé", "C1 — Avancé", "C2 — Maîtrise"].map((l, i) => (
              <div key={l} className="flex items-center gap-3">
                <span className={`w-6 text-xs font-semibold ${i === 0 ? "text-moss" : "text-ink/40"}`}>{l.slice(0, 2)}</span>
                <div className="h-1 flex-1 rounded-full bg-line"><div className="h-full rounded-full bg-moss" style={{ width: `${Math.max(0, 100 - i * 20)}%`, opacity: 1 - i * 0.15 }} /></div>
                <span className="w-40 text-right text-xs text-ink/50">{l.slice(5)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
