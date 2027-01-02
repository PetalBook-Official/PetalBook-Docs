// After the build: addresses without a language, one page for addresses that do not exist, the Chinese fonts cut to
// the characters of the pages, and the headers for the host.
import { createHash } from 'node:crypto'
import { globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import subsetFont from 'subset-font'
import { addressOf, site } from './addresses.mjs'

const dist = 'dist' + site.base

// The host shows 404.html, in every language, for every address that does not exist. It has no address of its own.
for (const f of globSync(`${dist}/*/404`)) rmSync(f, { recursive: true })
writeFileSync(`${dist}/404.html`, readFileSync(`${dist}/404.html`, 'utf8').replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, ''))
for (const f of globSync(`${dist}/sitemap-*.xml`)) writeFileSync(f, readFileSync(f, 'utf8').replace(/<url><loc>[^<]*\/404\/<\/loc>.*?<\/url>/g, ''))

// An address without a language leads to the reader's: the one chosen before, else the browser's, else the first one.
// The official site does the same at its root, with the same entry in localStorage.
const [main] = site.languages
const chooser = (name) => `<!DOCTYPE html>
<html lang="${main.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>(() => {
  const codes = ${JSON.stringify(site.languages.map((l) => l.code))};
  let chosen = null;
  try { chosen = localStorage.getItem('language'); } catch { /* storage is switched off */ }
  const main = (code) => code.toLowerCase().split('-')[0];
  const script = (code) => { try { const l = new Intl.Locale(code).maximize(); return l.language + '-' + l.script; } catch { return code; } };
  const find = (wanted) => codes.find((c) => c.toLowerCase() === wanted.toLowerCase())
    ?? codes.find((c) => script(c) === script(wanted)) ?? codes.find((c) => main(c) === main(wanted));
  const to = codes.includes(chosen) ? chosen : (navigator.languages ?? []).map(find).find(Boolean) ?? codes[0];
  document.documentElement.className = 'going';
  location.replace('${site.base}/' + to + location.pathname.slice(${site.base.length}) + location.search + location.hash);
})();</script>
<title>${main.title}</title>
<meta name="color-scheme" content="light dark">
<link rel="canonical" href="${site.address + addressOf(main, name)}">
${site.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${site.address + addressOf(l, name)}">`).join('\n')}
<link rel="icon" type="image/svg+xml" href="${site.base}/icon-18568ecc.svg">
<style>.going body { visibility: hidden; } body { display: grid; gap: 1rem; place-content: center; min-height: 90vh; font: 1.125rem system-ui, sans-serif; }</style>
</head>
<body>
${site.languages.map((l) => `<a href="${addressOf(l, name)}" lang="${l.code}">${l.title}</a>`).join('\n')}
</body>
</html>
`

const names = globSync(`${dist}/${main.code}/*/index.html`).map((f) => f.split('/').at(-2))
for (const name of ['index', ...names]) {
  const folder = name === 'index' ? dist : `${dist}/${name}`
  mkdirSync(folder, { recursive: true })
  writeFileSync(`${folder}/index.html`, chooser(name))
}

// Short and lower-case forms of the languages; the short one is of the first language that has it. The host tells
// capitals apart.
const short = (code) => code.split('-')[0]
writeFileSync('dist/_redirects', site.languages.flatMap(({ code }, i) => [code.toLowerCase(), ...site.languages.findIndex((l) => short(l.code) === short(code)) === i ? [short(code)] : []]
  .flatMap((form) => [`${site.base}/${form} ${site.base}/${code}/ 301`, `${site.base}/${form}/* ${site.base}/${code}/:splat 301`]))
  .sort((a, b) => a.includes('*') - b.includes('*')).join('\n') + '\n')

const pages = globSync(`${dist}/**/*.html`).map((f) => readFileSync(f, 'utf8'))

// Traditional Chinese has a font of its own; the other pages need the Simplified one, if only for the names of the
// languages. The strings of the search are in the pages too, as attributes.
const marks = '“”‘’…—·、。，？！：；（）「」'
const { resolve } = createRequire(import.meta.url)
mkdirSync(`${dist}/fonts`, { recursive: true })
for (const [form, own] of [['SC', (page) => !page.includes('<html lang="zh-TW"')], ['TC', (page) => page.includes('<html lang="zh-TW"')]]) {
  const text = pages.filter(own).join('').replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  const characters = [...new Set(text + marks)].filter((c) => c.codePointAt(0) > 0x2e7f || marks.includes(c)).join('')
  for (const [weight, name] of [[400, '400Regular'], [500, '500Medium'], [600, '600SemiBold']]) {
    const font = readFileSync(resolve(`@expo-google-fonts/noto-sans-${form.toLowerCase()}/${name}/NotoSans${form}_${name}.ttf`))
    const cut = await subsetFont(font, characters, { targetFormat: 'woff2' })
    writeFileSync(`${dist}/fonts/noto-sans-${form.toLowerCase()}-${weight}.woff2`, cut)
    console.log(`Noto Sans ${form} ${weight}: ${characters.length} characters, ${cut.length} bytes`)
  }
}

// Only the scripts of this build may run. The search needs WebAssembly.
const inline = new Set(pages.flatMap((p) => [...p.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter(Boolean)))
const hashes = [...inline].map((s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`)
// The host of the site adds its own statistics to every page. What they send goes to this address, under /cdn-cgi/.
const statistics = 'https://static.cloudflareinsights.com/beacon.min.js/'
const policy = ["default-src 'self'", `script-src 'self' 'wasm-unsafe-eval' ${statistics} ${hashes.join(' ')}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:",
  "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"].join('; ')
const line = `  Content-Security-Policy: ${policy}`
if (line.length > 2000) throw new Error(`The policy has ${line.length} characters; the host takes 2000 in a line.`)
writeFileSync('dist/_headers', `${site.base}/*
${line}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), geolocation=(), microphone=()

${site.base}/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`)
console.log(`${hashes.length} scripts in the policy, ${line.length} characters`)
