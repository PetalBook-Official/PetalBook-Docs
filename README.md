# PetalBook Docs

English | [简体中文](README.zh-CN.md)

The user documentation of PetalBook: using it, administering an organization,
running a server, and the content rules.

**Status: being written.** Pages marked `draft: true` hold only their planned
headings and stay hidden on the site. Start at [the first page](en-US/index.md).

- Every page is a Markdown file, one language per file: `en-US/` holds the
  English pages and `zh-CN/` the Simplified Chinese ones, under the same file
  names. Both change together.
- The Traditional Chinese pages are made from `zh-CN/` at each build and are not
  written by hand; see [the README of the website](site/README.md#traditional-chinese).
  Only their pictures are kept, in `zh-TW/images/`.
- `navigation.json` lists the sections and their pages; the sidebar of the site is
  made from it.
- `site/` builds the website, `https://petalbook.app/docs/`; see [its README](site/README.md).
- The pages describe what works now, in the words the interface shows.
- The HTTP API and the design documents stay with the code, in
  [PetalBook Core](https://github.com/PetalBook-Official/PetalBook-Core/tree/main/docs).
