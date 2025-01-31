// import { CollectionConfig, defaults } from 'payload';
// import { mongooseAdapter } from '@payloadcms/db-mongodb';
// import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
// import { lexicalEditor } from '@payloadcms/richtext-lexical';
// import path from 'path';
// import { buildConfig } from 'payload';
// import { fileURLToPath } from 'url';
// import sharp from 'sharp';
// const filename = fileURLToPath(import.meta.url);
// const dirname = path.dirname(filename);

// // Import your collections
// import { Users } from './collections/Users';
// import { Media } from './collections/Media';
// import UserStats from './collections/UserStats'; // Corrected import path
// import Blogview  from './collection/Blogview';

// // Define the Internship collection
// const Internships: CollectionConfig = {
//   slug: 'internships',
//   labels: {
//     singular: 'Internship',
//     plural: 'Internships',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'description',
//       type: 'textarea',
//       required: true,
//     },
//     {
//       name: 'duration',
//       type: 'number',
//       required: true,
//     },
//     {
//       name: 'location',
//       type: 'text',
//     },
//     {
//       name: 'stipend',
//       type: 'number',
//     },
//     {
//       name: 'company',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'applyLink',
//       type: 'text',
//       required: true,
//       validate: (value: string | string[] | null | undefined) => {
//         if (Array.isArray(value)) {
//           return value.every((v) => typeof v === 'string' && /^(http|https):\/\/[^ "\n]+$/.test(v))
//             || 'Please enter valid URLs for all values.';
//         }
//         if (typeof value !== 'string') {
//           return 'Value must be a string.';
//         }
//         const urlPattern = /^(http|https):\/\/[^ "\n]+$/;
//         return urlPattern.test(value) || 'Please enter a valid URL.';
//       },
//     },
//   ],
// };

// // Define the Blogs collection
// const Blogs: CollectionConfig = {
//   slug: 'blogs',
//   labels: {
//     singular: 'Blog',
//     plural: 'Blogs',
//   },
//   admin: {
//     useAsTitle: 'title',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'content',
//       type: 'richText',
//       required: true,
//     },
//     {
//       name: 'author',
//       type: 'relationship',
//       relationTo: 'users',
//       required: true,
//     },
//     {
//       name: 'publishedDate',
//       type: 'date',
//       defaultValue: () => new Date().toISOString(),
//     },
//     {
//       name: 'slug',
//       type: 'text',
//       required: true,
//       unique: true,
//     },
//     {
//       name: 'tags',
//       type: 'array',
//       fields: [
//         {
//           name: 'tag',
//           type: 'text',
//         },
//       ],
//     },
//   ],
// };

// // Define the Resources collection
// const Resources: CollectionConfig = {
//   slug: 'resources',
//   labels: {
//     singular: 'Resource',
//     plural: 'Resources',
//   },
//   admin: {
//     useAsTitle: 'title',
//   },
//   access: {
//     read: () => true,
//     create: ({ req: { user } }) => user?.role === 'admin',
//     update: ({ req: { user } }) => user?.role === 'admin',
//     delete: ({ req: { user } }) => user?.role === 'admin',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'description',
//       type: 'textarea',
//       required: true,
//     },
//     {
//       name: 'category',
//       type: 'select',
//       options: [
//         { label: 'Roadmaps', value: 'roadmaps' },
//         { label: 'Learning Materials', value: 'learning-materials' },
//         { label: 'Guides', value: 'guides' },
//       ],
//       required: true,
//     },
//     {
//       name: 'url',
//       type: 'text',
//       required: true,
//       validate: (value: string | string[] | null | undefined) => {
//         if (Array.isArray(value)) {
//           return value.every((v) => typeof v === 'string' && /^(http|https):\/\/[^ "\n]+$/.test(v))
//             || 'Please enter valid URLs for all values.';
//         }
//         if (typeof value !== 'string') {
//           return 'Value must be a string.';
//         }
//         const urlPattern = /^(http|https):\/\/[^ "\n]+$/;
//         return urlPattern.test(value) || 'Please enter a valid URL.';
//       },
//     },
//     {
//       name: 'createdAt',
//       type: 'date',
//       admin: {
//         position: 'sidebar',
//       },
//       defaultValue: () => new Date().toISOString(),
//     },
//   ],
// };

// // Define the SEO collection
// const SEO: CollectionConfig = {
//   slug: 'seo',
//   labels: {
//     singular: 'SEO',
//     plural: 'SEO',
//   },
//   admin: {
//     useAsTitle: 'pageTitle',
//   },
//   fields: [
//     {
//       name: 'pageTitle',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'metaDescription',
//       type: 'textarea',
//       required: true,
//     },
//     {
//       name: 'metaKeywords',
//       type: 'text',
//     },
//     {
//       name: 'ogTitle',
//       type: 'text',
//     },
//     {
//       name: 'ogDescription',
//       type: 'textarea',
//     },
//     {
//       name: 'ogImage',
//       type: 'upload',
//       relationTo: 'media',
//     },
//     {
//       name: 'robots',
//       type: 'text',
//     },
//     {
//       name: 'canonicalUrl',
//       type: 'text',
//     },
//   ],
// };

// // Define the ActiveInternships collection
// const ActiveInternships: CollectionConfig = {
//   slug: 'activeinternships',
//   labels: {
//     singular: 'ActiveInternship',
//     plural: 'ActiveInternships',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'description',
//       type: 'textarea',
//       required: true,
//     },
//     {
//       name: 'duration',
//       type: 'number',
//       required: true,
//     },
//     {
//       name: 'location',
//       type: 'text',
//     },
//     {
//       name: 'stipend',
//       type: 'number',
//     },
//     {
//       name: 'company',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'applyLink',
//       type: 'text',
//       required: true,
//       validate: (value: string | string[] | null | undefined) => {
//         if (Array.isArray(value)) {
//           return (
//             value.every(
//               (v) => typeof v === 'string' && /^(http|https):\/\/[^ "\n]+$/.test(v)
//             ) || 'Please enter valid URLs for all values.'
//           );
//         }
//         if (typeof value !== 'string') {
//           return 'Value must be a string.';
//         }
//         const urlPattern = /^(http|https):\/\/[^ "\n]+$/;
//         return urlPattern.test(value) || 'Please enter a valid URL.';
//       },
//     },
//     {
//       name: 'active',
//       type: 'checkbox',
//       label: 'Is Active?',
//       defaultValue: false,
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'Inactive',
//       type: 'checkbox',
//       label: 'In-Active?',
//       defaultValue: false,
//       admin: {
//         position: 'sidebar',
//       },
//     },
//   ],
// };

// // Corrected export statement


// export default buildConfig({
// admin: {
//     user: Users.slug,
//     importMap: {
//       baseDir: path.resolve(dirname),
//     },
  
//   },
//   collections: [
//     Users,
//     Media,
//     Internships,
//     Blogs,
//     Resources,
//     SEO,
//     ActiveInternships,
//     UserStats, // Added UserStats collection
//     Blogview,
//   ],
//   editor: lexicalEditor(),
//   secret: process.env.PAYLOAD_SECRET || '8a5ccccf426a64dc150ebd4f',
//   typescript: {
//     outputFile: path.resolve(dirname, 'payload-types.ts'),
//   },
//   db: mongooseAdapter({
//     url: process.env.DATABASE_URI || '',
//   }),
//   sharp,
//   plugins: [
//     payloadCloudPlugin(),
//   ],
// });

import { CollectionConfig, defaults } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Import your collections
import { Users } from './collections/Users';
import { Media } from './collections/Media';
import Feedback from './collections/Feedback';
import UserStats from './collections/UserStats'; // Corrected import path
  // Corrected import path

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
      type: 'richText',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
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
      unique: true,
    },
    {
      name: 'tags',
      type: 'array',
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
  slug: 'resources',
  labels: {
    singular: 'Resource',
    plural: 'Resources',
  },
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.role === 'admin',
    update: ({ req: { user } }) => user?.role === 'admin',
    delete: ({ req: { user } }) => user?.role === 'admin',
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
  slug: 'seo',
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
      relationTo: 'media',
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

// Define the ActiveInternships collection
const ActiveInternships: CollectionConfig = {
  slug: 'activeinternships',
  labels: {
    singular: 'ActiveInternship',
    plural: 'ActiveInternships',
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
          return (
            value.every(
              (v) => typeof v === 'string' && /^(http|https):\/\/[^ "\n]+$/.test(v)
            ) || 'Please enter valid URLs for all values.'
          );
        }
        if (typeof value !== 'string') {
          return 'Value must be a string.';
        }
        const urlPattern = /^(http|https):\/\/[^ "\n]+$/;
        return urlPattern.test(value) || 'Please enter a valid URL.';
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Is Active?',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'Inactive',
      type: 'checkbox',
      label: 'In-Active?',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
  ],
};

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
    Blogs,
    Resources,
    SEO, // Add SEO collection here
    Blogs, // Add Blogs collection here
    Feedback, // Add Feedback collection here
    SEO,
    ActiveInternships,
    UserStats, // Added UserStats collection
    
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '8a5ccccf426a64dc150ebd4f',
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
