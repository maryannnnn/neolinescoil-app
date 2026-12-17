import type { CollectionConfig } from 'payload'

import { nl } from '../cms/nlTable'

export const Leads: CollectionConfig = {
  slug: 'leads',
  dbName: nl('leads'),
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'contact', 'goal', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: () => true,
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      required: true,
    },
    {
      name: 'contact',
      type: 'text',
      required: true,
    },
    {
      name: 'goal',
      type: 'text',
    },
    {
      name: 'locale',
      type: 'select',
      enumName: 'nl_lead_locale',
      options: [
        { label: 'English', value: 'en' },
        { label: 'Русский', value: 'ru' },
        { label: 'עברית', value: 'he' },
      ],
    },
  ],
}
