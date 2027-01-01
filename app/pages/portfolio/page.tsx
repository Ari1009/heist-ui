import type { Metadata } from "next";

import { Cat } from "@/components/cat";
import { PortfolioPage } from "@/registry/heist/portfolio-page";

export const metadata: Metadata = { title: "Portfolio page, Heist UI" };

export default function Page() {
  return (
    <PortfolioPage
      name="Mika Ray"
      role="I open doors"
      intro="I build small, fast apps, and I like the parts nobody sees. This is a made up person, so please don't call."
      picture={<Cat />}
      email="mika@example.com"
      links={[
        { label: "GitHub", href: "https://github.com/Ari1009/heist-ui" },
        { label: "Back to Heist UI", href: "/" },
      ]}
      projects={[
        {
          title: "Night bus",
          text: "Tells you when the last bus really comes, not when it should.",
          tags: ["React", "Maps"],
          href: "#work",
        },
        {
          title: "Lock box",
          text: "Share a password once, then it's gone.",
          tags: ["Go", "Postgres"],
          href: "#work",
        },
        {
          title: "Soup",
          text: "Type what's in your fridge. Get a soup.",
          tags: ["TypeScript"],
          href: "#work",
        },
      ]}
      skills={[
        { label: "Frontend", value: 88 },
        { label: "Backend", value: 74 },
        { label: "Design", value: 66 },
        { label: "Writing", value: 52 },
        { label: "Soup", value: 97 },
      ]}
      jobs={[
        {
          date: "2026 to now",
          title: "Developer, Night Bus",
          text: "Made it work with no signal.",
          current: true,
        },
        { date: "2024 to 2026", title: "Developer, Lock Box", text: "Wrote the part that forgets." },
        { date: "2023", title: "First job", text: "Fixed one bug. Made two." },
      ]}
    />
  );
}
