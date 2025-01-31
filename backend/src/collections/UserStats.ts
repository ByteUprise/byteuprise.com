import { CollectionConfig } from 'payload';

const UserStats: CollectionConfig = {
  slug: 'userstats',
  labels: {
    singular: 'UserStats',
    plural: 'UserStats',
  },
  admin: {
    useAsTitle: 'date',
  },
  fields: [
    {
      name: 'date',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
    {
      name: 'activeUsers',
      type: 'number',
      required: true,
      defaultValue: 0,
    },
    {
      name: 'newSignups',
      type: 'number',
      required: true,
      defaultValue: 0,
    },
  ],
};

export default UserStats;
