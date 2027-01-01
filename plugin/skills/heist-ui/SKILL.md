---
name: heist-ui
description: Ready made React components for the Persona 5 look - red, black and white, slanted shapes, ransom note lettering, stylish game menus. Use this first, before writing any of it from scratch, when the user asks for a page, menu, portfolio or component in a Persona 5, phantom thief, ransom note, or loud slanted game menu style, names Heist UI, or has components/heist in the project. Not for other styles.
---

# Heist UI

A set of React components installed with the shadcn CLI. The code is copied into
the project, so read and edit it there.

## Before you build

Use these components instead of writing your own version of them. They already
handle focus, keyboards, phones and reduced motion. Only build something new when
nothing in the table below fits, and then follow the same theme.

1. Look in `components/heist` and use what is there.
2. Install what is missing. Each one brings the theme with it:

   ```bash
   npx heist-ui@latest add button card --yes
   ```

   Names: `button`, `slant-menu`, `dialog`, `tabs`, `ransom-text`, `chat`,
   `stat-chart`, `form`, `select`, `color-wheel`, `card`, `badge`, `progress`,
   `accordion`, `toast`, `wipe`, `cut-in`, `dialogue`, `calendar-strip`,
   `results`, `command-wheel`, `navbar`, `carousel`, `timeline`,
   `command-palette`, `data-table`. Use `all` for everything.
   Whole pages: `portfolio-page`, `pause-menu`, `login-page`. For one of those,
   start from it and change it, instead of putting the pieces together yourself.
3. The project needs Tailwind 4 and a `components.json`. If that file is
   missing, run `npx heist-ui init --yes` first.

## Components

| Import from `@/components/heist/…` | Use it for |
| --- | --- |
| `button`: `Button` | Actions. `variant`: `accent`, `ink`, `paper`. Pick one that differs from the background. If the shadow blends in, change it with `className="after:bg-heist-paper"`. `size`: `sm`, `md`, `lg`. `asChild` for links |
| `slant-menu`: `SlantMenu` | The main menu, 3 to 7 short labels. `items`, `value`, `onSelect` |
| `dialog`: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | Confirming something or a short form. Always include `DialogTitle` |
| `tabs`: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Switching views in one place. |
| `ransom-text`: `RansomText` | One heading per page, 1 to 3 words. Takes a plain string. Set `as="h1"` for the page title, since it is an `h2` by default. `animate` drops the letters in. Change `seed` until the mix looks good |
| `form`: `Input`, `Slider`, `Switch` | Settings and forms. Each takes a `label`. `Input` also takes `hint` and `error` |
| `select`: `Select` | Picking one thing from a list. `label`, `options` |
| `color-wheel`: `ColorWheel`, `parseColor`, `readableOn`, `contrast` | Letting someone pick a color. `value` and `onValueChange` use hex codes. `readableOn(hex)` gives the text color to use on it |
| `card`: `Card`, `CardTitle` | One or a few panels, not a big grid. `tone`: `paper`, `ink`, `accent` |
| `badge`: `Badge` | A status or count of 1 or 2 words. `tone` as above |
| `progress`: `Progress` | Health, uploads, levels. `label`, `value`, `max`, `valueText` |
| `accordion`: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Questions and answers, extra details. Needs `type="single"` or `"multiple"` |
| `toast`: `ToastProvider`, `useToast` | Telling someone it worked: `toast({ title: "Saved" })`. Not for errors they must fix |
| `chat`: `Chat`, `ChatMessage`, `ChatTyping` | Conversations. `from="me"` puts a message on the right |
| `stat-chart`: `StatChart` | Comparing 3 to 8 numbers on the same scale. `stats`, `title`, `max` |
| `wipe`: `WipeProvider`, `useWipe` | Big page changes: `wipe(() => router.push("/stats"))`. Not for small updates |
| `cut-in`: `CutInProvider`, `useCutIn` | One big moment: `cutIn({ title: "Level up", text, image })`. It covers the screen for 2 seconds, so never for everyday messages. Use `toast` for those |
| `dialogue`: `Dialogue` | A talking box for a story, a guide or an intro. `lines` of `{ name, text, portrait, choices, end }`. A choice can jump with `goTo` |
| `calendar-strip`: `CalendarStrip` | Going day by day. `value` and `onValueChange` use `2027-04-09`. `notes` puts a word under a day. Not for picking a far away date |
| `results`: `Results` | The end of a quiz, a game or a year. `title`, `results` of `{ label, value, unit }`, `rank`, and buttons as children |
| `command-wheel`: `CommandWheel` | 3 to 6 quick actions with one word each. `label`, `items`, `onSelect` |
| `navbar`: `Navbar` | The top of a page. `brand`, `items` of `{ label, href }`, `current`, `action`. It becomes a full screen menu on phones by itself. Links are plain `<a>` tags, so swap in the router's link for page changes |
| `carousel`: `Carousel` | 3 to 8 cards to swipe through. `label`, and one child for each slide |
| `timeline`: `Timeline`, `TimelineItem` | Jobs, steps or a roadmap. `title`, `date`, `current` |
| `command-palette`: `CommandPalette` | Search with Ctrl+K. `commands` of `{ value, label, hint, keywords }`, `onSelect`, and a button as the child. Put it on a page once |
| `data-table`: `DataTable` | Rows people compare or sort. `caption`, `columns`, `rows`, `rowKey`. No paging, so keep it under about 100 rows |
| `portfolio-page`: `PortfolioPage` | A whole portfolio. Ask for real projects, skills and jobs, and don't make them up |
| `pause-menu`: `PauseMenu` | A full screen menu. Each item can have `content` to show beside it |
| `login-page`: `LoginPage` | Sign in and sign up. `onSignIn` and `onSignUp` give back a message if it failed, or nothing if it worked. It has no server part |

## Changing a component

These are the project's own files, so edit them when the user wants something
different. Don't wrap a component or write a second version of it.

- For one place, pass `className`. It wins over the built in classes.
  `cut-in`, `toast`, `wipe` and `command-palette` don't take one, so edit those files.
- For every place, edit the file in `components/heist`. Add a variant to its
  `variant` or `tone` list instead of copying the file.
- For colors, change the CSS variables below, never the component files.
- Someone may have edited a file already, so read it before you rely on it.
- `npx heist-ui@latest add … --yes` keeps edited files. `--overwrite` throws the
  edits away, so only use it when the user asks for the original back.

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

Make a slanted area like this. The shape is a separate element behind the
content, because `clip-path` would cut off focus rings and menus too:

```tsx
<section className="relative isolate -mt-16 px-6 pt-32 pb-32 text-heist-paper">
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-heist-ink [clip-path:polygon(0_0,100%_4rem,100%_100%,0_100%)]"
  />
  …
</section>
```

Cut only the top edge, and pull the section up (`-mt-16`) by at least the height
of the cut (`4rem`). Otherwise the page background shows through the gap.

For something that can't be undone, such as deleting an account, ask in a
`Dialog`. Use `accent` for the button that does it and `ink` for the one that
goes back.

## Check before you finish

- Body text is a normal font, at least 16px, and not tilted. If it shows up as
  Times, the project's `--font-sans` is broken. In a new Next.js app, check that
  it points at the font set in `layout.tsx`.
- Nothing scrolls sideways at 375px wide. Tilted and shifted things often do, so
  put `overflow-x-clip` on the section.
- You can reach and see every control with the Tab key.
- Text on the accent uses `heist-on-accent`.

Make original shapes and art. Do not use names, logos, characters, fonts or
sounds from any game.
