import { CollectionConfig } from 'payload';

export const Webinar: CollectionConfig = {
  slug: 'webinar',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'duration', 'presenter', 'recordedDate', 'updatedAt'],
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
      name: 'duration',
      type: 'text',
      required: true,
      label: 'Duration',
      description: 'e.g., "15min", "55min"',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Description',
      description: 'Add a detailed description of the webinar.', // ✅ this was the problem earlier
    }as unknown as Field,
    {
      name: 'recordedDate',
      type: 'date',
      required: true,
      label: 'Recorded Date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'presenter',
      type: 'text',
      required: true,
      label: 'Presenter',
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Thumbnail Image',
    },
    {
      name: 'content',
      type: 'group',
      label: 'Content Links',
      fields: [
        {
          name: 'url',
          type: 'text',
          label: 'Webinar URL',
          required: false,
          description: 'Link to the webinar page or resource',
        }as unknown as Field,
        {
          name: 'video',
          type: 'text',
          label: 'Video URL',
          required: false,
          description: 'Direct URL to the video file or stream',
        }as const,
      ],
    },
  ],
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        console.log(`Webinar "${doc.title}" updated by ${req.user?.email}`);
        return doc;
      },
    ],
  },
  timestamps: true,
};

export default Webinar;
