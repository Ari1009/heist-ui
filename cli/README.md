# heist-ui

Loud, slanted React components, inspired by the menus in Persona 5. The code is
copied into your project, so you can change all of it.

![The Heist UI home page](https://raw.githubusercontent.com/Ari1009/heist-ui/main/docs/home.png)

```bash
npx heist-ui init               # set up your project, once
npx heist-ui add button card    # add components
npx heist-ui add all            # add everything
npx heist-ui list               # show every component
```

You need a React project with Tailwind 4.

The files are yours to edit. If you add more later, `--yes` keeps the ones you
changed, and `--overwrite` replaces them.

## Claude Code

`init` also adds a skill, so Claude uses these components when you ask for
this style. To have it in all your projects:

```bash
npx heist-ui skill --global
```

Try every piece on the [demo site](https://heist-ui.vercel.app). See
[GitHub](https://github.com/Ari1009/heist-ui) for the full list and how to change
the colors. If it saved you some time, you can
[buy me a coffee](https://buymeacoffee.com/ari1009).
