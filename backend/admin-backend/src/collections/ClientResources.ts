// src/collections/ClientResources.ts
import { CollectionConfig, PayloadRequest, Validate } from 'payload'

// Define the Admin user type (reusing from Resources.ts since we're relating to admins)
interface AdminUser {
  id: string
  email?: string
  role: 'admin' | string
  collection: 'admins'
  [key: string]: any
}

export const ClientResources: CollectionConfig = {
  slug: 'client-resources',
  admin: {
    useAsTitle: 'title',
    description: 'Manage client-specific resources and documentation',
  },
  access: {
    create: ({ req }: { req: PayloadRequest }) => {
      const user = req.user as AdminUser | null
      return !!user
    },
    update: ({ req, data }: { req: PayloadRequest; data?: { createdBy?: string } }) => {
      const user = req.user as AdminUser | null
      if (!user) return false
      return data?.createdBy === user.id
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
      name: 'subtype',
      type: 'text',
      required: false,
      label: 'Resource Subtype',
      // Temporarily commented out due to potential error
      // description: 'A brief subtype or category for the resource (e.g., Comprehensive project management template)',
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      required: false,
      label: 'Meta Description',
      // Temporarily commented out due to potential error
      // description: 'A short description for SEO or summary purposes (e.g., Detailed guide for project planning)',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Documentation',
          value: 'Documentation',
        },
        {
          label: 'Guide',
          value: 'Guide',
        },
        {
          label: 'Reference',
          value: 'Reference',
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
    {
      name: 'description',
      type: 'richText',
      required: false,
      label: 'Detailed Description',
      // Temporarily commented out due to potential error
      // description: 'Provide a detailed overview or content for the resource',
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'admins',
      admin: {
        hidden: true,
      },
      access: {
        update: () => false,
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ req, data }) => {
        if (!data.createdBy && req.user) {
          return {
            ...data,
            createdBy: req.user.id,
          }
        }
        return data
      },
    ],
  },
}