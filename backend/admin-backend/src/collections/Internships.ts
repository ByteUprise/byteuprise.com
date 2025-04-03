<<<<<<< HEAD
import { CollectionConfig } from 'payload';
import { Admin } from '../payload-types'; // Adjust path if needed

const Internships: CollectionConfig = {
=======
// collections/Internships.ts
import type { CollectionConfig } from 'payload'
import { clientDB, userDB } from '../payload.config';
export const Internships: CollectionConfig = {
>>>>>>> 9c710e71cf7c60897a2f0575a739187f3bed2ba4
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
<<<<<<< HEAD
};

export { Internships };
=======
  hooks: {
    afterChange: [
      async ({ doc, req }) => {
        try {
          if (!clientDB) throw new Error('clientDB connection failed');
          await clientDB.collection('jobs').createIndex({ internshipId: 1 }, { unique: true });
          const clientJob = {
            internshipId: doc.id,
            title: doc.title,
            type: doc.type,
            subType: doc.subType,
            isPaid: doc.isPaid,
            price: doc.price || 0,
            duration: doc.duration,
            skillsDeveloped: doc.skillsDeveloped,
            assignedTo: doc.assignedTo,
            startDate: doc.startDate,
            endDate: doc.endDate,
            status: doc.status,
            createdAt: new Date(),
          };
          await clientDB.collection('jobs').insertOne(clientJob);
          console.log('Internship synced to clientDB successfully');
          if (!userDB) throw new Error('userDB connection failed');
          await userDB.collection('jobs').createIndex({ internshipId: 1 }, { unique: true });

          const userJob = {
            internshipId: doc.id, // Reference to the internship in mainDB
            title: doc.title,
            type: doc.type,
            subType: doc.subType,
            isPaid: doc.isPaid,
            price: doc.price || 0,
            duration: doc.duration,
            skillsDeveloped: doc.skillsDeveloped,
            startDate: doc.startDate,
            endDate: doc.endDate,
            status: doc.status,
            createdAt: new Date(),
          };
          await userDB.collection('jobs').insertOne(userJob);
          console.log('Internship synced to userDB successfully');

        } catch (error) {
          console.error('Failed to sync internship:', error);
        }
        return doc;
      }

    ],
  },
}
>>>>>>> 9c710e71cf7c60897a2f0575a739187f3bed2ba4
