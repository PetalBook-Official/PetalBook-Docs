// The documentation as the build reads it: the navigation, and the pages of each language.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export * from './addresses.mjs'

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8')
export const navigation = JSON.parse(read('../../navigation.json'))

/** Every page of a language: name, text, title, and whether it is written. */
export const pagesOf = (language) => new Map(readdirSync(fileURLToPath(new URL(`../../${language.folder}`, import.meta.url)))
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const text = read(`../../${language.folder}/${f}`)
    const front = text.split('\n---')[0]
    return [f.slice(0, -3), { text, title: front.match(/^title: (.+)$/m)?.[1], written: !/^draft: true$/m.test(front) }]
  }))
