import { CollectionConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

import { Users } from './collections/Users';
import { Media } from './collections/Media';

// Define the Internship collection
const Internships: CollectionConfig = {
  slug: 'internships',  
  labels: {
    singular: 'Internship',
    plural: 'Internships',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'duration',
      type: 'number',
      required: true,
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'stipend',
      type: 'number',
    },
    {
      name: 'company',
      type: 'text',
      required: true,
    },
    {
      name: 'applyLink',
      type: 'text',
      required: true,
      validate: (value: string) => {
        if (typeof value !== 'string') {
          return 'Value must be a string.';
        }
        const urlPattern = /^(http|https):\/\/[^ "]+$/;
        return urlPattern.test(value) || 'Please enter a valid URL.';
      },
    },
  ],
};

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Internships, 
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
    
  ],
});
