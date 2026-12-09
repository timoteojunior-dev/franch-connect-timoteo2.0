import { createFileRoute } from "@tanstack/react-router";
import { FuturePage } from "@/components/FuturePage";
export const Route = createFileRoute("/_authenticated/certificados")({
  head: () => ({
    meta: [
      { title: "Certificados — Français+ Moçambique" },
      {
        name: "description",
        content: "Certificados — área em preparação na Français+ Moçambique.",
      },
      { property: "og:title", content: "Certificados — Français+" },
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
      title={"Certificados"}
      category={"O teu percurso"}
      items={[
        "Certificados internos de conclusão",
        "Histórico de aprendizagem",
        "Conquistas por nível",
        "Não equivalem a certificações DELF ou DALF",
      ]}
    />
  ),
});
