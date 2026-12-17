import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'

export const Users: CollectionConfig = {
  slug: 'users',
  dbName: nl('users'),
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
}
