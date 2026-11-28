import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * O site de computador está fora do ar por enquanto: o produto é só o app de celular.
 * O código do site ficou guardado em src/components/site/SiteOficial.tsx.
 */
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lustra Car · Agende sua lavagem na AutoLava Studio" },
      { name: "description", content: "Escolha o pacote, reserve data e horário e acompanhe sua lavagem pelo celular." },
      { property: "og:title", content: "Lustra Car · Agende sua lavagem na AutoLava Studio" },
      { property: "og:description", content: "Escolha o pacote, reserve data e horário e acompanhe sua lavagem pelo celular." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/app", replace: true });
  },
});
