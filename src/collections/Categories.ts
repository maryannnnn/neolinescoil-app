import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField } from '../fields/locale'

export const Categories: CollectionConfig = {
  slug: 'categories',
  dbName: nl('categories'),
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'locale', 'slug', 'kind', 'parent'],
    description: 'Article categories are managed separately for each language. Empty categories stay in the CMS and stay hidden on the site until a published article uses them.',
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
      filterOptions: () => ({
        kind: { equals: 'article' },
      }),
      admin: {
        description: 'Leave empty for a main category. Choose a main category to make this a subcategory. A third level is not used.',
      },
    },
    {
      name: 'longTitle',
      type: 'text',
      admin: {
        description: 'Used as the category page H1 when filled. Otherwise the category name is used.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      admin: {
        description: 'Short description for the category card and the top of the category page. Fill this when the category receives its first published article.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Full description shown on the category page. Leave empty to hide the block.',
      },
    },
    {
      name: 'imageUrl',
      type: 'text',
      admin: {
        description: 'Category image URL, for example /media/wp/2024/01/photo.jpg.',
      },
    },
    {
      name: 'metaTitle',
      type: 'text',
    },
    {
      name: 'metaDescription',
      type: 'textarea',
    },
  ],
}
