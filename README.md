# oheliav.github.io

Personal site of Eliav Ohaion. One page: a rocket on a New York roof gets built, launches, and climbs past each stop.
Next.js, exported as static files, hosted on GitHub Pages.

## Run it

```bash
pnpm install
```

```bash
pnpm dev
```

`pnpm typecheck` checks types. `pnpm build` writes the finished site to `out/`.

## Change something

| To change | Open |
| --- | --- |
| Name, title line, email, profile links, search description | `content/site.ts` |
| A stop: dates, role, text, order | `content/stops.ts` |
| A project or its link | `content/projects.ts` |
| Colors and type sizes | `app/globals.css` |
| When things happen in the scroll | `scene/timeline.ts` |
| Share picture and icons | `app/opengraph-image.jpg`, `app/icon.png`, `app/apple-icon.png` |

**Add a project:** put a 600 by 600 patch in `public/art`, add the project to `projects`, then add its id to
`projectOrder`. To also show it at a stop, add the id to that stop's `projects`.

**Add a stop:** add it to `stops`. The page gets longer by itself.

## How it is built

- `content/` holds the words. No code.
- `components/` holds the page parts. Each folder has its markup and its styles.
- `scene/` holds the movement. No React.
  - `start.ts` runs one loop and gives every actor the same `Frame` (scroll, time, mouse) and `Layout` (sizes).
  - `actors/` has one file for each thing that moves.
  - `ink/` has what is drawn by code: stars, birds, smoke and flame.
  - `camera.ts` turns scroll into height. `rocket-pose.ts` says where the rocket is.

A component marks an element with `data-part="name"`, and its actor finds it by that name.

Visitors who ask for less motion get a still scene. Without scripts, the page is a plain list (`public/no-script.css`).

## Publish

A push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.
