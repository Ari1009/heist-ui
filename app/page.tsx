import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ComponentType } from "react";

import { Colors } from "@/components/colors";
import { Copy } from "@/components/copy";
import {
  ButtonDemo,
  ChatDemo,
  DialogDemo,
  FormDemo,
  RansomTextDemo,
  SlantMenuDemo,
  StatChartDemo,
  TabsDemo,
  WipeDemo,
} from "@/components/demos";
import { Hero } from "@/components/hero";
import { cn } from "@/lib/utils";

const REPO = "Ari1009/heist-ui";

const pieces: { name: string; title: string; text: string; tone: Tone; Demo: ComponentType }[] = [
  {
    name: "button",
    title: "Button",
    text: "Three colors and three sizes. Also works as a link.",
    tone: "paper",
    Demo: ButtonDemo,
  },
  {
    name: "slant-menu",
    title: "Slant menu",
    text: "A menu that takes up space on purpose. Try the arrow keys.",
    tone: "ink",
    Demo: SlantMenuDemo,
  },
  {
    name: "ransom-text",
    title: "Ransom text",
    text: "Cut out letters for one big heading. Type your own.",
    tone: "accent",
    Demo: RansomTextDemo,
  },
  {
    name: "dialog",
    title: "Dialog",
    text: "For the moments that need a yes or a no.",
    tone: "paper",
    Demo: DialogDemo,
  },
  {
    name: "chat",
    title: "Chat",
    text: "Bubbles with a tail, and dots while someone types. Send a message and wait.",
    tone: "accent",
    Demo: ChatDemo,
  },
  {
    name: "stat-chart",
    title: "Stat chart",
    text: "Compares 3 to 8 numbers at a glance.",
    tone: "ink",
    Demo: StatChartDemo,
  },
  {
    name: "tabs",
    title: "Tabs",
    text: "Switch between a few views in the same spot.",
    tone: "paper",
    Demo: TabsDemo,
  },
  {
    name: "form",
    title: "Form",
    text: "A text field, a slider and a switch. Each comes with its label.",
    tone: "ink",
    Demo: FormDemo,
  },
  {
    name: "wipe",
    title: "Wipe",
    text: "Slashes cover the screen while the page changes behind them.",
    tone: "accent",
    Demo: WipeDemo,
  },
];

type Tone = "paper" | "ink" | "accent";
const tones: Record<Tone, string> = {
  paper: "bg-heist-paper text-heist-ink",
  ink: "bg-heist-ink text-heist-paper",
  accent: "bg-heist-accent text-heist-on-accent",
};

// Each section overlaps the one above, so the slanted edge shows that color.
function Section({
  tone,
  flip,
  className,
  ...props
}: React.ComponentProps<"section"> & { tone: Tone; flip?: boolean }) {
  return (
    <section
      className={cn(
        "relative -mt-[6vw] overflow-x-clip px-6 pt-[calc(6vw+4rem)] pb-[calc(6vw+4rem)] outline-none sm:px-12",
        flip
          ? "[clip-path:polygon(0_6vw,100%_0,100%_100%,0_100%)]"
          : "[clip-path:polygon(0_0,100%_6vw,100%_100%,0_100%)]",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <div id="components" tabIndex={-1} className="outline-none">
          {pieces.map(({ name, title, text, tone, Demo }, index) => (
            <Section key={name} id={name} tone={tone} flip={index % 2 === 0} aria-labelledby={`${name}-title`}>
              <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] justify-items-start gap-5">
                  <h2
                    id={`${name}-title`}
                    className="-rotate-3 font-heist text-6xl leading-none uppercase sm:text-7xl"
                  >
                    {title}
                  </h2>
                  <p className="max-w-sm text-lg leading-relaxed">{text}</p>
                  <Copy text={`npx shadcn@latest add ${REPO}/${name}`} />
                </div>
                <div className="flex min-w-0 justify-start lg:justify-center">
                  <Demo />
                </div>
              </div>
              <details className="group mx-auto mt-12 max-w-6xl">
                <summary className="heist-focus w-fit cursor-pointer font-semibold underline decoration-2 underline-offset-4">
                  <span className="group-open:hidden">Show the code</span>
                  <span className="hidden group-open:inline">Hide the code</span>
                </summary>
                <pre
                  tabIndex={0}
                  className="heist-focus mt-5 max-h-[30rem] overflow-auto border-2 border-heist-paper bg-heist-ink p-5 font-mono text-[13px] leading-relaxed text-heist-paper"
                >
                  <code>
                    {readFileSync(join(process.cwd(), "registry/heist", `${name}.tsx`), "utf8")}
                  </code>
                </pre>
              </details>
            </Section>
          ))}
        </div>

        <Section id="claude" tabIndex={-1} tone="ink" aria-labelledby="claude-title">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="grid content-start gap-6">
              <h2
                id="claude-title"
                className="w-fit -rotate-3 bg-heist-accent px-5 py-3 font-heist text-5xl leading-none text-heist-on-accent uppercase sm:text-7xl"
              >
                Let Claude build it
              </h2>
              <p className="max-w-lg text-lg leading-relaxed">
                Ask an AI for this style and you usually get a red page with crooked boxes. The
                skill tells Claude Code which components exist, what to tilt, what to leave
                straight, and what to check before it says it&apos;s done.
              </p>
            </div>
            <ol className="grid grid-cols-[minmax(0,1fr)] content-start gap-8 text-lg">
              <li className="grid grid-cols-[minmax(0,1fr)] gap-3">
                <p className="font-semibold">1. Set up shadcn, if your project doesn&apos;t have it</p>
                <Copy text="npx shadcn@latest init" />
              </li>
              <li className="grid grid-cols-[minmax(0,1fr)] gap-3">
                <p className="font-semibold">2. Add the skill</p>
                <Copy text={`npx shadcn@latest add ${REPO}/skill`} />
              </li>
              <li className="grid gap-3">
                <p className="font-semibold">3. Ask for something</p>
                <Copy text="Make my settings page in the Heist UI style" />
              </li>
            </ol>
          </div>
        </Section>

        <Section id="colors" tabIndex={-1} tone="paper" flip aria-labelledby="colors-title">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="grid gap-5">
              <h2
                id="colors-title"
                className="rotate-2 font-heist text-6xl leading-none uppercase sm:text-7xl"
              >
                Not just red
              </h2>
              <p className="max-w-md text-lg leading-relaxed">
                Change two lines of CSS and everything follows. Pick one and scroll back up.
              </p>
            </div>
            <Colors />
          </div>
        </Section>
      </main>

      <footer className="bg-heist-ink px-6 py-12 text-heist-paper sm:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl leading-relaxed">
            Inspired by the menus in Persona 5. A fan project with its own code and shapes, not
            connected to Atlus or Sega.
          </p>
          <p className="flex gap-6 font-semibold">
            <a className="heist-focus underline underline-offset-4" href={`https://github.com/${REPO}`}>
              GitHub
            </a>
            <a className="heist-focus underline underline-offset-4" href="https://ari1009.vercel.app">
              Made by Arihant
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
