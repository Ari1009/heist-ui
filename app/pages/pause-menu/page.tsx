"use client";

import { Button } from "@/registry/heist/button";
import { Slider, Switch } from "@/registry/heist/form";
import { PauseMenu } from "@/registry/heist/pause-menu";
import { Progress } from "@/registry/heist/progress";
import { StatChart } from "@/registry/heist/stat-chart";

export default function Page() {
  return (
    <PauseMenu
      onSelect={(value) => {
        // The demo also runs inside a frame on the home page.
        if (value === "quit") window.top?.location.assign("/");
      }}
      items={[
        {
          value: "stats",
          label: "Stats",
          content: (
            <StatChart
              title="Your stats"
              className="mx-auto px-4"
              stats={[
                { label: "Nerve", value: 82 },
                { label: "Charm", value: 64 },
                { label: "Brains", value: 71 },
                { label: "Hands", value: 93 },
                { label: "Luck", value: 38 },
              ]}
            />
          ),
        },
        {
          value: "crew",
          label: "Crew",
          hint: "3 here",
          content: (
            <div className="grid max-w-lg gap-7">
              <Progress label="Mika" value={92} valueText="92 HP" />
              <Progress label="Sol" value={48} valueText="48 HP" />
              <Progress label="Cat" value={9} valueText="9 lives" max={9} />
            </div>
          ),
        },
        {
          value: "settings",
          label: "Settings",
          content: (
            <div className="grid max-w-lg gap-8">
              <Slider label="Music" defaultValue={60} />
              <Slider label="Sounds" defaultValue={80} />
              <Switch label="Hints" hint="Shows you where to go." defaultChecked />
              <Button className="w-fit">Save</Button>
            </div>
          ),
        },
        { value: "quit", label: "Quit" },
      ]}
    />
  );
}
