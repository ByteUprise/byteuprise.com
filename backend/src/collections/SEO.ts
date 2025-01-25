import { CollectionConfig } from 'payload';

const SEO: CollectionConfig = {
  slug: 'seo',
  labels: {
    singular: 'SEO',
    plural: 'SEO',
  },
  admin: {
    useAsTitle: 'metaTitle', // Use the meta title as the title in the Admin Panel
  },
  fields: [
    {
      name: 'metaTitle',
      type: 'text',
      label: 'Meta Title',
      required: true,
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      label: 'Meta Description',
      required: true,
    },
    {
      name: 'metaKeywords',
      type: 'text',
      label: 'Meta Keywords',
    },
    {
      name: 'pageUrl',
      type: 'text',
      label: 'Page URL',
      required: true,
      unique: true, // Ensure that each page has a unique URL
    },
  ],
};

export default SEO;
