import { CollectionConfig } from 'payload';

const Internship: CollectionConfig = {
  slug: 'internships',
  admin: {
    useAsTitle: 'title', // Use the title of the internship in the admin view
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: ['active', 'inactive'], // Example options
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'createdAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
  ],
};

export default Internship;
