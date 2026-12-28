import { defineCollection } from 'astro:content'
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
export const collections = {
  docs: defineCollection({
    // The address keeps the capitals of the language, as in the rest of the product.
    loader: docsLoader({ generateId: ({ entry }) => entry.replace(/(\/index)?\.md$/, '') }),
    schema: docsSchema(),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
}
