import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField, wpMigrationFields } from '../fields/locale'
import { discussionFields } from '../fields/discussion'
import { seoFields } from '../fields/seo'

export const Articles: CollectionConfig = {
  slug: 'articles',
  dbName: nl('articles'),
  labels: {
    singular: 'Article',
    plural: 'Articles / News',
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
      name: 'tag',
      type: 'text',
    },
    {
      name: 'readTime',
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
      name: 'publicationType',
      type: 'select',
      options: [
        { label: 'Article', value: 'article' },
        { label: 'News', value: 'news' },
        { label: 'Research', value: 'research' },
        { label: 'Guide', value: 'guide' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Optional publication type for the article catalog filters.',
      },
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      filterOptions: () => ({
        kind: { equals: 'article' },
      }),
      admin: {
        description: 'Main categories and subcategories. Existing links stay selected when the article is edited.',
      },
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      filterOptions: ({ siblingData }) => {
        const locale = siblingData && typeof siblingData === 'object' && 'locale' in siblingData ? siblingData.locale : null
        return typeof locale === 'string' ? { locale: { equals: locale } } : true
      },
      admin: {
        description: 'Optional tags. Tags do not replace categories.',
      },
    },
    ...discussionFields,
    ...seoFields,
  ],
}
