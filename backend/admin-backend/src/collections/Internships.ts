import { CollectionConfig } from 'payload';
import { Admin } from '../payload-types'; // Adjust path if needed

const Internships: CollectionConfig = {
  slug: 'internships',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true, // Public read access
    create: ({ req }) => !!req.user && (req.user as Admin).role === 'admin',
    update: ({ req }) => !!req.user && (req.user as Admin).role === 'admin',
    delete: ({ req }) => !!req.user && (req.user as Admin).role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Internship Title',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Description',
    },
    {
      name: 'duration',
      type: 'select',
      options: [
        { label: '1 Month', value: '1_month' },
        { label: '3 Months', value: '3_months' },
        { label: '6 Months', value: '6_months' },
      ],
      required: true,
      label: 'Duration',
    },
    {
      name: 'stipend',
      type: 'number',
      required: false,
      label: 'Stipend (in your currency)',
      admin: {
        description: 'Enter the stipend amount (leave blank if unpaid)',
      },
    },
    {
      name: 'paidOrUnpaid',
      type: 'radio',
      options: [
        { label: 'Paid', value: 'paid' },
        { label: 'Unpaid', value: 'unpaid' },
      ],
      defaultValue: 'unpaid',
      required: true,
      label: 'Paid or Unpaid',
    },
    {
      name: 'skillsRequired',
      type: 'array',
      label: 'Skills Required',
      minRows: 1,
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
};

export { Internships };