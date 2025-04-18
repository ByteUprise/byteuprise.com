import { CollectionConfig } from 'payload';

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  admin: {
    useAsTitle: 'role',
    defaultColumns: ['role', 'location', 'type'],
  },
  access: {
    read: () => true, // Publicly readable
    create: ({ req }) => req.user?.role === 'admin', // Only admins can create
    update: ({ req }) => req.user?.role === 'admin', // Only admins can update
    delete: ({ req }) => req.user?.role === 'admin', // Only admins can delete
  },
  fields: [
    {
      name: 'role',
      type: 'text',
      required: true,
      label: 'Role',
    },
    {
      name: 'location',
      type: 'text',
      required: true,
      label: 'Location',
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Paid', value: 'paid' },
        { label: 'Pending', value: 'pending' },
      ],
      required: true,
      label: 'Type',
    },
    {
      name: 'skills',
      type: 'array',
      label: 'Skills',
      fields: [
        {
          name: 'skill',
          type: 'text',
          required: true,
          label: 'Skill',
        },
      ],
    },
  ],
  timestamps: true,
};

export default Jobs;