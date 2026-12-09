import { createFileRoute } from "@tanstack/react-router";
import { FuturePage } from "@/components/FuturePage";
export const Route = createFileRoute("/_authenticated/premium")({
  head: () => ({
    meta: [
      { title: "Área Premium — Français+ Moçambique" },
      {
        name: "description",
        content: "Área Premium — área em preparação na Français+ Moçambique.",
      },
      { property: "og:title", content: "Área Premium — Français+" },
      {
        property: "og:description",
        content: "Área em preparação. Continua a aprender com as aulas disponíveis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <FuturePage
      title={"Área Premium"}
      category={"Mais possibilidades"}
      items={[
        "Conteúdos avançados",
        "Experiências de aprendizagem exclusivas",
        "Planos e preços ainda não definidos",
        "Sem cobranças disponíveis nesta fase",
      ]}
    />
  ),
});
