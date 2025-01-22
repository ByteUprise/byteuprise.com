import { CollectionConfig } from 'payload';

export const Internships: CollectionConfig = {
  slug: 'internships',
  labels: {
    singular: 'Internship',
    plural: 'Internships',
  },
  access: {
    // Authenticated users can read internships
    read: ({ req: { user } }) => !!user,
    // Only admins can create/update/delete internships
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
      name: 'availableSpots',
      type: 'number',
      required: true,
    },
    {
      name: 'appliedUsers',
      type: 'relationship',
      relationTo: 'users',
      hasMany: true,
    },
  ],
};

export default Internships;
