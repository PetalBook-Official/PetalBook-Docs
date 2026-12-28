// Joins the home page and the documentation into one folder to publish:
//   node tools/join.mjs <dist of the official site> <folder to publish>
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { site } from './addresses.mjs'

const [home, out] = process.argv.slice(2)
if (!home || !out) throw new Error('Usage: node tools/join.mjs <dist of the official site> <folder to publish>')
const read = (file) => existsSync(file) ? readFileSync(file, 'utf8').trimEnd() + '\n' : ''
const stop = (reason) => { throw new Error(`Not joined: ${reason}`) }
// The folder must be a release build, not the repository itself, which is private.
for (const name of ['.git', '.github', 'src', 'tools', 'site.json', 'README.md']) if (existsSync(`${home}/${name}`)) stop(`${home} holds ${name}; give the dist folder of a release build`)
if (existsSync(home + site.base)) stop(`the official site has a folder ${site.base} of its own`)
for (const { code } of site.languages) {
  if (!existsSync(`${home}/${code}/index.html`)) stop(`the official site has no /${code}/`)
  for (const [name, on] of Object.entries(site.elsewhere)) if (on && !existsSync(`${home}/${code}/${name}/index.html`)) stop(`site.json says that the official site has /${code}/${name}/, but it does not`)
}
// Rules add up on the host, and two policies would both apply.
let rule = ''
for (const line of read(`${home}/_headers`).split('\n').filter((l) => l.trim() && !l.trim().startsWith('#'))) {
  if (!/^\s/.test(line)) rule = line.trim().replace(/^https?:\/\/[^/]*/, '')
  else if (/^\s+content-security-policy\s*:/i.test(line)) {
    const parts = rule.split(/\*|:\w+/).map((p) => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    if (new RegExp(`^${parts.join('.*')}$`).test(`${site.base}/en-US/`)) stop(`the official site has a content security policy for ${rule}, which would also apply to the documentation`)
  }
}
// Once more, so that a documentation build that failed its check is never published.
await import('./check.mjs')

rmSync(out, { recursive: true, force: true })
cpSync(home, out, { recursive: true })
cpSync('dist' + site.base, out + site.base, { recursive: true })
for (const file of ['_headers', '_redirects']) writeFileSync(`${out}/${file}`, [read(`${home}/${file}`), read(`dist/${file}`)].filter(Boolean).join('\n'))
const map = `Sitemap: ${site.address}${site.base}/sitemap-index.xml\n`
const robots = read(`${home}/robots.txt`)
writeFileSync(`${out}/robots.txt`, robots.includes(map) ? robots : robots + map)
console.log(`${out} is ready to publish`)
