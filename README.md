# Heist UI

Loud, slanted React components, and a skill that teaches Claude Code how to use
them. Inspired by the menus in Persona 5.

**[Try every piece on the demo site](https://heist-ui.vercel.app)**

[![The Heist UI home page](docs/home.png)](https://heist-ui.vercel.app)

## Install

You need a React project with Tailwind 4. Set it up once:

```bash
npx heist-ui init
```

Then add what you want. The code goes into `components/heist`, and it's yours to
change.

```bash
npx heist-ui add button card   # a few pieces
npx heist-ui add all           # everything
npx heist-ui list              # show every name
```

```tsx
import { Button } from "@/components/heist/button";

<Button size="lg">Start</Button>;
```

## Edit anything

There's no package to work around. Every component is a normal file in your
project, so open it and change it, or ask Claude to:

```
Make the button in components/heist taller, and add a "danger" variant.
```

- **One place:** pass `className`, like `<Button className="w-full">`.
- **Everywhere:** edit the file in `components/heist`.
- **Colors:** change them once in your CSS, [as below](#change-the-color).

When you add more pieces later, `npx heist-ui add navbar --yes` keeps the files you
changed. Add `--overwrite` if you want the original back.

## Use it with Claude Code

Type this in Claude Code to have it in all your projects:

```
/plugin install heist-ui --marketplace Ari1009/heist-ui
```

Or keep it in one project. `npx heist-ui init` already adds it there, so if you
commit the file, your whole team gets it.

Then ask for something like "make a pause menu that looks like Persona 5". You
don't need to name Heist UI. Claude opens the skill by itself when you ask for
this style, and uses these components instead of writing its own.

Without help, an AI tends to make a red page with crooked boxes. The skill tells
Claude which components exist, what to tilt, what to leave straight, and what to
check at the end. It's one text file, so you can
[read it](plugin/skills/heist-ui/SKILL.md) before you add it.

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
| `select` | A dropdown list |
| `color-wheel` | Pick a color, or type any color code |
| `card` | A cut out panel with a hard shadow |
| `badge` | A small slanted label |
| `progress` | A health bar style progress bar |
| `accordion` | Questions that open to show the answer |
| `toast` | A short message that slides in and leaves |
| `wipe` | Slashes that cover the screen while the page changes |
| `cut-in` | A strip that slams across the screen for a big moment |
| `dialogue` | Game style talking, with text that types itself and choices |
| `calendar-strip` | Five days in a row, and the current one is huge |
| `results` | Numbers count up, then a rank stamps on |
| `command-wheel` | A button that fans its choices out in a circle |
| `navbar` | A slanted top bar, and a full screen menu on phones |
| `carousel` | Tilted cards to swipe through |
| `timeline` | Steps joined by a jagged line |
| `command-palette` | Search for pages and actions with Ctrl+K |
| `data-table` | A table you can sort, with cards on phones |

And three whole pages, ready to fill in:

![The portfolio page, pause menu and login page](docs/pages.png)

| Name | What it is |
| --- | --- |
| [`portfolio-page`](https://heist-ui.vercel.app/pages/portfolio) | Title, projects, skills, story and contact |
| [`pause-menu`](https://heist-ui.vercel.app/pages/pause-menu) | A full screen game menu with a panel for each item |
| [`login-page`](https://heist-ui.vercel.app/pages/login) | Sign in and sign up, with error messages |

They work with a keyboard, and the animations turn off for people who ask their
device for less motion.

## Change the color

The demo site has a color wheel that writes this for you, and remembers your
colors if you refresh. Or set these two in
your CSS. A light color needs dark text on it.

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

The `cli` folder has the `heist-ui` command. It runs
[shadcn](https://ui.shadcn.com) for you, so this also works:

```bash
npx shadcn@latest add Ari1009/heist-ui/button
```

Components live in `registry/heist`, and `registry.json` lists them. The theme is
also in `registry.json`. `npm run theme` copies it into the demo site, so the site
always uses what people install.

## Support

If this saved you some time, you can
[sponsor me](https://github.com/sponsors/Ari1009) or
[buy me a coffee](https://buymeacoffee.com/ari1009).

## Credits

A fan project, not connected to Atlus or Sega. All code and shapes are original.
The font is [Anton](https://fonts.google.com/specimen/Anton), under the Open Font
License. The dialog, tabs, form and a few others are built on [Radix](https://www.radix-ui.com).

[MIT](LICENSE)
