// The address of each page. Also used by the components, so nothing here reads files.
import site from '../site.json' with { type: 'json' }

export { site }
export const isElsewhere = (name) => name in site.elsewhere
/** Switched on in site.json when the official site has the page. Until then nothing links to it. */
export const isMissing = (name) => site.elsewhere[name] === false

/** The home page of the official site, on the same host. */
export const homeOf = (code) => `/${code}/`

/** The address of a page: in the documentation, or on the official site for the rules and the legal pages. */
export const addressOf = (language, name) => isElsewhere(name)
  ? `${site.address}/${language.code}/${name}/`
  : `${site.base}/${language.code}/${name === 'index' ? '' : name + '/'}`
