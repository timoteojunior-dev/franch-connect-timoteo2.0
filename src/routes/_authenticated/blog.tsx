import { createFileRoute } from "@tanstack/react-router";
import { FuturePage } from "@/components/FuturePage";
export const Route = createFileRoute("/_authenticated/blog")({
  head: () => ({
    meta: [
      { title: "Blog Français+ — Français+ Moçambique" },
      {
        name: "description",
        content: "Blog Français+ — área em preparação na Français+ Moçambique.",
      },
      { property: "og:title", content: "Blog Français+ — Français+" },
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
      title={"Blog Français+"}
      category={"Le journal"}
      items={[
        "Artigos de aprendizagem",
        "Dicas de estudo",
        "Cultura e língua francesa",
        "Novidades da plataforma",
      ]}
    />
  ),
});
