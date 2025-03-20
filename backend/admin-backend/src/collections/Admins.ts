// src/collections/Admins.ts
import type { CollectionConfig } from 'payload'

export const Admins: CollectionConfig = {
  slug: 'admins',
  admin: {
    useAsTitle: 'email',
  },
  // auth: true,
  auth: {
    maxLoginAttempts: 10, // Default is 5
    lockTime: 600 * 1000, // 10 minutes (default is 15 minutes, 900000 ms)
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
      ],
      admin: {
        description: 'User role for access control',
      },
    },
  ],
}