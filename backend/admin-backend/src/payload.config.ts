// src/payload.config.ts

// External Imports
import mongoose from 'mongoose';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import sharp from 'sharp';

// Collection Imports
import { Admins } from './collections/Admins';
import { Internships } from './collections/Internships';
import { User_Resources } from './collections/User-Resources';
import { SEO } from './collections/SEO';
import { ClientResources } from './collections/Client-Resources';
import Blogs from './collections/Blogs';
import { Media } from './collections/Media';
import Webinars from './collections/webinar';
import LearningMaterial from './collections/learningmaterial';
import EBooks from './collections/ebooks';
import Jobs from './collections/Jobs';
import { runJob } from 'node_modules/payload/dist/queues/operations/runJobs/runJob';
// Resolve file paths
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// MongoDB Connections
export const mainDB = mongoose.createConnection(process.env.MAIN_DB_URI || '', { autoIndex: false });
export const clientDB = mongoose.createConnection(process.env.CLIENT_DB_URI || '', { autoIndex: false });
export const userDB = mongoose.createConnection(process.env.USER_DB_URI || '', { autoIndex: false });

// Ensure userDB connection
export const ensureUserDBConnected = () =>
  new Promise<void>((resolve, reject) => {
    if (userDB.readyState === 1) resolve();
    else {
      userDB.once('connected', resolve);
      userDB.once('error', reject);
    }
  });

// Run asynchronously at startup
(async () => {
  await ensureUserDBConnected();
  console.log('Connected to userDB');
  await userDB.collection('users').createIndex({ userId: 1 }, { unique: true });
  await userDB.collection('applications').createIndex({ userId: 1, jobId: 1 }, { unique: true });
  console.log('Indexes created successfully on userDB');
})();

// userDB event listeners
userDB.on('error', (error) => console.error('userDB connection error:', error));
userDB.on('disconnected', () => console.log('userDB disconnected'));
userDB.on('reconnected', () => console.log('userDB reconnected'));

// Payload Configuration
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
    Webinars,
    LearningMaterial,
    EBooks,
    Jobs,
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
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
});
