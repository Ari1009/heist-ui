import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ComponentType } from "react";

import { Colors } from "@/components/colors";
import { Copy } from "@/components/copy";
import {
  AccordionDemo,
  BadgeDemo,
  ButtonDemo,
  CardDemo,
  ChatDemo,
  DialogDemo,
  FormDemo,
  ProgressDemo,
  RansomTextDemo,
  SelectDemo,
  SlantMenuDemo,
  StatChartDemo,
  TabsDemo,
  ToastDemo,
  WipeDemo,
} from "@/components/demos";
import {
  CalendarStripDemo,
  CarouselDemo,
  CommandPaletteDemo,
  CommandWheelDemo,
  CutInDemo,
  DataTableDemo,
  DialogueDemo,
  NavbarDemo,
  ResultsDemo,
  TimelineDemo,
} from "@/components/more-demos";
import { Button } from "@/registry/heist/button";
import { Hero } from "@/components/hero";
import { cn } from "@/lib/utils";

const REPO = "Ari1009/heist-ui";

const links = [
  ["GitHub", `https://github.com/${REPO}`],
  ["Made by Arihant", "https://ari1009.vercel.app"],
];

const pieces: { name: string; title: string; text: string; Demo: ComponentType }[] = [
  {
    name: "button",
    title: "Button",
    text: "Three colors and three sizes. Also works as a link.",
    Demo: ButtonDemo,
  },
  {
    name: "slant-menu",
    title: "Slant menu",
    text: "A menu that takes up space on purpose. Try the arrow keys.",
    Demo: SlantMenuDemo,
  },
  {
    name: "ransom-text",
    title: "Ransom text",
    text: "Cut out letters for one big heading. Type your own.",
    Demo: RansomTextDemo,
  },
  {
    name: "card",
    title: "Card",
    text: "A cut out panel. The box is crooked, the text stays straight.",
    Demo: CardDemo,
  },
  {
    name: "cut-in",
    title: "Cut-in",
    text: "For the big moments. Press it.",
    Demo: CutInDemo,
  },
  {
    name: "chat",
    title: "Chat",
    text: "Bubbles with a tail, and dots while someone types. Send a message and wait.",
    Demo: ChatDemo,
  },
  {
    name: "stat-chart",
    title: "Stat chart",
    text: "Compares 3 to 8 numbers at a glance.",
    Demo: StatChartDemo,
  },
  {
    name: "dialogue",
    title: "Dialogue",
    text: "Talking like in a game. Pick an answer.",
    Demo: DialogueDemo,
  },
  {
    name: "select",
    title: "Select",
    text: "A list to pick one thing from.",
    Demo: SelectDemo,
  },
  {
    name: "form",
    title: "Form",
    text: "A text field, a slider and a switch. Each comes with its label.",
    Demo: FormDemo,
  },
  {
    name: "progress",
    title: "Progress",
    text: "A health bar, or an upload, if you want to be boring.",
    Demo: ProgressDemo,
  },
  {
    name: "toast",
    title: "Toast",
    text: "A short message that slides in and leaves by itself.",
    Demo: ToastDemo,
  },
  {
    name: "tabs",
    title: "Tabs",
    text: "Switch between a few views in the same spot.",
    Demo: TabsDemo,
  },
  {
    name: "accordion",
    title: "Accordion",
    text: "Questions that open to show the answer.",
    Demo: AccordionDemo,
  },
  {
    name: "command-wheel",
    title: "Command wheel",
    text: "Choices fan out around one button.",
    Demo: CommandWheelDemo,
  },
  {
    name: "calendar-strip",
    title: "Calendar",
    text: "Five days, and today is the loud one.",
    Demo: CalendarStripDemo,
  },
  {
    name: "carousel",
    title: "Carousel",
    text: "Swipe through, or use the arrows.",
    Demo: CarouselDemo,
  },
  {
    name: "command-palette",
    title: "Command palette",
    text: "Jump anywhere. Press Ctrl K, or Command K on a Mac.",
    Demo: CommandPaletteDemo,
  },
  {
    name: "navbar",
    title: "Navbar",
    text: "The top of every page.",
    Demo: NavbarDemo,
  },
  {
    name: "results",
    title: "Results",
    text: "The numbers count up, then the rank lands.",
    Demo: ResultsDemo,
  },
  {
    name: "timeline",
    title: "Timeline",
    text: "Steps in order, for a plan or your work history.",
    Demo: TimelineDemo,
  },
  {
    name: "data-table",
    title: "Data table",
    text: "Press a heading to sort. Rows become cards on phones.",
    Demo: DataTableDemo,
  },
  {
    name: "dialog",
    title: "Dialog",
    text: "For the moments that need a yes or a no.",
    Demo: DialogDemo,
  },
  {
    name: "wipe",
    title: "Wipe",
    text: "Slashes cover the screen while the page changes behind them.",
    Demo: WipeDemo,
  },
  {
    name: "badge",
    title: "Badge",
    text: "A small label for a status or a count.",
    Demo: BadgeDemo,
  },
];

const pages = [
  ["portfolio-page", "Portfolio", "/pages/portfolio", "Your name, work, skills and story. Fill in the words."],
  ["pause-menu", "Pause menu", "/pages/pause-menu", "The full screen menu from a game. Each item opens a panel."],
  ["login-page", "Login", "/pages/login", "Sign in and sign up, with clear error messages."],
];

type Tone = "paper" | "ink" | "accent";
const order: Tone[] = ["paper", "ink", "accent"];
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

function Code({ name }: { name: string }) {
  return (
    <details className="group mx-auto mt-12 max-w-6xl">
      <summary className="heist-focus w-fit cursor-pointer font-semibold underline decoration-2 underline-offset-4">
        <span className="group-open:hidden">Show the code</span>
        <span className="hidden group-open:inline">Hide the code</span>
      </summary>
      <p className="mt-4">
        When you add it, this is <code>components/heist/{name}.tsx</code> in your project. Change
        any line, or ask Claude to.
      </p>
      <pre
        tabIndex={0}
        className="heist-focus mt-5 max-h-[30rem] overflow-auto border-2 border-heist-paper bg-heist-ink p-5 font-mono text-[13px] leading-relaxed text-heist-paper"
      >
        <code>{readFileSync(join(process.cwd(), "registry/heist", `${name}.tsx`), "utf8")}</code>
      </pre>
    </details>
  );
}

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <div id="components" tabIndex={-1} className="outline-none">
          <Section tone="ink" flip aria-label="All components">
            <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-3 font-heist text-3xl uppercase sm:text-4xl">
              {[
                ...pieces,
                { name: "colors", title: "Color wheel" },
                { name: "pages", title: "Whole pages" },
              ].map(({ name, title }, index) => (
                <li key={name} className={index % 2 ? "rotate-2" : "-rotate-2"}>
                  <a
                    href={`#${name}`}
                    className="heist-focus inline-block px-2 py-1 hover:bg-heist-accent hover:text-heist-on-accent"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
          {pieces.map(({ name, title, text, Demo }, index) => (
            <Section key={name} id={name} tone={order[index % 3]} flip={index % 2 === 1} aria-labelledby={`${name}-title`}>
              <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] justify-items-start gap-5">
                  <h2
                    id={`${name}-title`}
                    className="-rotate-3 font-heist text-6xl leading-none uppercase sm:text-7xl"
                  >
                    {title}
                  </h2>
                  <p className="max-w-sm text-lg leading-relaxed">{text}</p>
                  <Copy text={`npx heist-ui add ${name}`} />
                </div>
                <div className="flex min-w-0 justify-start lg:justify-center">
                  <Demo />
                </div>
              </div>
              <Code name={name} />
            </Section>
          ))}
        </div>

        <Section id="pages" tabIndex={-1} tone="accent" flip aria-labelledby="pages-title">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-14">
            <div className="grid gap-5">
              <h2
                id="pages-title"
                className="-rotate-2 font-heist text-6xl leading-none uppercase sm:text-7xl"
              >
                Whole pages
              </h2>
              <p className="max-w-lg text-lg leading-relaxed">
                Three pages that are ready to fill in. Each brings every piece it needs.
              </p>
            </div>
            {pages.map(([name, title, href, text]) => (
              <article key={name} className="grid grid-cols-[minmax(0,1fr)] gap-5">
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <h3 className="font-heist text-4xl uppercase">{title}</h3>
                    <p className="text-lg">{text}</p>
                  </div>
                  <Button asChild variant="ink">
                    <a href={href}>
                      Open<span className="sr-only"> the {title} page</span>
                    </a>
                  </Button>
                </div>
                <iframe
                  src={href}
                  title={`${title} page`}
                  loading="lazy"
                  className="heist-focus h-[40rem] w-full border-6 border-heist-ink bg-heist-ink"
                />
                <Copy text={`npx heist-ui add ${name}`} />
              </article>
            ))}
          </div>
        </Section>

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
                <p className="font-semibold">1. Set up your project. This adds the skill too</p>
                <Copy text="npx heist-ui init" />
              </li>
              <li className="grid grid-cols-[minmax(0,1fr)] gap-3">
                <p className="font-semibold">2. Want it in every project? Type this in Claude Code</p>
                <Copy text={`/plugin install heist-ui --marketplace ${REPO}`} />
              </li>
              <li className="grid gap-3">
                <p className="font-semibold">3. Ask for something</p>
                <Copy text="Make a pause menu that looks like Persona 5" />
              </li>
            </ol>
          </div>
        </Section>

        <Section id="colors" tabIndex={-1} tone="paper" flip aria-labelledby="colors-title">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <div className="grid grid-cols-[minmax(0,1fr)] content-start justify-items-start gap-5">
              <h2
                id="colors-title"
                className="rotate-2 font-heist text-6xl leading-none uppercase sm:text-7xl"
              >
                Any color you want
              </h2>
              <p className="max-w-md text-lg leading-relaxed">
                Turn the wheel or type a color code, and the whole page follows. Text on the main
                color turns black or white by itself, so you can always read it.
              </p>
              <p className="max-w-md text-lg leading-relaxed">
                You can put the wheel in your own app too:
              </p>
              <Copy text="npx heist-ui add color-wheel" />
            </div>
            <Colors />
          </div>
          <Code name="color-wheel" />
        </Section>
      </main>

      <footer className="bg-heist-ink px-6 py-12 text-heist-paper sm:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl leading-relaxed">
            Inspired by the menus in Persona 5. A fan project with its own code and shapes, not
            connected to Atlus or Sega.
          </p>
          <div className="flex flex-wrap gap-6">
            <Button asChild>
              <a href="https://buymeacoffee.com/ari1009">Buy me a coffee</a>
            </Button>
            <Button asChild variant="paper">
              <a href="https://github.com/sponsors/Ari1009">Sponsor me</a>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 font-semibold">
            {links.map(([label, href]) => (
              <li key={href}>
                <a className="heist-focus underline underline-offset-4" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
