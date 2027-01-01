import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Badge } from "./badge";
import { Button } from "./button";
import { Card, CardTitle } from "./card";
import { Carousel } from "./carousel";
import { Navbar } from "./navbar";
import { RansomText } from "./ransom-text";
import { StatChart, type Stat } from "./stat-chart";
import { Timeline, TimelineItem } from "./timeline";

export interface PortfolioProject {
  title: string;
  text: string;
  href?: string;
  tags?: string[];
}

export interface PortfolioJob {
  title: string;
  date: string;
  text?: string;
  current?: boolean;
}

export interface PortfolioPageProps {
  /** Short works best, since it's huge. */
  name: string;
  role: string;
  intro: ReactNode;
  /** A photo or drawing. */
  picture?: ReactNode;
  projects: PortfolioProject[];
  /** What you're good at, 3 to 8 of them. */
  skills: Stat[];
  jobs: PortfolioJob[];
  email: string;
  links?: { label: string; href: string }[];
}

const tones = {
  ink: ["text-heist-paper", "bg-heist-ink"],
  paper: ["text-heist-ink", "bg-heist-paper"],
  accent: ["text-heist-on-accent", "bg-heist-accent"],
};

// The color sits behind the content, pulled up under the section above, so the
// slanted edge never cuts off a focus ring.
function Section({
  tone,
  flip,
  className,
  children,
  ...props
}: ComponentProps<"section"> & { tone: keyof typeof tones; flip?: boolean }) {
  const [text, background] = tones[tone];
  return (
    <section
      className={cn(
        "relative isolate -mt-16 overflow-x-clip px-6 pt-32 pb-32 sm:px-12",
        text,
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10",
          background,
          flip
            ? "[clip-path:polygon(0_4rem,100%_0,100%_100%,0_100%)]"
            : "[clip-path:polygon(0_0,100%_4rem,100%_100%,0_100%)]",
        )}
      />
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

const heading = "w-fit font-heist text-5xl leading-none uppercase sm:text-7xl";

export function PortfolioPage({
  name,
  role,
  intro,
  picture,
  projects,
  skills,
  jobs,
  email,
  links = [],
}: PortfolioPageProps) {
  return (
    <div id="top" className="bg-heist-ink">
      <Navbar
        className="z-10"
        brand={name}
        brandHref="#top"
        items={[
          { label: "Work", href: "#work" },
          { label: "Skills", href: "#skills" },
          { label: "Story", href: "#story" },
          { label: "Contact", href: "#contact" },
        ]}
      />
      <main>
        <section className="relative isolate -mt-6 overflow-clip bg-heist-accent px-6 pt-24 pb-36 text-heist-on-accent sm:px-12">
          <div
            aria-hidden="true"
            className="heist-halftone absolute inset-0 -z-10 text-heist-ink/20 [mask-image:linear-gradient(200deg,black,transparent_60%)]"
          />
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-7">
              <RansomText
                as="h1"
                animate
                seed={4}
                className="text-[clamp(3.25rem,15vw,7.5rem)] lg:text-[clamp(5rem,10vw,8.5rem)]"
              >
                {name}
              </RansomText>
              <p className="-rotate-2 bg-heist-ink px-5 py-2 font-heist text-2xl text-heist-paper uppercase sm:text-3xl">
                {role}
              </p>
              <div className="max-w-lg text-lg leading-relaxed">{intro}</div>
              <div className="flex flex-wrap gap-6">
                <Button asChild size="lg" variant="ink" className="after:bg-heist-paper">
                  <a href="#work">See my work</a>
                </Button>
                <Button asChild size="lg" variant="paper">
                  <a href={`mailto:${email}`}>Say hello</a>
                </Button>
              </div>
            </div>
            {picture && (
              <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-sm rotate-3 border-8 border-heist-ink text-heist-ink before:absolute before:-inset-2 before:-z-10 before:translate-x-5 before:translate-y-5 before:bg-heist-ink">
                <div className="size-full overflow-hidden bg-heist-paper [&_img]:size-full [&_img]:object-cover [&_svg]:size-full">
                  {picture}
                </div>
              </div>
            )}
          </div>
        </section>

        <Section tone="ink" flip id="work" aria-labelledby="work-title">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <h2 id="work-title" className={cn(heading, "-rotate-3")}>
              Work
            </h2>
            <Carousel label="Projects">
              {projects.map((project, index) => (
                <Card key={project.title} tone={index % 2 ? "accent" : "paper"}>
                  <CardTitle>{project.title}</CardTitle>
                  <p className="leading-relaxed">{project.text}</p>
                  {project.tags && (
                    <ul className="flex flex-wrap gap-2 self-end pt-2">
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Badge tone="ink">{tag}</Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                  {project.href && (
                    <a
                      href={project.href}
                      className="heist-focus w-fit self-end font-semibold underline decoration-2 underline-offset-4"
                    >
                      Open<span className="sr-only"> {project.title}</span>
                    </a>
                  )}
                </Card>
              ))}
            </Carousel>
          </div>
        </Section>

        <Section tone="paper" id="skills" aria-labelledby="skills-title">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2">
            <h2 id="skills-title" className={cn(heading, "rotate-2")}>
              What I&apos;m good at
            </h2>
            <StatChart title="Skills" stats={skills} className="mx-auto px-4" />
          </div>
        </Section>

        <Section tone="accent" flip id="story" aria-labelledby="story-title">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2">
            <h2 id="story-title" className={cn(heading, "-rotate-2")}>
              So far
            </h2>
            <Timeline>
              {jobs.map((job) => (
                <TimelineItem
                  key={`${job.title} ${job.date}`}
                  title={job.title}
                  date={job.date}
                  current={job.current}
                >
                  {job.text}
                </TimelineItem>
              ))}
            </Timeline>
          </div>
        </Section>

        <Section tone="ink" id="contact" aria-labelledby="contact-title" className="pb-20">
          <div className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-8">
            <h2 id="contact-title" className={cn(heading, "-rotate-2")}>
              Let&apos;s talk
            </h2>
            <Button asChild size="lg" className="max-w-full normal-case after:bg-heist-paper">
              <a href={`mailto:${email}`}>
                <span className="min-w-0 [overflow-wrap:anywhere]">{email}</span>
              </a>
            </Button>
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg font-semibold">
              {links.map((link) => (
                <li key={link.href}>
                  <a className="heist-focus underline underline-offset-4" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
    </div>
  );
}
