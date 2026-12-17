import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField, wpMigrationFields } from '../fields/locale'
import { discussionFields } from '../fields/discussion'
import { seoFields } from '../fields/seo'

export const Cases: CollectionConfig = {
  slug: 'cases',
  dbName: nl('cases'),
  labels: {
    singular: 'Project',
    plural: 'Projects / Portfolio',
  },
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
      name: 'category',
      type: 'text',
    },
    {
      name: 'summary',
      type: 'textarea',
    },
    {
      name: 'bodyHtml',
      type: 'textarea',
      maxLength: 5000000,
    },
    {
      name: 'challenge',
      type: 'textarea',
    },
    {
      name: 'solution',
      type: 'textarea',
    },
    {
      name: 'impact',
      type: 'array',
      fields: [{ name: 'point', type: 'text', required: true }],
    },
    {
      name: 'stack',
      type: 'array',
      fields: [{ name: 'tag', type: 'text', required: true }],
    },
    {
      name: 'coverUrl',
      type: 'text',
      admin: {
        description: 'WordPress featured image, served from /media/wp.',
      },
    },
    {
      name: 'albumUrls',
      type: 'textarea',
      admin: {
        description: 'Photo album from the WordPress Responsive Lightbox gallery. JSON array of image URLs.',
      },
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
    ...discussionFields,
    ...seoFields,
  ],
}
