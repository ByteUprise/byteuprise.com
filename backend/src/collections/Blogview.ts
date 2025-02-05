// BlogView
import { CollectionConfig } from 'payload';

const BlogView: CollectionConfig = {
  slug: 'blogview',
  admin: {
    useAsTitle: 'blogId',
  },
  fields: [
    {
      name: 'blogId',
      type: 'text',
      required: true,
    },
    {
      name: 'views',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'engagements',
      type: 'number',
      defaultValue: 0,
    },
  ],
};

export default BlogView;