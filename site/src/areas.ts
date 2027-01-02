// The large areas at the top, each with its sections, as they stand in the sidebar of this page.
import navigation from './generated/navigation.json'
import { addressOf, site } from '../tools/addresses.mjs'

type Link = { label: string; href: string; isCurrent: boolean }
type Entry = Link & { type: string; entries: Link[] }

export const areasOf = ({ lang, sidebar }: { lang: string; sidebar: unknown[] }) => {
  const code = lang as 'en-US' | 'zh-CN' | 'zh-TW'
  // The rules and legal pages are on the official site, where each language has its own address.
  const elsewhere = new Map(Object.keys(site.elsewhere).map((name: string) => [addressOf(site.languages[0], name), addressOf({ code }, name)]))
  const sections = new Map((sidebar as Entry[]).map((s) => [s.label, s.entries.map((e) => ({ label: e.label, href: elsewhere.get(e.href) ?? e.href, isCurrent: e.isCurrent }))]))
  return navigation.areas.map((area) => {
    const own = navigation.groups
      .filter((g) => area.groups.includes(g.id) && sections.has(g[code]))
      .sort((a, b) => area.groups.indexOf(a.id) - area.groups.indexOf(b.id))
      .map((g) => ({ label: g[code], links: sections.get(g[code])! }))
    return { label: area[code], sections: own, isCurrent: own.some((s) => s.links.some((l) => l.isCurrent)) }
  }).filter((area) => area.sections.length)
}
