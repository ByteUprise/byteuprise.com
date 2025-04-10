// src/payload.config.ts
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import sharp from 'sharp';

import { Admins } from './collections/Admins';
import { Internships } from './collections/Internships';
import { ClientResources } from './collections/Client-Resources';
import { User_Resources } from './collections/User-Resources';
import { SEO } from './collections/SEO';
import Blogs from './collections/Blogs';
// import { LearningMaterial } from './collections/LearningMaterial';
 import { EBooks } from './collections/EBooks';
 import { Webinar } from './collections/Webinar';
import { Media } from './collections/Media';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Admins.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Admins,
    Internships,
    ClientResources,
    User_Resources,
    SEO,
    Blogs,
    Media,
    Webinar,
    EBooks,
  
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
});