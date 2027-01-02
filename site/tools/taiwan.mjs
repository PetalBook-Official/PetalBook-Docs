// Turns the Simplified Chinese texts into Traditional Chinese with the words of Taiwan. Nobody writes or edits zh-TW:
// change zh-CN, or taiwan/own-words.txt. The converter and the list of the product are copies, see README.md. The
// official site converts its texts with this file too.
import { readFileSync } from 'node:fs'
import GithubSlugger from 'github-slugger'
import { converter, parseWords, toTaiwan, words } from '../taiwan/convert.ts'

const own = parseWords(readFileSync(new URL('../taiwan/own-words.txt', import.meta.url), 'utf8'))

/** How texts and the values of JSON are turned. `more` is a list as own-words.txt, for the texts of another repository. */
export const withWords = (more = '') => {
  const added = new Map([...own, ...parseWords(more)])
  const convert = converter(new Map([...words, ...added]))
  // A name in 「」 is one of the interface, so only the list of the product decides it. A name that stands for two things
  // there has an entry of its own, with its marks.
  const taiwan = (text) => {
    const names = []
    return convert(text.replace(/「([^「」\n]+)」/g, (whole, name) => `「\u{E000}${names.push(added.get(whole)?.slice(1, -1) ?? toTaiwan(name)) - 1}\u{E001}」`))
      .replace(/\u{E000}(\d+)\u{E001}/gu, (_, n) => names[n])
  }
  const taiwanValue = (value) => typeof value === 'string' ? taiwan(value)
    : Array.isArray(value) ? value.map(taiwanValue)
      : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, taiwanValue(v)])) : value
  return { taiwan, taiwanValue }
}
export const { taiwan, taiwanValue } = withWords()

const anchors = (text) => {
  const slugger = new GithubSlugger()
  return [...text.replace(/^```[\s\S]*?^```/gm, '').matchAll(/^#{2,6} (.+)$/gm)].map((m) => '#' + slugger.slug(m[1]))
}

/** The pages of zh-CN, by name, as those of zh-TW. The anchors follow the headings they point to. */
export const taiwanPages = (pages) => {
  const texts = new Map([...pages].map(([name, text]) => [name, taiwan(text)]))
  const moved = new Map([...pages].map(([name, text]) => {
    const to = anchors(texts.get(name))
    return [name, new Map(anchors(text).map((from, i) => [from, to[i]]))]
  }))
  const links = /\]\(([\w-]+\.md)?(#[^)]*)\)/g
  return new Map([...pages].map(([name, text]) => {
    const targets = [...text.matchAll(links)].map(([, file, anchor]) => {
      const to = moved.get(file ? file.slice(0, -3) : name)?.get(anchor)
      if (!to) throw new Error(`zh-CN/${name}.md: no heading ${file ?? ''}${anchor}`)
      return to
    })
    let n = 0
    return [name, texts.get(name).replace(links, (_, file = '') => `](${file}${targets[n++]})`)]
  }))
}
