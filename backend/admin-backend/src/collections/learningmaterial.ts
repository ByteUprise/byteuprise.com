import { CollectionConfig } from 'payload';

const LearningMaterial: CollectionConfig = {
  slug: 'learning-materials',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'format', 'level', 'duration', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user?.role === 'admin',
    update: ({ req }) => req.user?.role === 'admin',
    delete: ({ req }) => req.user?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Short Description',
    },
    {
      name: 'format',
      type: 'select',
      required: true,
      options: [
        { label: 'Video Tutorial', value: 'video' },
        { label: 'Article', value: 'article' },
        { label: 'Exercise', value: 'exercise' },
      ],
      label: 'Format',
    },
    {
      name: 'level',
      type: 'select',
      options: ['Beginner', 'Intermediate', 'Advanced'],
      required: true,
      label: 'Level',
    },
    {
      name: 'duration',
      type: 'text',
      required: false,
      label: 'Duration (e.g., 30min, 1hr)',
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Thumbnail Image',
    },
    {
      name: 'ctaText',
      type: 'text',
      required: false,
      label: 'CTA Button Text (e.g., Watch Now, Download)',
    },
    {
      name: 'ctaLink',
      type: 'text',
      required: false,
      label: 'CTA Link',
    },
  ],
  timestamps: true,
};

export default LearningMaterial;
