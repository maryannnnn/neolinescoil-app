import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField, wpMigrationFields } from '../fields/locale'
import { discussionFields } from '../fields/discussion'
import { seoFields } from '../fields/seo'

export const Pages: CollectionConfig = {
  slug: 'pages',
  dbName: nl('pages'),
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'locale', 'path', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    localeField,
    ...wpMigrationFields,
    {
      name: 'title',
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
      name: 'parent',
      type: 'relationship',
      relationTo: 'pages',
    },
    {
      name: 'excerpt',
      type: 'textarea',
    },
    {
      name: 'bodyHtml',
      type: 'textarea',
      maxLength: 5000000,
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'gallery',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
    },
    {
      name: 'isFront',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Home page for this language',
      },
    },
    ...discussionFields,
    ...seoFields,
  ],
}
