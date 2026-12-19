# ulaxir.github.io

My personal portfolio, built with [Astro](https://astro.build) and inspired by my Arch Linux + Hyprland desktop.

**Live site: [ulaxir.github.io](https://ulaxir.github.io)**

![Home page: an ASCII tree and project list on the left, a fastfetch-style intro on the right](.github/screenshot.png)

## Features

- Tiled windows with the same borders, gaps and rounded corners as my Hyprland setup
- `fastfetch`-style introduction with an ASCII banner
- Projects listed like `pacman` packages, each with its own page written in Markdown
- Responsive layout: the windows stack on small screens
- No client-side JavaScript

## Run it locally

Requires Node.js 22.23.4 or later.

```sh
git clone https://github.com/ulaxir/ulaxir.github.io.git
cd ulaxir.github.io
npm install
npm run dev
```

Then open <http://localhost:4321>.

| Command           | Action                               |
| :---------------- | :----------------------------------- |
| `npm run dev`     | Start the development server          |
| `npm run build`   | Build the site into `dist/`          |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
src/
├── assets/arbol.txt         ASCII tree
├── config.ts                Values shared between pages
├── content.config.ts        Fields every project must have
├── content/proyectos/       One Markdown file per project
├── layouts/Layout.astro     Header, footer and shared styles
└── pages/
    ├── index.astro          Home page
    └── proyectos/[id].astro Project page template
```

## Adding a project

Create a Markdown file in `src/content/proyectos/`. Its page and its entry on the home page are generated automatically.

```md
---
nombre: my-project
version: 1.0.0
descripcion: What it does, in one sentence
stack: [Astro, CSS]
---

## About

The full write-up goes here.
```

## Deployment

Every push to `master` is built and published to GitHub Pages by [GitHub Actions](.github/workflows/deploy.yml).

## Credits

The ASCII tree is based on the Wolhaiksong emblem from *Tower of God* by SIU. All rights to the original design belong to its owners.
