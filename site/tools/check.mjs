// Stops the build when the languages differ, a page is missing from the navigation, or a link leads nowhere.
import { existsSync, globSync, readFileSync } from 'node:fs'
import GithubSlugger from 'github-slugger'
import { addressOf, isElsewhere, isMissing, navigation, pagesOf, site } from './docs.mjs'
import { homeOf } from './addresses.mjs'

const problems = []
const images = (text) => [...text.matchAll(/!\[[^\]]*\]\((images\/[^)]+)\)/g)].map((m) => m[1])
const headings = (text) => [...text.replace(/^```[\s\S]*?^```/gm, '').matchAll(/^(#{2,6}) (.+)$/gm)]
const all = site.languages.map((language) => ({ language, pages: pagesOf(language) }))
for (const g of navigation.groups) if (navigation.areas.filter((a) => a.groups.includes(g.id)).length !== 1) problems.push(`navigation.json: the section ${g.id} must be in one area`)
const listed = navigation.groups.flatMap((g) => g.pages)

for (const { language, pages } of all) {
  const first = all[0].pages
  for (const name of new Set([...first.keys(), ...pages.keys(), ...listed])) {
    const [a, b] = [first.get(name), pages.get(name)]
    if (!a || !b) { problems.push(`${language.code}/${name}: exists in one language only, or not at all`); continue }
    if (!listed.includes(name)) problems.push(`${name}: not in navigation.json`)
    if (a.written !== b.written) problems.push(`${name}: written in one language only`)
    if (headings(a.text).map((h) => h[1]).join() !== headings(b.text).map((h) => h[1]).join()) problems.push(`${language.code}/${name}: headings differ between the languages`)
    if (images(a.text).join() !== images(b.text).join()) problems.push(`${language.code}/${name}: pictures differ between the languages`)
  }
  // The rules and legal pages are on the official site, so their headings are compared with the source.
  for (const [name, { text, written }] of pages) {
    if (!written) continue
    for (const [, target, anchor] of text.matchAll(/\]\(([\w-]+)\.md(#[^)]*)?\)/g)) {
      const page = pages.get(target)
      if (!page?.written) problems.push(`${language.code}/${name}: links to ${target}, which is not written`)
      else if (anchor && isElsewhere(target)) {
        const slugger = new GithubSlugger()
        if (!headings(page.text).some((h) => '#' + slugger.slug(h[2]) === anchor)) problems.push(`${language.code}/${name}: no heading ${target}${anchor}`)
      }
    }
  }
  for (const [name, { written }] of pages) {
    if (isElsewhere(name)) continue
    const built = existsSync(`dist${addressOf(language, name)}index.html`)
    if (written !== built) problems.push(`${language.code}/${name}: ${built ? 'built but not written' : 'not built'}`)
  }
}

// Every link of the built pages. On the official site, only the pages that belong there.
const others = new Set(site.languages.flatMap((l) => [site.address + homeOf(l.code), ...Object.keys(site.elsewhere).filter((name) => !isMissing(name)).map((name) => addressOf(l, name))]))
const built = new Map(globSync('dist/**/*.html').map((f) => {
  const html = readFileSync(f, 'utf8')
  return ['/' + f.slice(5).replace(/index\.html$/, ''), { html, ids: new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])) }]
}))
let count = 0
for (const [from, { html }] of built) {
  for (const [, href] of html.matchAll(/<(?:a|link)\b[^>]*?\shref="([^"]*)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&').replaceAll('&#38;', '&'), site.address + from)
    if (url.origin !== site.address) continue
    count++
    if (others.has(url.origin + url.pathname)) continue
    if (!url.pathname.startsWith(site.base + '/')) { problems.push(`${from}: ${href} is not on the official site yet`); continue }
    const [path, anchor] = [decodeURIComponent(url.pathname), decodeURIComponent(url.hash.slice(1))]
    const page = built.get(path)
    if (!page ? !existsSync('dist' + path) : anchor && !page.ids.has(anchor)) problems.push(`${from}: ${href} leads nowhere`)
  }
}
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1) }
console.log(`${built.size} pages and ${count} links are in order`)
