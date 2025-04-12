// src/collections/User-Resources.ts
import { CollectionConfig, PayloadRequest, Validate } from 'payload';

// Define the Admin user type based on your Admins collection
interface AdminUser {
  id: string;
  email?: string;
  role: 'admin' | string;
  collection: 'admins';
  [key: string]: any;
}

export const User_Resources: CollectionConfig = {
  slug: 'user-resources',
  admin: {
    useAsTitle: 'title',
    description: 'Manage resources like roadmaps, guides, tutorials, learning materials, e-books, and webinars for users',
    defaultColumns: ['title', 'type', 'updatedAt'],
  },
  access: {
    create: ({ req }: { req: PayloadRequest }) => {
      const user = req.user as AdminUser | null;
      return user?.role === 'admin';
    },
    update: ({ req }: { req: PayloadRequest }) => {
      const user = req.user as AdminUser | null;
      return user?.role === 'admin';
    },
    delete: ({ req }: { req: PayloadRequest }) => {
      const user = req.user as AdminUser | null;
      return user?.role === 'admin';
    },
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Resource Title',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Roadmap', value: 'roadmap' },
        { label: 'Guide', value: 'guide' },
        { label: 'Tutorial', value: 'tutorial' },
        { label: 'Learning Material', value: 'learning-material' },
        { label: 'E-book', value: 'ebook' },
        { label: 'Webinar', value: 'webinar' },
      ],
      label: 'Resource Type',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      required: false,
    },
    {
      name: 'source',
      type: 'radio',
      required: true,
      options: [
        { label: 'Upload File', value: 'upload' },
        { label: 'External URL', value: 'url' },
      ],
      defaultValue: 'upload',
      label: 'Resource Source',
    },
    {
      name: 'file',
      type: 'relationship',
      relationTo: 'media', // Links to the Media collection
      label: 'Resource File',
      required: true,
      admin: {
        condition: (data) => data.source === 'upload',
      },
    },
    {
      name: 'link',
      type: 'text',
      label: 'Resource URL',
      required: true,
      validate: ((value: unknown): string | boolean => {
        if (!value || typeof value !== 'string') {
          return 'Please enter a valid URL';
        }
        try {
          new URL(value);
          return true;
        } catch {
          return 'Please enter a valid URL';
        }
      }) as Validate<string>,
      admin: {
        condition: (data) => data.source === 'url',
      },
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Beginner', value: 'beginner' },
        { label: 'Intermediate', value: 'intermediate' },
        { label: 'Advanced', value: 'advanced' },
      ],
      label: 'Category',
      required: false,
      admin: {
        condition: (data) => data.type === 'learning-material',
      },
    },
    {
      name: 'author',
      type: 'text',
      label: 'Author',
      required: false,
      admin: {
        condition: (data) => data.type === 'ebook',
      },
    },
    {
      name: 'webinarDate',
      type: 'date',
      label: 'Webinar Date',
      required: false,
      admin: {
        condition: (data) => data.type === 'webinar',
      },
    },
    {
      name: 'webinarSlides',
      type: 'relationship',
      relationTo: 'media', // Links to the Media collection
      label: 'Webinar Slides',
      required: false,
      admin: {
        condition: (data) => data.type === 'webinar',
      },
    },
  ],
};