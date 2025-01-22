import { CollectionConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

// Import your collections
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

// Define the Resources collection
const Resources: CollectionConfig = {
  slug: 'resources', // API endpoint will be `/api/resources`
  labels: {
    singular: 'Resource',
    plural: 'Resources',
  },
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true, // Publicly accessible for reading resources
    create: ({ req: { user } }) => user?.role === 'admin', // Only admins can create
    update: ({ req: { user } }) => user?.role === 'admin', // Only admins can update
    delete: ({ req: { user } }) => user?.role === 'admin', // Only admins can delete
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
      name: 'category',
      type: 'select',
      options: [
        { label: 'Roadmaps', value: 'roadmaps' },
        { label: 'Learning Materials', value: 'learning-materials' },
        { label: 'Guides', value: 'guides' },
      ],
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      required: true,
      validate: (value: string) => {
        const urlPattern = /^(http|https):\/\/[^ "]+$/;
        return urlPattern.test(value) || 'Please enter a valid URL.';
      },
    },
    {
      name: 'createdAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
      defaultValue: () => new Date().toISOString(),
    },
  ],
};

// Define path for file resolution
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
    Resources, // Add the Resources collection here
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
