// Joins the home page and the documentation into one folder to publish:
//   node tools/join.mjs <dist of the official site> <folder to publish>
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { site } from './addresses.mjs'

const [home, out] = process.argv.slice(2)
if (!home || !out) throw new Error('Usage: node tools/join.mjs <dist of the official site> <folder to publish>')
const read = (file) => existsSync(file) ? readFileSync(file, 'utf8').trimEnd() + '\n' : ''
const stop = (reason) => { throw new Error(`Not joined: ${reason}`) }
for (const { code } of site.languages) {
  if (!existsSync(`${home}/${code}/index.html`)) stop(`the official site has no /${code}/`)
  if (!existsSync(`dist${site.base}/${code}/index.html`)) stop('build the documentation first')
}
if (existsSync(home + site.base)) stop(`the official site has a folder ${site.base} of its own`)
// Rules add up on the host, and two policies would both apply.
if (/^\/\*\s*\n(?:[ \t]+.*\n)*?[ \t]+Content-Security-Policy:/m.test(read(`${home}/_headers`))) stop('the official site has a content security policy for /*, which would also apply to the documentation')

rmSync(out, { recursive: true, force: true })
cpSync(home, out, { recursive: true })
cpSync('dist' + site.base, out + site.base, { recursive: true })
for (const file of ['_headers', '_redirects']) writeFileSync(`${out}/${file}`, [read(`${home}/${file}`), read(`dist/${file}`)].filter(Boolean).join('\n'))
const map = `Sitemap: ${site.address}${site.base}/sitemap-index.xml\n`
const robots = read(`${home}/robots.txt`)
writeFileSync(`${out}/robots.txt`, robots.includes(map) ? robots : robots + map)
console.log(`${out} is ready to publish`)
