---
name: heist-ui
description: Build pages in the Heist UI style, a loud red, black and white look with slanted shapes, inspired by stylish game menus. Use when the user asks for Heist UI, a Persona 5 style or phantom thief look, or when the project has components/heist.
---

# Heist UI

A set of React components installed with the shadcn CLI. The code is copied into
the project, so read and edit it there.

## Before you build

1. Look in `components/heist`. Use what is there before writing anything new.
2. Install what is missing. Each one brings the theme with it:

   ```bash
   npx shadcn@latest add Ari1009/heist-ui/button
   ```

   Names: `button`, `slant-menu`, `dialog`, `tabs`, `ransom-text`, `chat`,
   `stat-chart`, `wipe`. Use `all` for everything.
3. The project needs Tailwind 4 and a `components.json`. If that file is
   missing, run `npx shadcn@latest init` first.

## Components

| Import from `@/components/heist/…` | Use it for |
| --- | --- |
| `button`: `Button` | Actions. `variant`: `accent`, `ink`, `paper`. `size`: `sm`, `md`, `lg`. `asChild` for links |
| `slant-menu`: `SlantMenu` | The main menu, 3 to 7 short labels. `items`, `value`, `onSelect` |
| `dialog`: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | Confirming something or a short form. Always include `DialogTitle` |
| `tabs`: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Switching views in one place. On a dark background add `border-heist-paper` to `TabsList` |
| `ransom-text`: `RansomText` | One heading per page, 1 to 3 words. Takes a plain string. Change `seed` until the mix looks good |
| `chat`: `Chat`, `ChatMessage`, `ChatTyping` | Conversations. `from="me"` puts a message on the right |
| `stat-chart`: `StatChart` | Comparing 3 to 8 numbers on the same scale. `stats`, `title`, `max` |
| `wipe`: `WipeProvider`, `useWipe` | Big page changes: `wipe(() => router.push("/stats"))`. Not for small updates |

## Theme

Use these Tailwind names, not fixed colors: `heist-accent`, `heist-on-accent`
(text on the accent), `heist-ink`, `heist-paper`. For example `bg-heist-ink`.

- `font-heist` is for headings, labels and buttons, in capitals.
- `heist-focus` adds a focus ring that shows on any background. Put it on
  anything clickable.
- `heist-halftone` fills an area with dots in the current text color.
- To change the accent, set `--heist-accent` and `--heist-on-accent` together.
  A light accent such as yellow needs dark text on it.

## How to get the look right

1. **Pick one loud thing per screen.** A ransom heading, a huge menu or a chart.
   Everything else stays plainer so it stands out.
2. **Fill big areas with one flat color.** Cut them with a diagonal. Put ink
   against accent, or paper against ink. No gradients, blur, soft shadows or
   round corners.
3. **Tilt short things, never long things.** Labels, buttons and headings can
   turn 1 to 6 degrees. Paragraphs, forms and tables stay straight.
4. **Vary the angles.** If everything leans the same way by the same amount it
   looks like a mistake.
5. **Shadows are shapes.** Put a hard copy of the shape behind it, moved a few
   pixels, in ink or accent.
6. **Let things overlap and run off the edge.** Even spacing and a grid of equal
   cards kills the look.
7. **Keep movement short and sharp**, 100 to 300 ms. Put it behind
   `motion-safe:`.

Make a slanted area like this:

```tsx
<section className="bg-heist-ink py-24 text-heist-paper [clip-path:polygon(0_0,100%_4rem,100%_100%,0_calc(100%-4rem))]">
```

`clip-path` also cuts off focus rings and menus. Put it on a background element
or on `::before`, not on the clickable thing itself.

## Check before you finish

- Body text is a normal font, at least 16px, and not tilted.
- Nothing scrolls sideways at 375px wide. Tilted and shifted things often do, so
  put `overflow-x-clip` on the section.
- You can reach and see every control with the Tab key.
- Text on the accent uses `heist-on-accent`.

Make original shapes and art. Do not use names, logos, characters, fonts or
sounds from any game.
