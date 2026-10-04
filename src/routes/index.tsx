import { createFileRoute } from "@tanstack/react-router";
import { Invitation } from "@/components/invitation/Invitation";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Undangan Metatah — Anak Agung Arin Aprilianti" },
      {
        name: "description",
        content:
          "Undangan Upacara Manusa Yadnya Metatah Anak Agung Arin Aprilianti, 15 Oktober 2026 di Ubud.",
      },
      { property: "og:title", content: "Undangan Metatah — Anak Agung Arin Aprilianti" },
      {
        property: "og:description",
        content: "Mohon doa dan kehadiran Anda pada Upacara Manusa Yadnya Metatah kami.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Invitation />;
}
