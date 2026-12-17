import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { localeField } from '../fields/locale'

const navLinkFields = [
  {
    name: 'label',
    type: 'text' as const,
    required: true,
  },
  {
    name: 'href',
    type: 'text' as const,
  },
]

export const NavigationMenus: CollectionConfig = {
  slug: 'navigation-menus',
  dbName: nl('nav_menus'),
  labels: {
    singular: 'Navigation menu',
    plural: 'Navigation / Menus',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'locale', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    localeField,
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'navId',
          type: 'text',
          required: true,
        },
        ...navLinkFields,
        {
          name: 'columns',
          type: 'array',
          fields: [
            {
              name: 'heading',
              type: 'group',
              fields: navLinkFields,
            },
            {
              name: 'items',
              type: 'array',
              fields: navLinkFields,
            },
          ],
        },
        {
          name: 'groups',
          type: 'array',
          fields: [
            {
              name: 'heading',
              type: 'text',
            },
            {
              name: 'items',
              type: 'array',
              fields: navLinkFields,
            },
          ],
        },
      ],
    },
  ],
}
