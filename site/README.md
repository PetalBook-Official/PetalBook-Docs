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

Copyright complaints, terms and privacy policy are published by the official site in the folder of
each language, such as `https://petalbook.app/en-US/terms/`: `copyright/`, `terms/` and `privacy/`.
The content rules are a page of the documentation, at `/docs/en-US/content-rules/` and `/docs/zh-CN/content-rules/`;
`/docs/content-rules/` leads to the reader's language.
Links to them lead there once the page is
switched on under `elsewhere` in `site.json`; until then the build leaves out the link with its sentence or entry of a
list, and a section with nothing else. Their text stays in this repository. The official site must give headings the same anchors as
here (`github-slugger`), because some links lead to one section.

## Publishing

The home page and the documentation go live together, from one upload to Cloudflare (Workers static assets). The
repository of the official site publishes both, by hand only; a push here publishes nothing. Its workflow builds `main` of
this repository and then runs:

```sh
node tools/join.mjs <dist of the official site> <folder to publish>
```

It puts `dist/docs/` beside the home page, joins `_headers` and `_redirects`, and names the sitemap of the documentation
in `robots.txt`. It stops if the documentation fails its check, the folder is not a release build, a page switched on
under `elsewhere` is missing, or a content security policy of the official site would apply to the documentation as well.

How addresses behave: the host tells capitals apart, so `/docs/en/…`, `/docs/en-us/…`, `/docs/zh/…` and `/docs/zh-cn/…`
are redirected (`_redirects`). An address without a language, such as `/docs/search/`, leads to that page in the
reader's language, and without JavaScript shows a link to each. The language chosen in the menu is kept in `localStorage`
as `language`, in the way the official site describes.

## Fonts

All are free for commercial use under the SIL Open Font License; the licences are in `public/fonts/`. Geist and Geist
Mono are files there. Noto Sans SC comes from an npm package and is cut to the characters of the pages at each build.
