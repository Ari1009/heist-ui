"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/registry/heist/button";
import { Chat, ChatMessage, ChatTyping } from "@/registry/heist/chat";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/registry/heist/dialog";
import { Input, Slider, Switch } from "@/registry/heist/form";
import { RansomText } from "@/registry/heist/ransom-text";
import { SlantMenu } from "@/registry/heist/slant-menu";
import { StatChart } from "@/registry/heist/stat-chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/heist/tabs";
import { useWipe } from "@/registry/heist/wipe";

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-7">
      <Button size="lg">Start</Button>
      <Button variant="ink">Options</Button>
      <Button variant="paper" size="sm">
        Skip
      </Button>
      <Button disabled>Locked</Button>
    </div>
  );
}

export function SlantMenuDemo() {
  const [value, setValue] = useState("map");
  return (
    <SlantMenu
      aria-label="Demo menu"
      value={value}
      onSelect={setValue}
      items={[
        { value: "map", label: "Map" },
        { value: "crew", label: "Crew", hint: "4 online" },
        { value: "gear", label: "Gear" },
        { value: "vault", label: "Vault", hint: "locked", disabled: true },
        { value: "save", label: "Save" },
      ]}
    />
  );
}

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="ink">
          Open the vault
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Are you sure?</DialogTitle>
        <DialogDescription>
          The alarm goes off ten seconds after the door opens. You can&apos;t close it again.
        </DialogDescription>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ink">Not yet</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Open it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function TabsDemo() {
  return (
    <Tabs defaultValue="plan" className="w-full max-w-lg">
      <TabsList>
        <TabsTrigger value="plan">Plan</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
        <TabsTrigger value="exit">Exit</TabsTrigger>
      </TabsList>
      <TabsContent value="plan">Go in through the roof at 2 am. The guard is on a break.</TabsContent>
      <TabsContent value="team">Mika opens the lock. Sol drives. You carry the painting.</TabsContent>
      <TabsContent value="exit">Back stairs, then the bakery van. Act like you buy bread.</TabsContent>
    </Tabs>
  );
}

export function RansomTextDemo() {
  const [text, setText] = useState("Take your time");
  const [seed, setSeed] = useState(3);
  return (
    <div className="grid w-full gap-8">
      <RansomText as="p" seed={seed} className="min-h-[1.3em] text-[clamp(3rem,8vw,5.5rem)]">
        {text}
      </RansomText>
      <div className="flex flex-wrap items-end gap-6">
        <label className="grid min-w-0 flex-1 basis-56 gap-1.5 font-semibold">
          Your text
          <input
            value={text}
            maxLength={24}
            onChange={(event) => setText(event.target.value)}
            className="heist-focus min-h-11 w-full border-3 border-heist-ink bg-heist-paper px-3 text-base font-normal text-heist-ink"
          />
        </label>
        <Button variant="ink" onClick={() => setSeed((current) => current + 1)}>
          Shuffle
        </Button>
      </div>
    </div>
  );
}

const replies = [
  "Got it. Meet at the back door.",
  "Wait, who told you that?",
  "Fine, but I'm bringing snacks.",
  "Quiet. Someone's coming.",
];

export function ChatDemo() {
  const [messages, setMessages] = useState([
    { from: "them" as "them" | "me", text: "You made it. Did anyone see you?" },
    { from: "me" as "them" | "me", text: "Only a cat." },
  ]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, typing]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setMessages((all) => [...all, { from: "me", text }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((all) => [...all, { from: "them", text: replies[all.length % replies.length] }]);
    }, 1400);
  };

  return (
    <div className="grid w-full max-w-lg grid-cols-[minmax(0,1fr)] gap-5">
      <Chat ref={list} tabIndex={0} className="heist-focus h-88 overflow-y-auto p-3">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            from={message.from}
            name={message.from === "me" ? "You" : "Mika"}
          >
            {message.text}
          </ChatMessage>
        ))}
        {typing && <ChatTyping name="Mika" />}
      </Chat>
      <form onSubmit={send} className="flex items-center gap-4">
        <input
          aria-label="Message"
          value={draft}
          maxLength={200}
          placeholder="Say something"
          onChange={(event) => setDraft(event.target.value)}
          className="heist-focus min-h-11 min-w-0 flex-1 border-3 border-heist-ink bg-heist-paper px-3 text-base text-heist-ink placeholder:text-heist-ink/60"
        />
        <Button type="submit" variant="ink">
          Send
        </Button>
      </form>
    </div>
  );
}

const thieves = [
  { name: "Mika", stats: [88, 42, 95, 60, 71] },
  { name: "Sol", stats: [45, 93, 38, 82, 55] },
];
const labels = ["Stealth", "Nerve", "Locks", "Driving", "Charm"];

export function StatChartDemo() {
  const [who, setWho] = useState(0);
  return (
    <div className="grid w-full max-w-md justify-items-center gap-6">
      <StatChart
        key={who}
        title={`${thieves[who].name}'s skills`}
        stats={labels.map((label, index) => ({ label, value: thieves[who].stats[index] }))}
      />
      <div className="flex gap-6">
        {thieves.map((thief, index) => (
          <Button
            key={thief.name}
            variant={index === who ? "accent" : "paper"}
            aria-pressed={index === who}
            onClick={() => setWho(index)}
          >
            {thief.name}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function FormDemo() {
  const [name, setName] = useState("");
  return (
    <div className="grid w-full max-w-md grid-cols-[minmax(0,1fr)] gap-7">
      <Input
        label="Code name"
        value={name}
        maxLength={40}
        onChange={(event) => setName(event.target.value)}
        error={/\d/.test(name) ? "No numbers, they're easy to trace." : undefined}
        hint="What the crew calls you."
      />
      <Slider label="Volume" defaultValue={70} />
      <Switch label="Lights off" hint="Harder to see, easier to trip." defaultChecked />
    </div>
  );
}

export function WipeDemo() {
  const wipe = useWipe();
  const [night, setNight] = useState(true);
  return (
    <div className="grid justify-items-start gap-6">
      <p
        className={`-rotate-2 border-4 border-heist-ink px-6 py-3 font-heist text-4xl uppercase ${night ? "bg-heist-ink text-heist-paper" : "bg-heist-paper text-heist-ink"}`}
      >
        {night ? "Night" : "Morning"}
      </p>
      <Button size="lg" variant="ink" onClick={() => wipe(() => setNight((current) => !current))}>
        Skip time
      </Button>
    </div>
  );
}
