// src/payload.config.ts
// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import sharp from 'sharp';

import { Admins } from './collections/Admins';
import { Internships } from './collections/Internships';
<<<<<<< HEAD
import { User_Resources } from './collections/User-Resources';  // Updated import
import { SEO } from './collections/SEO';
import { ClientResources } from './collections/Client-Resources';  // Updated import

export const mainDB = mongoose.createConnection(process.env.MAIN_DB_URI || '', { autoIndex: false });
export const clientDB = mongoose.createConnection(process.env.CLIENT_DB_URI || '', { autoIndex: false });
export const userDB = mongoose.createConnection(process.env.USER_DB_URI || '', { autoIndex: false });

export const ensureUserDBConnected = () =>
  new Promise<void>((resolve, reject) => {
    if (userDB.readyState === 1) resolve();
    else {
      userDB.once('connected', resolve);
      userDB.once('error', reject);
    }
  });

// Run synchronously at startup
(async () => {
  await ensureUserDBConnected();
  console.log('Connected to userDB');
  await userDB.collection('users').createIndex({ userId: 1 }, { unique: true });
  await userDB.collection('applications').createIndex({ userId: 1, jobId: 1 }, { unique: true });
  console.log('Indexes created successfully on userDB');
})();

userDB.on('error', (error) => console.error('userDB connection error:', error));
userDB.on('disconnected', () => console.log('userDB disconnected'));
userDB.on('reconnected', () => console.log('userDB reconnected'));
=======
import { ClientResources } from './collections/Client-Resources';
import { User_Resources } from './collections/User-Resources';
import { SEO } from './collections/SEO';
import Blogs from './collections/Blogs'; // Ensure this import Z
>>>>>>> 9d6f67c81f0c9d0a3625abc5606df804c55aaefa

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
<<<<<<< HEAD
  admin: { user: Admins.slug, importMap: { baseDir: path.resolve(dirname) } },
  collections: [Admins, User_Resources, SEO, ClientResources, Internships],
=======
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
    Blogs, // Add the Blogs collection
    // Removed media and users collections as per your request
  ],
>>>>>>> 9d6f67c81f0c9d0a3625abc5606df804c55aaefa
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
});