// The documentation as the build reads it: the navigation, and the pages of each language.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { taiwanPages, taiwanValue } from './taiwan.mjs'

export * from './addresses.mjs'

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8')
const listed = JSON.parse(read('../../navigation.json'))
const labelled = (entry) => ({ ...entry, 'zh-TW': taiwanValue(entry['zh-CN']) })
export const navigation = { areas: listed.areas.map(labelled), groups: listed.groups.map(labelled) }

const textsOf = (code) => new Map(readdirSync(fileURLToPath(new URL(`../../${code}`, import.meta.url)))
  .filter((f) => f.endsWith('.md'))
  .map((f) => [f.slice(0, -3), read(`../../${code}/${f}`)]))

/** Every page of a language: name, text, title, and whether it is written. A language with "from" is made from that one. */
export const pagesOf = ({ code, from }) => new Map([...from ? taiwanPages(textsOf(from)) : textsOf(code)]
  .map(([name, text]) => {
    const front = text.split('\n---')[0]
    return [name, { text, title: front.match(/^title: (.+)$/m)?.[1], written: !/^draft: true$/m.test(front) }]
  }))
