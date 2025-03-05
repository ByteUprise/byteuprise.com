import { CollectionConfig } from 'payload'

export const SEO: CollectionConfig = {
  slug: 'seo',
  admin: {
    useAsTitle: 'title', // Now a top-level field
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Meta Title',
    },
    {
      name: 'meta',
      type: 'group',
      fields: [
        {
          name: 'description',
          type: 'textarea',
          required: true,
          label: 'Meta Description',
        },
        {
          name: 'keywords',
          type: 'array',
          label: 'Keywords',
          fields: [
            {
              name: 'keyword',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
}