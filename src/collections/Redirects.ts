import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  dbName: nl('redirects'),
  admin: {
    useAsTitle: 'from',
    defaultColumns: ['from', 'to', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'from',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'to',
      type: 'text',
      required: true,
    },
    {
      name: 'permanent',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
