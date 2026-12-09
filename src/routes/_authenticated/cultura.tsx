import { createFileRoute } from "@tanstack/react-router";
import { FuturePage } from "@/components/FuturePage";
export const Route = createFileRoute("/_authenticated/cultura")({
  head: () => ({
    meta: [
      { title: "Cultura francófona — Français+ Moçambique" },
      {
        name: "description",
        content: "Cultura francófona — área em preparação na Français+ Moçambique.",
      },
      { property: "og:title", content: "Cultura francófona — Français+" },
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
      title={"Cultura francófona"}
      category={"À descoberta"}
      items={[
        "Gastronomia e música",
        "Cinema e história",
        "Viagens e curiosidades",
        "Francês em África, Europa e Canadá",
      ]}
    />
  ),
});
