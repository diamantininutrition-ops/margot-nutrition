import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Margot Hubert — Diététicienne nutritionniste à Retonfey" },
      {
        name: "description",
        content:
          "Margot Hubert, diététicienne nutritionniste à Retonfey, près de Metz. Accompagnement bienveillant pour la perte de poids, les troubles du comportement alimentaire et les maladies chroniques.",
      },
    ],
  }),
  component: HomePage,
});
