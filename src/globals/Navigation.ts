import type { GlobalConfig } from 'payload'

import { nl } from '../cms/nlTable'

const navLinkFields = [
  {
    name: 'label',
    type: 'text' as const,
    required: true,
    localized: true,
  },
  {
    name: 'href',
    type: 'text' as const,
  },
]

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  dbName: nl('navigation'),
  label: 'Navigation / Menus',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      labels: {
        singular: 'Top item',
        plural: 'Top items',
      },
      fields: [
        {
          name: 'navId',
          type: 'text',
          required: true,
          admin: {
            description: 'Stable id, e.g. services, company',
          },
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
              localized: true,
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
