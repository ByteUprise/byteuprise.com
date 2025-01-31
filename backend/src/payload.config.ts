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
import Feedback from './collections/Feedback';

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
      validate: (value: string | string[] | null | undefined) => {
        if (Array.isArray(value)) {
          return value.every((v) => typeof v === 'string' && /^(http|https):\/\/[^ "\n]+$/.test(v))
            || 'Please enter valid URLs for all values.';
        }
        if (typeof value !== 'string') {
          return 'Value must be a string.';
        }
        const urlPattern = /^(http|https):\/\/[^ "\n]+$/;
        return urlPattern.test(value) || 'Please enter a valid URL.';
      },
    },
  ],
};

// Define the Blogs collection
const Blogs: CollectionConfig = {
  slug: 'blogs',
  labels: {
    singular: 'Blog',
    plural: 'Blogs',
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'richText', // or 'textarea' if you prefer plain text
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users', // Assuming you have a users collection
      required: true,
    },
    {
      name: 'publishedDate',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true, // Make the slug unique for each blog
    },
    {
      name: 'tags',
      type: 'array',
      // Corrected here: Define the array field type correctly
      fields: [
        {
          name: 'tag',
          type: 'text',
        },
      ],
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
      validate: (value: string | string[] | null | undefined) => {
        if (Array.isArray(value)) {
          return value.every((v) => typeof v === 'string' && /^(http|https):\/\/[^ "\n]+$/.test(v))
            || 'Please enter valid URLs for all values.';
        }
        if (typeof value !== 'string') {
          return 'Value must be a string.';
        }
        const urlPattern = /^(http|https):\/\/[^ "\n]+$/;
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

// Define the SEO collection
const SEO: CollectionConfig = {
  slug: 'seo', // API endpoint will be `/api/seo`
  labels: {
    singular: 'SEO',
    plural: 'SEO',
  },
  admin: {
    useAsTitle: 'pageTitle',
  },
  fields: [
    {
      name: 'pageTitle',
      type: 'text',
      required: true,
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      required: true,
    },
    {
      name: 'metaKeywords',
      type: 'text',
    },
    {
      name: 'ogTitle',
      type: 'text',
    },
    {
      name: 'ogDescription',
      type: 'textarea',
    },
    {
      name: 'ogImage',
      type: 'upload',
      relationTo: 'media', // Assuming you have a media collection for images
    },
    {
      name: 'robots',
      type: 'text',
    },
    {
      name: 'canonicalUrl',
      type: 'text',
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
    Resources,
    SEO, // Add SEO collection here
    Blogs, // Add Blogs collection here
    Feedback, // Add Feedback collection here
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
