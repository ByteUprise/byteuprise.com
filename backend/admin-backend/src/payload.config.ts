// payload.config.ts
// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Admins } from './collections/Admins'
import { Internships } from './collections/Internships'
import { Resources } from './collections/Resources'
<<<<<<< HEAD
import { SEO } from './collections/SEO' // Add this import
=======
 
>>>>>>> 13fdda248b48086b011030887ba72d549580a825

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Admins.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
<<<<<<< HEAD
  collections: [Admins, Internships, Resources, SEO], // Add SEO here
=======
  collections: [Admins, Internships, Resources],  
>>>>>>> 13fdda248b48086b011030887ba72d549580a825
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})