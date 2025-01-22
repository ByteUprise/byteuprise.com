import { CollectionConfig } from 'payload';

const Resources: CollectionConfig = {
  slug: 'resources', // API endpoint will be `/api/resources`
  admin: {
    useAsTitle: 'title', // Display this field as the title in the admin panel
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
      type: 'text', // Use type: 'url' for stricter validation
      required: true,
    },
    {
      name: 'createdAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
      defaultValue: () => new Date().toISOString(), // Auto-fill current date
    },
  ],
};

export default Resources;
