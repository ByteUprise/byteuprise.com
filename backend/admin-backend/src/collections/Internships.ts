// collections/Internships.ts
import type { CollectionConfig } from 'payload'
import { clientDB, userDB } from '../payload.config';
export const Internships: CollectionConfig = {
  slug: 'internships',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'ByteStart (1 month)', value: 'bytestart' },
        { label: 'ByteBoost (6 months)', value: 'byteboost' },
        { label: 'BytePro (3 months)', value: 'bytepro' },
      ],
      required: true,
    },
    {
      name: 'subType',
      type: 'select',
      options: [
        { label: 'Software Development', value: 'software' },
        { label: 'Android Development', value: 'android' },
        { label: 'Data Science', value: 'data-science' },
        { label: 'UI/UX Design', value: 'ui-ux' },
        { label: 'Artificial Intelligence', value: 'ai' },
        { label: 'Web Development', value: 'web' },
      ],
      required: true,
    },
    {
      name: 'isPaid',
      type: 'checkbox',
      defaultValue: false,
      label: 'Paid Internship',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      admin: {
        condition: (data) => Boolean(data?.isPaid),  // Only show if it's a paid internship
      },
    },
    {
      name: 'duration',
      type: 'number',
      required: true,
      admin: {
        description: 'Duration in months',
      },
    },
    {
      name: 'skillsDeveloped',
      type: 'array',
      fields: [
        {
          name: 'skill',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'admins',  // Links to the Admins collection (previously Users)
      hasMany: true,
      admin: {
        description: 'Users assigned to this internship',
      },
    },
    {
      name: 'startDate',
      type: 'date',
      required: true,
    },
    {
      name: 'endDate',
      type: 'date',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Completed', value: 'completed' },
        { label: 'Pending', value: 'pending' },
      ],
      defaultValue: 'pending',
    },
  ],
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