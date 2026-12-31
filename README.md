# what3var.github.io

The website of [fire](https://github.com/what3var/fire), the language, the forge compiler, the spark IDE and the ember package manager. It is published at https://what3var.github.io.

The site is fully static. A small Node script turns the docs of the fire repository into HTML and writes everything to `dist/`. There is no server or backend, and the browser makes no API calls. Search runs on a JSON index built at deploy time.

## Structure

```
build.mjs              generator: read fire → render docs → write dist/
src/site.config.mjs    content & structure: nav, hero, language chapters, screenshots, doc sections
src/snippets/          the programs of the home page (*.fire) and what they print (*.out)
scripts/snippets.mjs   runs the snippets with forge and writes or checks the *.out files
src/templates.mjs      page templates (layout, home, download, docs)
src/campfire.mjs       the page before the home page for the 30th birthday of Office 97, until `homage.until` in site.config.mjs
src/biscuit.mjs        draws a .biscuit circuit as SVG (home page)
src/assets/            style.css, main.js, logo.svg
public/                copied 1:1 into dist/ (favicon, CNAME …)
fixtures/              sample release data to preview the download page offline
.github/workflows/     pages.yml publishes main, preview.yml builds every other branch
```

| Page | Source |
| --- | --- |
| `/` | hero, the tour through the language and the toolchain (`src/site.config.mjs`, `src/snippets/`) + the latest entries of `news/` |
| `/explore.html` | what to build, toolchain, targets, screenshots (`src/site.config.mjs`, `screenshots/` of fire) |
| `/news.html` | all entries of `news/` + the GitHub releases of fire |
| `/download.html` | GitHub releases of `what3var/fire`, fetched **at build time** |
| `/docs/…` | the folders of `docs/` of fire (`docSections` in `src/site.config.mjs`) |

The docs are not copied into this repository. Every build takes them from the default branch of `what3var/fire`.

## Writing news

One Markdown file per entry in `news/`, named `YYYY-MM-DD-short-slug.md`:

```markdown
---
title: Circuits make sound
tag: Circuits
---
The first paragraph is the teaser on the home page.

Everything after it only appears on the news page.
```

`draft: true` in the header keeps an entry off the site. New GitHub releases of fire appear as entries by themselves.

## The code on the home page

Every program in `src/snippets/` is complete, and the page shows what it really prints. After changing one, or when the language changed:

```bash
FORGE=/path/to/forge npm run snippets              # run them, write the .out files
FORGE=/path/to/forge npm run snippets -- --check   # only compare
```

## Local

```bash
npm install
npm run dev                                   # clones fire into .cache/fire, builds, serves on http://localhost:4321
FIRE_DIR=../fire npm run build                # use a local fire checkout instead
RELEASES_JSON=fixtures/releases.sample.json npm run build   # preview the download page offline
```

## Publishing

1. In this repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Push to `main`, or start the *pages* workflow by hand under **Actions**.

The site is rebuilt every night, so changes to the docs and new releases of fire show up by the next morning. For an immediate update, start the *pages* workflow by hand.

## Previews

Every branch except `main` is built by the *preview* workflow without being published. The run has an artifact called **site-preview**. Download it, unzip it, and run `python3 -m http.server` in the folder.
