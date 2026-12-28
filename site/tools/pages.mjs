// Writes the pages for the build from the documentation, which is not changed.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { addressOf, isElsewhere, pagesOf, site } from './docs.mjs'

const out = 'src/content/docs'
rmSync(out, { recursive: true, force: true })
for (const language of site.languages) {
  const to = `${out}/${language.code}`
  mkdirSync(to, { recursive: true })
  for (const [name, page] of pagesOf(language)) {
    if (!page.written || isElsewhere(name)) continue
    let text = page.text
      // The link to the other language is for readers on GitHub; the site has a menu.
      .replace(/^\[[^\]]+\]\(\.\.\/[^)]*\)\n+/m, '')
      .replace(/\]\(([\w-]+)\.md(#[^)]*)?\)/g, (_, target, anchor = '') => `](${addressOf(language, target)}${anchor})`)
    // The first page has the name of the site only once in the title of the tab.
    if (name === 'index') text = text.replace('---\n', `---\nhead:\n  - tag: title\n    content: ${language.title}\n`)
    writeFileSync(`${to}/${name}.md`, text)
  }
}
writeFileSync(`${out}/404.md`, `---
title: Page not found
tableOfContents: false
pagefind: false
---

The address may be wrong, or the page has moved. Search above, or go to the [start page](${site.base}/en-US/).

<div lang="zh-CN">

**找不到此页面。** 地址可能有误，或者页面已移动。请使用上方的搜索，或前往[文档首页](${site.base}/zh-CN/)。

</div>
`)
