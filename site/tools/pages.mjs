// Writes the pages for the build from the documentation, which is not changed.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { addressOf, isElsewhere, isMissing, navigation, pagesOf, site } from './docs.mjs'
import { taiwan, taiwanValue } from './taiwan.mjs'

const out = 'src/content/docs'

/** Leaves out what only leads to a page that the official site does not have yet: the entry of a list, the sentence, or a
    section with nothing else in it. */
const missing = Object.keys(site.elsewhere).filter(isMissing).join('|')
const withoutMissing = (text) => {
  if (!missing) return text
  const link = `\\[[^\\]]*\\]\\((?:${missing})\\.md[^)]*\\)`
  return text
    .replace(new RegExp(`^- ${link}.*\\n`, 'gm'), '')
    .replace(/^#{2,6} .+\n+(?=#{2,6} |$(?![\s\S]))/gm, (heading, at, all) => /^#{2} /.test(heading) && /^\n*#{3} /.test(all.slice(at + heading.length)) ? heading : '')
    .replace(new RegExp(`^((?:相关页面：|相關頁面：|Related pages: ).*?)(?:、|, )?${link}`, 'gm'), '$1')
    .replace(new RegExp(`(?:(?<=[。？！])|(?<=[.?!] )|^)[^。？！\\n]*?${link}[^。.\\n]*(?:。| ?\\. ?|$)`, 'gm'), (part) => {
      // Only the last sentence of the match has the link.
      const at = part.search(new RegExp(link)), start = Math.max(part.lastIndexOf('. ', at) + 2, 0)
      return start > 1 ? part.slice(0, start) : ''
    })
    .replace(/[ \t]+$/gm, '')
}

rmSync(out, { recursive: true, force: true })
for (const language of site.languages) {
  const to = `${out}/${language.code}`
  mkdirSync(to, { recursive: true })
  // A language made from another has its own pictures, and those of the other where it has none.
  for (const code of [language.from, language.code]) {
    if (code && existsSync(`../${code}/images`)) cpSync(`../${code}/images`, `${to}/images`, { recursive: true })
  }
  for (const [name, page] of pagesOf(language)) {
    if (!page.written || isElsewhere(name)) continue
    let text = withoutMissing(page.text)
      // The link to the other language is for readers on GitHub; the site has a menu.
      .replace(/^\[[^\]]+\]\(\.\.\/[^)]*\)\n+/m, '')
      .replace(/\]\(([\w-]+)\.md(#[^)]*)?\)/g, (_, target, anchor = '') => `](${addressOf(language, target)}${anchor})`)
    // The first page has the name of the site only once in the title of the tab.
    if (name === 'index') text = text.replace('---\n', `---\nhead:\n  - tag: title\n    content: ${language.title}\n`)
    writeFileSync(`${to}/${name}.md`, text)
  }
}
const lost = '**找不到此页面。** 地址可能有误，或者页面已移动。请使用上方的搜索，或前往'
writeFileSync(`${out}/404.md`, `---
title: Page not found
tableOfContents: false
pagefind: false
---

The address may be wrong, or the page has moved. Search above, or go to the [start page](${site.base}/en-US/).

<div lang="zh-CN">

${lost}[文档首页](${site.base}/zh-CN/)。

</div>

<div lang="zh-TW">

${taiwan(lost)}[文件首頁](${site.base}/zh-TW/)。

</div>
`)

// What else the site shows in words: the sections and the texts of its own parts.
mkdirSync('src/generated', { recursive: true })
writeFileSync('src/generated/navigation.json', JSON.stringify(navigation))
const texts = 'src/content/i18n'
writeFileSync(`${texts}/zh-TW.json`, JSON.stringify(taiwanValue(JSON.parse(readFileSync(`${texts}/zh-CN.json`, 'utf8'))), null, 2) + '\n')
