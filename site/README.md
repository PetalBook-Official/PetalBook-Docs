# The website of the documentation

English | [简体中文](README.zh-CN.md)

Builds `https://petalbook.app/docs/` with [Starlight](https://starlight.astro.build): English at `/docs/en-US/`, Simplified
Chinese at `/docs/zh-CN/` and Traditional Chinese at `/docs/zh-TW/`. `/docs/` leads to the reader's language, by the same
rule as the root of the official site: readers with `zh-HK`, `zh-MO` or `zh-Hant` get `/docs/zh-TW/`.
The pages are read from `../zh-CN` and `../en-US`; nothing is written there.

```sh
npm ci
npm run build
npm run preview
```

The build needs Node.js 22.18 or later and puts the documentation into `dist/docs/`. It stops if

- a page exists, or is written, in one language only, or its headings differ between the languages;
- a page is missing from `navigation.json`;
- a link or an anchor leads nowhere, or leads to a page that is still a draft.

Drafts (`draft: true`) and sections with nothing but drafts are left out.

| What | Where |
|---|---|
| Address, languages (the first is the default), and the pages that are on the official site | `site.json` |
| Traditional Chinese: the words, and how the pages are made | `taiwan/`, `tools/taiwan.mjs` |
| Sections and their order | `../navigation.json` |
| Look | `src/styles/petalbook.css` |
| Parts of the page that differ from Starlight's | `src/components/` |
| The page for addresses that do not exist | `tools/pages.mjs` |
| `/docs/`, fonts, and the headers for the host (`dist/_headers`) | `tools/finish.mjs` |

## Traditional Chinese

`from` in `site.json` says that `zh-TW` is made from `zh-CN`: the pages, the sections and the texts of the site's own parts.
It happens at each build, so these pages are never behind. To change one, change `zh-CN` or a word.

- `taiwan/words.txt` and `taiwan/convert.ts` are copies of the files in `web/dev/zhTw/` of
  [PetalBook Core](https://github.com/PetalBook-Official/PetalBook-Core), which make the Traditional Chinese interface.
  Do not edit them here; copy them again when they change there.
- `taiwan/own-words.txt` has the words only the documentation and the official site need.
- A name in 「」 is one of the interface, so `words.txt` alone decides it, and the page says what the button says. A name
  that stands for two things in the interface gets an entry with its marks in `own-words.txt`.
- Links to a heading follow the heading. Pictures come from `../zh-TW/images`, or from `../zh-CN/images` where one is missing.

The official site makes its own Traditional Chinese texts with `tools/taiwan.mjs` of this repository.

## Pages on the official site

Copyright complaints, terms and privacy policy are published by the official site in the folder of
each language, such as `https://petalbook.app/en-US/terms/`: `copyright/`, `terms/` and `privacy/`.
The content rules are a page of the documentation, at `/docs/<language>/content-rules/`;
`/docs/content-rules/` leads to the reader's language.
Links to them lead there once the page is
switched on under `elsewhere` in `site.json`; until then the build leaves out the link with its sentence or entry of a
list, and a section with nothing else. Their text stays in this repository. The official site must give headings the same anchors as
here (`github-slugger`), because some links lead to one section.

## Publishing

The home page and the documentation go live together, from one upload to Cloudflare (Workers static assets). The
repository of the official site publishes both: what is merged into `main` here is live within the hour. Its workflow
builds `main` of this repository and then runs:

```sh
node tools/join.mjs <dist of the official site> <folder to publish>
```

It puts `dist/docs/` beside the home page, joins `_headers` and `_redirects`, and names the sitemap of the documentation
in `robots.txt`. It stops if the documentation fails its check, the folder is not a release build, a page switched on
under `elsewhere` is missing, or a content security policy of the official site would apply to the documentation as well.

How addresses behave: the host tells capitals apart, so `/docs/en/…`, `/docs/en-us/…`, `/docs/zh/…`, `/docs/zh-cn/…` and
`/docs/zh-tw/…` are redirected (`_redirects`). An address without a language, such as `/docs/search/`, leads to that page in the
reader's language, and without JavaScript shows a link to each. The language chosen in the menu is kept in `localStorage`
as `language`, in the way the official site describes.

## Fonts

All are free for commercial use under the SIL Open Font License; the licences are in `public/fonts/`. Geist and Geist
Mono are files there. Noto Sans SC and, for the Traditional Chinese pages, Noto Sans TC come from npm packages and are
cut to the characters of the pages at each build. A reader only loads the one of the page.
