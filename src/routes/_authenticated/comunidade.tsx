import { createFileRoute } from "@tanstack/react-router";
import { FuturePage } from "@/components/FuturePage";
export const Route = createFileRoute("/_authenticated/comunidade")({
  head: () => ({
    meta: [
      { title: "Comunidade — Français+ Moçambique" },
      { name: "description", content: "Comunidade — área em preparação na Français+ Moçambique." },
      { property: "og:title", content: "Comunidade — Français+" },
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
      title={"Comunidade"}
      category={"Ensemble"}
      items={[
        "Grupos de estudo",
        "Fórum e mensagens",
        "Desafios entre estudantes",
        "Partilha de conquistas",
      ]}
    />
  ),
});
