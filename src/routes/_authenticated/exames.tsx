import { createFileRoute } from "@tanstack/react-router";
import { Shell, PageHead, Soon } from "@/components/Shell";

export const Route = createFileRoute("/_authenticated/exames")({
  head: () => ({
    meta: [
      { title: "Exames & Admissão — Français+ Moçambique" },
      {
        name: "description",
        content:
          "Exames nacionais, exames de admissão, DELF/DALF e recursos úteis para estudantes de francês.",
      },
      { property: "og:title", content: "Exames & Admissão — Français+" },
      { property: "og:description", content: "Centro de exames e recursos de francês." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Exams,
});

const links = [
  {
    t: "France Éducation International — DELF/DALF",
    u: "https://www.france-education-international.fr/",
    c: "DELF/DALF",
  },
  { t: "TV5MONDE — Apprendre le français", u: "https://apprendre.tv5monde.com/", c: "Francês" },
  { t: "RFI — Le français facile", u: "https://francaisfacile.rfi.fr/", c: "Francês" },
  {
    t: "Ministério da Educação e Desenvolvimento Humano",
    u: "https://www.mined.gov.mz/",
    c: "Instituições oficiais",
  },
];

function Exams() {
  return (
    <Shell>
      <PageHead eyebrow="Exames & Admissão" title="Prepara-te para o que importa.">
        Priorizamos sempre fontes oficiais. A Français+ não é uma instituição certificadora.
      </PageHead>
      <div className="grid gap-3 sm:grid-cols-2">
        <Soon title="📝 Exames Nacionais" phase="Fase 2" />
        <Soon title="🎓 Exames de Admissão" phase="Fase 2" />
        <Soon title="🎯 Simulateur d'examen" phase="Fase 2" />
        <Soon title="🇫🇷 Préparation DELF & DALF" phase="Fase 4" />
      </div>
      <h2 className="mt-12 font-display text-2xl font-semibold">🔗 Recursos úteis</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <a
            key={l.u}
            href={l.u}
            target="_blank"
            rel="noopener noreferrer"
            className="surface card-hover p-5"
          >
            <div className="inline-block rounded-md bg-terracotta/10 px-2 py-1 text-xs text-terracotta">
              {l.c}
            </div>
            <div className="mt-1 font-medium">{l.t} ↗</div>
            <div className="text-xs text-ink/50">{new URL(l.u).hostname}</div>
          </a>
        ))}
      </div>
    </Shell>
  );
}
