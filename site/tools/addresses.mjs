// The address of each page. Also used by the components, so nothing here reads files.
import site from '../site.json' with { type: 'json' }

export { site }
export const isElsewhere = (name) => site.elsewhere.includes(name)

/** The address of a page: in the documentation, or on the official site for the rules and the legal pages. */
export const addressOf = (language, name) => isElsewhere(name)
  ? `${site.address}/${language.code}/${name}/`
  : `${site.base}/${language.code}/${name === 'index' ? '' : name + '/'}`
