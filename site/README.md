# The website of the documentation

English | [简体中文](README.zh-CN.md)

Builds `https://docs.petalbook.app` with [Starlight](https://starlight.astro.build): Chinese at `/`, English at `/en/`.
The pages are read from `../zh-CN` and `../en-US`; nothing is written there.

```sh
npm ci
npm run build
npm run preview
```

The build needs Node.js 22.12 or later and puts the site into `dist/`. It stops if

- a page exists, or is written, in one language only, or its headings differ between the languages;
- a page is missing from `navigation.json`;
- a link or an anchor leads nowhere, or leads to a page that is still a draft.

Drafts (`draft: true`) and sections with nothing but drafts are left out.

| What | Where |
|---|---|
| Address, languages, and the pages that are on the official site | `site.json` |
| Sections and their order | `../navigation.json` |
| Look | `src/styles/petalbook.css` |
| Parts of the page that differ from Starlight's | `src/components/` |
| The page for addresses that do not exist | `tools/pages.mjs` |
| Fonts and the headers for the host (`dist/_headers`) | `tools/finish.mjs` |

## Pages on the official site

The content rules, copyright complaints, terms and privacy policy are published at `https://petalbook.app`, in
`content-rules/`, `copyright/`, `terms/` and `privacy/`, and in the same folders under `en/`. Links to them lead there.
Their text stays in this repository. The official site must give headings the same anchors as here (`github-slugger`),
because some links lead to one section.

## Publishing

For a Cloudflare Pages project connected to this repository:

| Setting | Value |
|---|---|
| Root directory | `site` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Custom domain | `docs.petalbook.app` |

## Fonts

All are free for commercial use under the SIL Open Font License; the licences are in `public/fonts/`. Geist and Geist
Mono are files there. Noto Sans SC comes from an npm package and is cut to the characters of the pages at each build.
