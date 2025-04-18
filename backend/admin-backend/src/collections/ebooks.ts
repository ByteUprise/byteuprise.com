// src/collections/EBooks.ts
import { CollectionConfig } from 'payload';

export const EBooks: CollectionConfig = {
  slug: 'ebooks',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'updatedAt'],
  },
  access: {
    read: () => true, // Publicly readable
    create: ({ req }) => req.user?.role === 'admin', // Only admins can create
    update: ({ req }) => req.user?.role === 'admin', // Only admins can update
    delete: ({ req }) => req.user?.role === 'admin', // Only admins can delete
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'author',
      type: 'text',
      required: true,
      label: 'Author',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media', // Assumes a Media collection for e-book cover images
      required: true,
      label: 'E-Book Cover Image',
    },
    {
      name: 'url',
      type: 'text',
      required: true,  
      label: 'E-Book URL',
      description: 'Link to read or download the e-book',
    },
  ], 
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        console.log(`E-Book "${doc.title}" updated by ${req.user?.email}`);
        return doc;
      },
    ],
  },
  timestamps: true,
};

export default EBooks;