import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField } from '../fields/locale'

export const Categories: CollectionConfig = {
  slug: 'categories',
  dbName: nl('categories'),
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'locale', 'slug', 'kind'],
  },
  access: {
    read: () => true,
  },
  fields: [
    localeField,
    {
      name: 'wpId',
      type: 'number',
      unique: true,
      index: true,
      admin: { position: 'sidebar', readOnly: true },
    },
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
    {
      name: 'kind',
      type: 'select',
      required: true,
      options: [
        { label: 'Article', value: 'article' },
        { label: 'Service', value: 'service' },
        { label: 'Project', value: 'project' },
        { label: 'Page', value: 'page' },
      ],
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
    },
  ],
}
