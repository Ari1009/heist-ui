# Heist UI

Loud, slanted React components, and a skill that teaches Claude Code how to use
them. Inspired by the menus in Persona 5.

![The Heist UI home page](docs/home.png)

## Install

You need a React project with Tailwind 4. Set up [shadcn](https://ui.shadcn.com)
once if you don't have it:

```bash
npx shadcn@latest init
```

Then add what you want. The code goes into `components/heist`, and it's yours to
change.

```bash
npx shadcn@latest add Ari1009/heist-ui/button   # one piece
npx shadcn@latest add Ari1009/heist-ui/all      # everything
```

```tsx
import { Button } from "@/components/heist/button";

<Button size="lg">Start</Button>;
```

## Use it with Claude Code

```bash
npx shadcn@latest add Ari1009/heist-ui/skill
```

Then ask for something like "make my settings page in the Heist UI style".

Without help, an AI tends to make a red page with crooked boxes. The skill tells
Claude which components exist, what to tilt, what to leave straight, and what to
check at the end. It's one text file, so you can
[read it](skills/heist-ui/SKILL.md) before you add it.

## What's inside

![The menu, stat chart, dialog and chat](docs/pieces.png)

| Name | What it is |
| --- | --- |
| `button` | A cut out button with a hard shadow |
| `slant-menu` | A big tilted menu that works with arrow keys |
| `ransom-text` | A heading made of cut out letters |
| `dialog` | A pop-up with jagged edges |
| `chat` | Chat bubbles and typing dots |
| `stat-chart` | A chart that compares 3 to 8 numbers |
| `tabs` | Slanted tabs |
| `form` | A text field, a slider and a switch |
| `wipe` | Slashes that cover the screen while the page changes |

They work with a keyboard, and the animations turn off for people who ask their
device for less motion.

## Change the color

Set these two in your CSS. A light color needs dark text on it.

```css
:root {
  --heist-accent: #ffd60a;
  --heist-on-accent: #0a0a0a;
}
```

If your app has a dark mode, set them under `.dark` too.

## Work on it

```bash
npm install
npm run dev     # the demo site
npm run build   # the site and the registry files
npm run check   # checks the registry and the types
```

Components live in `registry/heist`, and `registry.json` lists them. The theme is
also in `registry.json`. `npm run theme` copies it into the demo site, so the site
always uses what people install.

## Credits

A fan project, not connected to Atlus or Sega. All code and shapes are original.
The font is [Anton](https://fonts.google.com/specimen/Anton), under the Open Font
License. Dialog and tabs are built on [Radix](https://www.radix-ui.com).

[MIT](LICENSE)
