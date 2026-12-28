# The website of the documentation

English | [简体中文](README.zh-CN.md)

Builds `https://petalbook.app/docs/` with [Starlight](https://starlight.astro.build): English at `/docs/en-US/`, Chinese
at `/docs/zh-CN/`. `/docs/` leads to the reader's language, by the same rule as the root of the official site.
The pages are read from `../zh-CN` and `../en-US`; nothing is written there.

```sh
npm ci
npm run build
npm run preview
```

The build needs Node.js 22.12 or later and puts the documentation into `dist/docs/`. It stops if

- a page exists, or is written, in one language only, or its headings differ between the languages;
- a page is missing from `navigation.json`;
- a link or an anchor leads nowhere, or leads to a page that is still a draft.

Drafts (`draft: true`) and sections with nothing but drafts are left out.

| What | Where |
|---|---|
| Address, languages (the first is the default), and the pages that are on the official site | `site.json` |
| Sections and their order | `../navigation.json` |
| Look | `src/styles/petalbook.css` |
| Parts of the page that differ from Starlight's | `src/components/` |
| The page for addresses that do not exist | `tools/pages.mjs` |
| `/docs/`, fonts, and the headers for the host (`dist/_headers`) | `tools/finish.mjs` |

## Pages on the official site

The content rules, copyright complaints, terms and privacy policy are published by the official site in the folder of
each language, such as `https://petalbook.app/en-US/terms/`: `content-rules/`, `copyright/`, `terms/` and `privacy/`.
Links to them lead there. Their text stays in this repository. The official site must give headings the same anchors as
here (`github-slugger`), because some links lead to one section.

## Publishing

The home page and the documentation go live together, from one upload: `dist/docs/` is joined into the published folder of
the official site, which has nothing else named `docs`.

- Join `dist/_headers` with the headers of the official site. Its rules are only for `/docs/*`. The host adds up all rules
  that match, and two content security policies both apply, so the official site must not set one for `/*`.
- Name `https://petalbook.app/docs/sitemap-index.xml` in the `robots.txt` of the official site.
- `/docs/404.html` is shown for missing addresses below `/docs/`.
- The language chosen in the menu is kept in `localStorage` as `language`, in the way the official site describes.

## Fonts

All are free for commercial use under the SIL Open Font License; the licences are in `public/fonts/`. Geist and Geist
Mono are files there. Noto Sans SC comes from an npm package and is cut to the characters of the pages at each build.
