import { config as loadEnv } from 'dotenv'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Articles } from './collections/Articles'
import { Cases } from './collections/Cases'
import { Categories } from './collections/Categories'
import { Tags } from './collections/Tags'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { NavigationMenus } from './collections/NavigationMenus'
import { Pages } from './collections/Pages'
import { Redirects } from './collections/Redirects'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

loadEnv()

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'

export default buildConfig({
  serverURL: siteUrl,
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — Neolines CMS',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Pages,
    Services,
    Cases,
    Articles,
    Categories,
    Tags,
    NavigationMenus,
    Redirects,
    Leads,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    schemaName: 'neolines',
    disableCreateDatabase: true,
    push: process.env.PAYLOAD_DB_PUSH === 'true',
    transactionOptions: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  cors: [siteUrl],
  csrf: [siteUrl],
  sharp,
  plugins: [],
})
