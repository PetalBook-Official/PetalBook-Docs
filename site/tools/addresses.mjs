// The address of each page. Also used by the components, so nothing here reads files.
import site from '../site.json' with { type: 'json' }

export { site }
export const isElsewhere = (name) => site.elsewhere.pages.includes(name)

/** The address of a page: on this site, or on the official site for the rules and the legal pages. */
export const addressOf = (language, name) => {
  const path = ['', language.path, name === 'index' ? '' : name].filter((p, i) => i === 0 || p).join('/') + '/'
  return isElsewhere(name) ? site.elsewhere.address + path : path
}
