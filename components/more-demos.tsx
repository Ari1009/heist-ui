"use client";

import { useState } from "react";

import { Badge } from "@/registry/heist/badge";
import { Button } from "@/registry/heist/button";
import { CalendarStrip } from "@/registry/heist/calendar-strip";
import { Card, CardTitle } from "@/registry/heist/card";
import { Carousel } from "@/registry/heist/carousel";
import { CommandPalette } from "@/registry/heist/command-palette";
import { CommandWheel } from "@/registry/heist/command-wheel";
import { useCutIn } from "@/registry/heist/cut-in";
import { DataTable } from "@/registry/heist/data-table";
import { Dialogue } from "@/registry/heist/dialogue";
import { Navbar } from "@/registry/heist/navbar";
import { Results } from "@/registry/heist/results";
import { Timeline, TimelineItem } from "@/registry/heist/timeline";
import { Cat } from "./cat";

export function CutInDemo() {
  const cutIn = useCutIn();
  return (
    <Button
      size="lg"
      onClick={() => cutIn({ title: "All yours!", text: "The painting is safe", image: <Cat /> })}
    >
      Grab the painting
    </Button>
  );
}

export function DialogueDemo() {
  const [round, setRound] = useState(0);
  return (
    <Dialogue
      key={round}
      onEnd={() => setRound((now) => now + 1)}
      lines={[
        { name: "Cat", portrait: <Cat />, text: "You again. The museum closes in five minutes." },
        {
          name: "Cat",
          portrait: <Cat />,
          text: "So, what's the plan?",
          choices: [
            { label: "We go in through the roof.", goTo: 2 },
            { label: "I was hoping you had one.", goTo: 3 },
          ],
        },
        { name: "Cat", portrait: <Cat />, text: "Bold. I like it. You go first.", end: true },
        { name: "Cat", portrait: <Cat />, text: "I'm a cat. My plan is a nap.", end: true },
      ]}
    />
  );
}

export function CalendarStripDemo() {
  return (
    <CalendarStrip
      defaultValue="2027-04-09"
      notes={{
        "2027-04-07": "Rain",
        "2027-04-08": "Cloudy",
        "2027-04-09": "The heist",
        "2027-04-10": "Sleep",
        "2027-04-11": "Sunny",
      }}
    />
  );
}

export function ResultsDemo() {
  const [round, setRound] = useState(0);
  return (
    <Results
      key={round}
      title="Clean getaway"
      rank="S"
      results={[
        { label: "Loot", value: 48200 },
        { label: "Not seen", value: 97.5, unit: "%" },
        { label: "Time", value: 14, unit: " min" },
      ]}
    >
      <Button variant="paper" onClick={() => setRound((now) => now + 1)}>
        Play again
      </Button>
    </Results>
  );
}

export function CommandWheelDemo() {
  const [last, setLast] = useState("");
  return (
    <div className="grid w-full max-w-80 justify-items-center gap-3">
      <CommandWheel
        label="Move"
        onSelect={setLast}
        items={[
          { value: "Hide", label: "Hide" },
          { value: "Run", label: "Run" },
          { value: "Talk", label: "Talk" },
          { value: "Steal", label: "Steal" },
          { value: "Wait", label: "Wait" },
        ]}
      />
      <p role="status" className="min-h-7 font-semibold">
        {last && `You picked: ${last}`}
      </p>
    </div>
  );
}

export function NavbarDemo() {
  return (
    <div className="w-full">
      <Navbar
        brand="Cat Cafe"
        brandHref="#navbar"
        current="#navbar"
        items={[
          { label: "Menu", href: "#navbar" },
          { label: "Cats", href: "#carousel" },
          { label: "Visit", href: "#calendar-strip" },
        ]}
      />
      <p className="mt-4">On a phone, the links move into a full screen menu.</p>
    </div>
  );
}

const loot = [
  { title: "The painting", text: "Very old, very heavy. The frame is fake.", tag: "Hard" },
  { title: "Blue diamond", text: "Behind two lasers and one sleepy guard.", tag: "Medium" },
  { title: "Secret recipe", text: "Curry. Worth more than the diamond.", tag: "Easy" },
  { title: "The crown", text: "Too big for everyone who ever wore it.", tag: "Hard" },
];

export function CarouselDemo() {
  return (
    <Carousel label="Loot">
      {loot.map((item, index) => (
        <Card key={item.title} tone={index % 2 ? "accent" : "paper"}>
          <CardTitle>{item.title}</CardTitle>
          <p>{item.text}</p>
          <Badge tone="ink" className="self-end">
            {item.tag}
          </Badge>
        </Card>
      ))}
    </Carousel>
  );
}

export function CommandPaletteDemo() {
  return (
    <CommandPalette
      onSelect={(id) => document.getElementById(id)?.scrollIntoView()}
      commands={[
        { value: "button", label: "Button" },
        { value: "ransom-text", label: "Ransom text", keywords: "title heading letters" },
        { value: "dialogue", label: "Dialogue box", keywords: "talk game" },
        { value: "results", label: "Results screen", keywords: "score rank" },
        { value: "pages", label: "Whole pages", keywords: "portfolio login pause" },
        { value: "claude", label: "Use it with Claude", keywords: "skill ai" },
        { value: "colors", label: "Change the colors", keywords: "theme wheel" },
      ]}
    >
      <Button size="lg" variant="ink">
        Search <span className="text-base opacity-80">Ctrl K</span>
      </Button>
    </CommandPalette>
  );
}

export function TimelineDemo() {
  return (
    <Timeline>
      <TimelineItem date="Monday" title="Look around">
        Buy a ticket. Count the cameras.
      </TimelineItem>
      <TimelineItem date="Wednesday" title="Send the card">
        It&apos;s only polite to tell them first.
      </TimelineItem>
      <TimelineItem date="Tonight" title="The heist" current>
        In by 2, out by 2:14.
      </TimelineItem>
    </Timeline>
  );
}

export function DataTableDemo() {
  return (
    <DataTable
      caption="The crew"
      rowKey="name"
      columns={[
        { key: "name", label: "Name" },
        { key: "job", label: "Job" },
        { key: "jobs", label: "Heists", align: "right" },
        { key: "caught", label: "Caught", align: "right" },
      ]}
      rows={[
        { name: "Mika", job: "Locks", jobs: 12, caught: 0 },
        { name: "Sol", job: "Driver", jobs: 31, caught: 2 },
        { name: "Cat", job: "Lookout", jobs: 9, caught: null },
        { name: "Juno", job: "Planner", jobs: 104, caught: 1 },
      ]}
    />
  );
}
