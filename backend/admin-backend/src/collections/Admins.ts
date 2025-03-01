// Admins.ts
import type { CollectionConfig } from 'payload'

export const Admins: CollectionConfig = {
  slug: 'admins',  // Changed from 'users' to 'admins'
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}