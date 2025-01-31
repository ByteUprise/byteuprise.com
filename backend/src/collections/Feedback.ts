// src/collections/Feedback.ts
import { CollectionConfig } from 'payload';

const Feedback: CollectionConfig = {
  slug: 'feedback', // The unique identifier for the collection
  labels: {
    singular: 'Feedback',
    plural: 'Feedbacks',
  },
  
  fields: [
    {
      name: 'user',
      label: 'User Name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'User Email',
      type: 'email',
      required: true,
    },
    {
      name: 'rating',
      label: 'Rating',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
    },
    {
      name: 'comments',
      label: 'Comments',
      type: 'textarea',
      required: false,
    },
    {
      name: 'createdAt',
      label: 'Date Submitted',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
      defaultValue: () => new Date().toISOString(),
    },
  ],

  timestamps: true, // Enables createdAt and updatedAt timestamps
};

export default Feedback;
