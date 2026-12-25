import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField } from '../fields/locale'

export const Tags: CollectionConfig = {
  slug: 'tags',
  dbName: nl('tags'),
  labels: {
    singular: 'Tag',
    plural: 'Article tags',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'locale', 'slug'],
    description: 'Additional labels for articles. Tags do not replace categories.',
  },
  access: {
    read: () => true,
  },
  fields: [
    localeField,
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      index: true,
    },
  ],
}
