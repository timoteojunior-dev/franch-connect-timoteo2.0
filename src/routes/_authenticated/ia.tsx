import { createFileRoute } from "@tanstack/react-router";
import { FuturePage } from "@/components/FuturePage";
export const Route = createFileRoute("/_authenticated/ia")({
  head: () => ({
    meta: [
      { title: "Professeur IA — Français+ Moçambique" },
      {
        name: "description",
        content: "Professeur IA — área em preparação na Français+ Moçambique.",
      },
      { property: "og:title", content: "Professeur IA — Français+" },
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
      title={"Professeur IA"}
      category={"Tutor de francês"}
      items={[
        "Dúvidas e explicações de gramática",
        "Correção de textos",
        "Conversação em francês",
        "Planos de estudo personalizados",
      ]}
    />
  ),
});
