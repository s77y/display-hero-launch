import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/start")({
  head: () => ({
    meta: [
      { title: "Get Started — RainLoot" },
      { name: "description", content: "Get started with RainLoot." },
      { property: "og:title", content: "Get Started — RainLoot" },
      { property: "og:description", content: "Get started with RainLoot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <main className="min-h-screen bg-background" />,
});
