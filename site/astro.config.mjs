import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import { addressOf, isElsewhere, isMissing, navigation, pagesOf, site } from './tools/docs.mjs'

const [main, ...others] = site.languages
const pages = new Map(site.languages.map((l) => [l.code, pagesOf(l)]))
const translated = (text) => ({ label: text(main), translations: Object.fromEntries(others.map((l) => [l.code, text(l)])) })
const link = (name) => {
  if (name === 'index') return { ...translated((l) => l.start), link: '/' }
  if (!isElsewhere(name)) return name
  // One address for every language here; Sidebar.astro puts in the one of the language.
  return { ...translated((l) => pages.get(l.code).get(name).title), link: addressOf(main, name) }
}

export default defineConfig({
  site: site.address,
  base: site.base,
  // The whole of dist/ is joined with the official site, so the folder of the base is part of it.
  outDir: './dist' + site.base,
  trailingSlash: 'always',
  integrations: [starlight({
    title: Object.fromEntries(site.languages.map((l) => [l.code, l.title])),
    favicon: '/icon-18568ecc.svg',
    defaultLocale: main.code,
    locales: Object.fromEntries(site.languages.map((l) => [l.code, { label: l.name, lang: l.code }])),
    components: Object.fromEntries(['Header', 'LanguageSelect', 'MobileMenuFooter', 'MobileMenuToggle', 'PageTitle', 'Search', 'Sidebar', 'SiteTitle', 'ThemeSelect'].map((c) => [c, `./src/components/${c}.astro`])),
    customCss: ['./src/styles/petalbook.css'],
    head: [
      { tag: 'style', content: '@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }' },
      { tag: 'link', attrs: { rel: 'expect', href: '#_top', blocking: 'render' } },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: site.base + '/brand/touch-icon.png' } },
      { tag: 'link', attrs: { rel: 'preload', href: site.base + '/fonts/geist-latin-wght-normal.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
    ],
    // Pages that are not written stay out of the build, so they and the sections they leave empty stay out of here;
    // so do pages that the official site does not have yet.
    sidebar: navigation.groups
      .map((g) => ({ ...g, pages: g.pages.filter((name) => pages.get(main.code).get(name)?.written && !isMissing(name)) }))
      .filter((g) => g.pages.length)
      .map((g) => ({ label: g[main.code], translations: Object.fromEntries(others.map((l) => [l.code, g[l.code]])), items: g.pages.map(link) })),
  })],
})
