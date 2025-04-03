// src/collections/User-Resources.ts
import { CollectionConfig, PayloadRequest, Validate } from 'payload'

// Define the Admin user type based on your Admins collection
interface AdminUser {
  id: string
  email?: string
  role: 'admin' | string
  collection: 'admins'
  [key: string]: any
}

export const User_Resources: CollectionConfig = {  // Changed from Resources to User_Resources
  slug: 'user-resources',  // Updated slug to match new naming convention
  admin: {
    useAsTitle: 'title',
    description: 'Manage resources like roadmaps and guides for users',
  },
  access: {
    create: ({ req }: { req: PayloadRequest }) => {
      const user = req.user as AdminUser | null
      return user?.role === 'admin'
    },
    update: ({ req }: { req: PayloadRequest }) => {
      const user = req.user as AdminUser | null
      return user?.role === 'admin'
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
        {
          label: 'Roadmap',
          value: 'Roadmap',
        },
        {
          label: 'Guide',
          value: 'Guide',
        },
        {
          label: 'Tutorial',
          value: 'Tutorial',
        },
      ],
      label: 'Resource Type',
    },
    {
      name: 'link',
      type: 'text',
      required: true,
      label: 'Resource URL',
      validate: ((value: unknown): string | boolean => {
        // Handle null/undefined cases
        if (!value || typeof value !== 'string') {
          return 'Please enter a valid URL'
        }
        
        try {
          new URL(value)
          return true
        } catch {
          return 'Please enter a valid URL'
        }
      }) as Validate<string>,
    },
  ],
}