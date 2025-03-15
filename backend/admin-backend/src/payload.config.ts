import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
require('dotenv').config();

import { Admins } from './collections/Admins'
import { Internships } from './collections/Internships'
import { Resources } from './collections/Resources'

import mongoose from 'mongoose'
// resources - Client

export const mainDB = mongoose.createConnection(process.env.MAIN_DB_URI || '');
export const clientDB = mongoose.createConnection(process.env.CLIENT_DB_URI || '');
export const userDB = mongoose.createConnection(process.env.USER_DB_URI || '');

userDB.on('connected', async () => {
  console.log('Connected to userDB');
  await userDB.collection('users').createIndex({ userId: 1 }, { unique: true });
  await userDB.collection('applications').createIndex({ userId: 1, jobId: 1 }, { unique: true });
});
import { SEO } from './collections/SEO'


const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Admins.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },




  collections: [Admins, Internships, Resources, SEO],


  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.MAIN_DB_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})