// collections/Blogview.ts
import { CollectionConfig } from 'payload';

const Blogview: CollectionConfig = {
  slug: 'blogview',  // Ensure slug is lowercase and matches the error
  labels: {
    singular: 'Blogview',
    plural: 'Blogviews',
  },
  fields: [
    {
      name: 'views',
      type: 'number',
      required: true,
    },
    {
      name: 'engagements',
      type: 'number',
      required: true,
    },
  ],
};

export default Blogview;
